"""Run the release checks locally, using only sample data in the browser."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
import subprocess
from tempfile import mkdtemp
from threading import Thread

from playwright.sync_api import sync_playwright

from journeys import verify

ROOT = Path(__file__).resolve().parents[1]
APP = ROOT / "slimzz-ses-site"


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def run(*args):
    print("+", *args, flush=True)
    subprocess.run(args, cwd=APP, check=True)


class LocalBrowser:
    """Route each fresh browser context to this build only."""

    def __init__(self, browser, origin):
        self.browser = browser
        self.origin = origin
        self.errors = []

    def route(self, route):
        url = route.request.url
        if url.startswith(self.origin + "/") and route.request.method in ("GET", "HEAD"):
            route.continue_()
        else:
            self.errors.append("Unexpected browser request outside the local preview")
            route.abort()

    def new_context(self, **kwargs):
        ctx = self.browser.new_context(service_workers="block", **kwargs)
        ctx.route("**/*", self.route)
        ctx.on("weberror", lambda e: self.errors.append(str(e.error)))
        ctx.on("console", lambda m: self.errors.append(m.text) if m.type == "error" else None)
        ctx.on("response", lambda r: self.errors.append(f"HTTP {r.status} {r.url}")
               if r.status >= 400 else None)
        return ctx


def check_browser(folder, evidence):
    handler = partial(QuietHandler, directory=str(folder))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        origin = f"http://127.0.0.1:{server.server_port}"
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with pw.chromium.launch(executable_path=os.getenv("SES_CHROMIUM")) as browser:
                local = LocalBrowser(browser, origin)
                verify(local, origin, evidence)
                if local.errors:
                    raise AssertionError("\n".join(local.errors[:10]))
        finally:
            server.shutdown()
            thread.join()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--install", action="store_true", help="Reinstall locked npm dependencies")
    args = parser.parse_args()
    if not __debug__:
        raise SystemExit("Run Python without -O so every check is active.")
    results = ROOT / "quality" / "evidence"
    results.mkdir(exist_ok=True)
    evidence = Path(mkdtemp(prefix="run-", dir=results))
    print("Evidence folder", evidence, flush=True)
    if args.install:
        run("npm", "ci")

    run("npm", "run", "lint")
    run("npm", "run", "build")  # TypeScript project build followed by Vite.
    check_browser(APP / "dist", evidence)
    if not any(evidence.glob("*.png")):
        raise AssertionError("Missing browser evidence")
    print("PASS Website verification · local production build and embedded demo only")


if __name__ == "__main__":
    main()

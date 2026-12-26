"""Exercise the built site and its embedded demo in isolated Chromium sessions."""
import re
from urllib.parse import quote

from playwright.sync_api import expect


WIDTHS = (320, 330, 350, 360, 375, 390, 402, 560, 561, 820, 821, 900, 1024, 1440)
SCREENS = {"Overview": "overview", "Asset form": "form", "Settings": "settings", "Mobile": "mobile"}


def check_viewport(page, width):
    actual, content = page.evaluate("[innerWidth, document.documentElement.scrollWidth]")
    if actual != width or content > width:
        raise AssertionError(f"Expected {width}px at {page.url}, viewport {actual}px, content {content}px")


def pricing(page, origin, mobile):
    if mobile:
        page.get_by_role("button", name="Open menu").tap()
    page.locator("#navigation").get_by_role("link", name="Pricing").click()
    expect(page).to_have_url(origin + "/#pricing")
    expect(page.locator("#pricing-title")).to_be_in_viewport(ratio=0.99)


def resources(page, origin, evidence, width, mobile):
    if mobile:
        page.get_by_role("button", name="Open menu").tap()
        # Wait for the menu's initial focus before sending a key to another item.
        expect(page.locator("#navigation a").first).to_be_focused()
    nav_link = page.locator("#navigation").get_by_role("link", name="Resources")
    nav_link.press("Enter")
    expect(page).to_have_url(origin + "/#resources")
    expect(page.locator("#resources-title")).to_be_in_viewport(ratio=0.99)
    expect(page.get_by_role("navigation", name="Footer").get_by_role(
        "link", name="Resources")).to_have_attribute("href", "/#resources")
    expect(page.get_by_role("link", name="Get the handover worksheet")).to_have_attribute(
        "href", "/#resources")
    section = page.locator("#resources")
    expect(section).to_contain_text("In development")
    expect(section.get_by_role("link", name="Ask about the toolkit")).to_have_attribute(
        "href", re.compile(r"^mailto:slimzztv@outlook\.com\?subject=.+Power%20Automate%20Handover%20Toolkit&body="))
    check_viewport(page, width)
    download_link = section.get_by_role("link", name="Download worksheet")
    page.keyboard.press("Tab")
    expect(section.get_by_role("link", name="Check your flow")).to_be_focused()
    page.keyboard.press("Tab")
    expect(download_link).to_be_focused()
    with page.expect_download() as event:
        download_link.click()
    download = event.value
    assert download.suggested_filename == "SES-Flow-Handover-Worksheet.pdf"
    data = download.path().read_bytes()
    assert data.startswith(b"%PDF-") and b"/AcroForm" in data and data.rstrip().endswith(b"%%EOF")
    section.screenshot(path=evidence / f"resources-{width}.png")
    print(f"PASS {width}px Resources navigation, worksheet download and toolkit inquiry")


def handover(page, origin, evidence, width):
    path = "/resources/power-automate-handover/"
    if width in (390, 1440):
        page.get_by_role("link", name="Check your flow").click()
    else:
        page.goto(origin + path)
    expect(page).to_have_url(origin + path)
    expect(page.get_by_role("heading", level=1)).to_contain_text("flow")
    expect(page.locator('link[rel="canonical"]')).to_have_attribute("href", re.compile(path + "$"))
    check_viewport(page, width)
    if width not in (320, 390, 1440):
        return
    checks = page.get_by_role("checkbox")
    expect(checks).to_have_count(5)
    next_step = page.get_by_role("region", name="Your next step")
    expect(next_step).to_contain_text("Name the next owner")
    checks.first.press("Space")
    expect(next_step).to_contain_text("Trace the connections")
    checks.nth(3).check()
    link = page.get_by_role("link", name="Download action plan")
    with page.expect_download() as event:
        link.click()
    plan = event.value.path().read_text(encoding="utf-8")
    assert event.value.suggested_filename == "SES-Handover-Plan.txt"
    assert "3 of 5 checks open" in plan and "Trace the connections" in plan
    assert "Name the next owner" not in plan and "Test the outcome" not in plan
    page.evaluate("scrollTo({top: 0, behavior: 'instant'})")
    page.screenshot(path=evidence / f"handover-{width}.png", full_page=True)
    page.get_by_text("View and copy plan", exact=True).click()
    preview = page.get_by_role("textbox", name="Action plan text")
    expect(preview).to_have_value(plan)
    expect(preview).to_have_attribute("readonly", "")
    check_viewport(page, width)
    page.get_by_role("button", name="Select all text").click()
    expect(preview).to_be_focused()
    assert preview.evaluate("el => el.value.slice(el.selectionStart, el.selectionEnd)") == plan
    for item in checks.all():
        item.check()
    expect(next_step).to_contain_text("Collect sign-off")
    expect(page.get_by_text("5 of 5 checked")).to_be_visible()
    expect(preview).to_have_value(re.compile("0 of 5 checks open"))
    assert "Trace the connections" not in preview.input_value()
    checks.nth(2).uncheck()
    expect(next_step).to_contain_text("Verify access")
    page.get_by_role("button", name="Reset").click()
    expect(page.get_by_text("0 of 5 checked")).to_be_visible()
    expect(next_step).to_contain_text("Name the next owner")
    expect(preview).to_have_value(re.compile("5 of 5 checks open"))
    checks.last.check()
    page.reload()
    expect(page.get_by_text("0 of 5 checked")).to_be_visible()
    sample = page.get_by_role("region", name="Sample inventory")
    for name, detail in [("Dispatch Alerts", "OpsMail"), ("Weekly Inventory", "sign-off"),
                         ("Equipment Return", "TEST-104")]:
        row = sample.get_by_role("button", name=re.compile(name))
        row.click()
        expect(row).to_have_attribute("aria-pressed", "true")
        expect(sample.get_by_role("status")).to_contain_text(detail)
        check_viewport(page, width)
    expect(page.get_by_role("link", name="Ask about the toolkit")).to_have_attribute(
        "href", re.compile(r"^mailto:slimzztv@outlook\.com\?subject=.+Power%20Automate%20Handover%20Toolkit&body="))
    with page.expect_download() as download:
        page.get_by_role("link", name="Download worksheet").click()
    assert b"/AcroForm" in download.value.path().read_bytes()
    page.goto(origin + "/#resources")
    page.get_by_role("link", name="Preview the inventory").click()
    expect(page).to_have_url(origin + path + "#inventory")
    expect(page.locator("#kit-title")).to_be_in_viewport(ratio=0.99)
    expect(page.locator("#inventory")).to_be_focused()
    print(f"PASS {width}px shareable handover check, plan, example inventory and free PDF")


def home_to_demo(page, origin, evidence, width, mobile):
    page.goto(origin + "/")
    expect(page.locator("#hero-title")).to_be_visible()
    check_viewport(page, width)
    page.locator(".emblem img").evaluate("img => img.decode()")
    page.screenshot(path=evidence / f"home-{width}.png")
    for section in (".specialty", ".about-badges", ".footer"):
        expect(page.locator(section)).to_contain_text(re.compile("veteran-owned", re.I))
    experience = page.locator(".about-badges li").filter(has_text="15+ Years")
    expect(experience).to_have_text("15+ Years of Professional Experience")
    expect(page.locator("#hero-title")).to_contain_text("Power Apps")
    expect(page.locator(".service-grid article h3")).to_have_text([
        "Canvas app development", "Model-driven apps (MDAs)", "SharePoint and SPFx",
        "Power Automate", "Power BI reporting", "Microsoft 365 consulting"])
    expect(page.locator("#about")).to_contain_text("Power Platform developer")
    offers = [
        ("Microsoft 365 Systems Review", "$1,250"),
        ("Workflow Rescue & Cleanup", "$2,750"),
        ("Business Process Solution", "$5,000"),
    ]
    cards = page.locator("#pricing .plans a")
    expect(cards).to_have_count(len(offers))
    for card, (title, price) in zip(cards.all(), offers):
        expect(card.locator("h3")).to_have_text(title)
        expect(card.locator(".price")).to_have_text("Starting at" + price)
        expect(card).to_have_accessible_name(f"Email us about {title}, starting at {price}")
        subject = quote(f"Consultation request | {title}")
        expect(card).to_have_attribute(
            "href", re.compile(r"^mailto:slimzztv@outlook\.com\?subject=" + re.escape(subject) + "&body="))
    expect(page.locator(".email a")).to_have_attribute("href", "mailto:slimzztv@outlook.com")
    expect(page.locator("#contact a.primary")).to_have_attribute(
        "href", re.compile(r"^mailto:slimzztv@outlook\.com\?subject=.+"))
    hero = page.locator(".hero-actions")
    discuss = hero.get_by_role("link", name="Discuss Your Project")
    explore = hero.get_by_role("link", name="Explore App Demos")
    for link in (discuss, explore):
        expect(link).to_be_in_viewport(ratio=0.99)
    if mobile:
        toggle = page.locator(".nav-toggle")
        toggle.press("Enter")
        expect(page.locator("#navigation a").first).to_be_focused()
        expect(toggle).to_have_attribute("aria-expanded", "true")
        page.keyboard.press("Escape")
        expect(toggle).to_have_attribute("aria-expanded", "false")
        expect(toggle).to_be_focused()
    resources(page, origin, evidence, width, mobile)
    pricing(page, origin, mobile)
    page.locator("#pricing").screenshot(path=evidence / f"pricing-{width}.png")
    discuss.click()
    expect(page).to_have_url(origin + "/#contact")
    expect(page.locator("#contact-title")).to_be_in_viewport(ratio=0.99)
    explore.click()
    expect(page).to_have_url(origin + "/demos/")
    expect(page.locator(".demo-note")).to_contain_text("fictional")
    gallery = page.get_by_role("group", name="App screenshots")
    expect(gallery.get_by_role("button")).to_have_count(len(SCREENS))
    image = page.locator(".screen img")
    rendered = set()
    for label, file in SCREENS.items():
        option = gallery.get_by_role("button", name=label, exact=True)
        option.click()
        expect(option).to_have_attribute("aria-pressed", "true")
        expect(image).to_have_attribute("src", f"/demos/asset-manager/{file}.webp")
        image.evaluate("img => img.decode()")
        rendered.add(image.screenshot(animations="disabled"))
    if len(rendered) != len(SCREENS):
        raise AssertionError("Two gallery options display the same image")
    page.locator(".screen").click()
    expect(page.locator("dialog.lightbox")).to_be_visible()
    page.keyboard.press("Escape")
    expect(page.locator("dialog.lightbox")).to_be_hidden()
    print(f"PASS {width}px homepage, menu, pricing, contact, screenshot gallery")


def reset_demo(page, frame):
    # Change a fictional record to distinguish a real reset from a simple frame reload.
    frame.locator('[data-tone="total"]').click()
    frame.locator("tbody tr button").first.click()
    field = frame.get_by_label("Asset name *", exact=True)
    original = field.input_value()
    changed = "Test device for reset"
    field.fill(changed)
    frame.get_by_role("button", name="Save changes").click()
    expect(frame.locator("tbody")).to_contain_text(changed)
    reset = page.get_by_role("button", name="Reset sample data")
    confirm = page.get_by_role("alertdialog")
    reset.click()
    confirm.get_by_role("button", name="Cancel").click()
    expect(confirm).to_be_hidden()
    expect(frame.locator("tbody")).to_contain_text(changed)
    reset.click()
    confirm.get_by_role("button", name="Restore sample data").click()
    expect(confirm).to_be_hidden()
    expect(frame.locator('[data-tone="total"] b')).to_have_text("25")
    frame.locator('[data-tone="total"]').click()
    expect(frame.locator("tbody")).to_contain_text(original)
    expect(frame.locator("tbody")).not_to_contain_text(changed)
    print("PASS cancel preserves an edit, restore returns the original record and 25 assets")



def power_apps(page, origin, evidence, width):
    page.goto(origin + "/")
    if width <= 820:
        page.get_by_role("button", name="Open menu").click()
    page.locator("#navigation").get_by_role("link", name="Projects").click()
    expect(page.locator("#proof-title")).to_be_in_viewport()
    projects = page.locator("#projects")
    expect(projects.locator("details[open]")).to_contain_text("canvas app")
    project = projects.locator("summary").filter(has_text="model-driven")
    project.evaluate("el => el.scrollIntoView({block: 'center'})")
    project.click()
    expect(projects.locator("details[open]")).to_have_count(2)
    expect(project).to_be_in_viewport(ratio=0.99)
    expect(projects.locator("details[open]").last).to_contain_text("Dataverse")
    expect(projects.get_by_role("link", name="Discuss a Power Apps project")).to_have_attribute(
        "href", re.compile(r"^mailto:slimzztv@outlook\.com\?subject=[^&]*Power%20Apps"))
    page.screenshot(path=evidence / f"projects-{width}.png")

    picker = page.get_by_role("group", name="Choose an app demo")
    picker.get_by_role("button", name=re.compile("Model-driven")).click()
    expect(page.locator(".featured-content a.text-link")).to_have_attribute("href", "/demos/?app=model-driven")
    page.get_by_role("link", name="Try the canvas app").click()
    expect(page).to_have_url(origin + "/demos/?app=canvas")
    expect(page.locator("#app-title")).to_have_text("Equipment Request")
    check_viewport(page, width)
    for name, slug in (("Model-driven", "model-driven"), ("Canvas", "canvas")):
        picker.get_by_role("button", name=re.compile(name)).press("Enter")
        expect(page).to_have_url(origin + "/demos/?app=" + slug)
        expect(page.locator(".demo-copy .status")).to_contain_text("simulation")
        for option in page.locator(".screen-options button").all():
            option.click()
            expect(option).to_have_attribute("aria-pressed", "true")
            page.locator(".screen img").evaluate("img => img.decode()")

    launch = page.get_by_role("button", name="Launch Interactive Demo")
    launch.click()
    window = page.locator("dialog.demo-window")
    page.get_by_role("radio", name="Headset").check()
    page.get_by_label("Office").select_option("Orlando")
    page.get_by_label("Purpose").select_option("Client meetings")
    window.get_by_role("button", name="Submit request").click()
    expect(window.get_by_role("status")).to_contain_text("REQ-1046")
    page.screenshot(path=evidence / f"canvas-{width}.png")
    window.get_by_role("button", name="Review in model-driven app").click()
    details = window.get_by_role("region", name="Request details")
    for value in ("REQ-1046", "Headset", "Orlando", "Client meetings"):
        expect(details).to_contain_text(value)
    page.get_by_label("Reviewer", exact=True).select_option("Riley Shaw")
    page.get_by_label("Filter by status").select_option("Pending")
    page.get_by_label("Search requests").fill("no match")
    expect(window).to_contain_text("No matching requests")
    page.get_by_label("Search requests").fill("1046")
    page.screenshot(path=evidence / f"model-driven-{width}.png")
    details.get_by_role("button", name="Approve").click()
    expect(details.get_by_role("status")).to_have_text("Approved")
    details.get_by_role("button", name="View decision in canvas app").click()
    latest = window.locator(".eq-record").first
    expect(latest).to_be_focused()
    expect(latest).to_be_in_viewport(ratio=0.99)
    for value in ("REQ-1046", "Approved", "Riley Shaw"):
        expect(latest).to_contain_text(value)
    reset = window.get_by_role("button", name="Reset sample data")
    reset.click()
    window.get_by_role("button", name="Cancel").click()
    expect(latest).to_contain_text("Approved")
    reset.click()
    window.get_by_role("button", name="Restore sample data").click()
    expect(latest).to_contain_text("REQ-1045")
    window.get_by_role("button", name="Model-driven app").click()
    expect(window).not_to_contain_text("REQ-1046")
    details.get_by_role("button", name="Decline").click()
    expect(details.get_by_role("status")).to_have_text("Declined")
    window.get_by_role("button", name="Canvas app", exact=True).click()
    expect(latest).to_be_focused()
    expect(latest).to_contain_text("Declined")
    window.get_by_role("button", name="Model-driven app").click()
    page.keyboard.press("Escape")
    expect(window).to_be_hidden()
    expect(launch).to_be_focused()
    page.reload()
    expect(page.locator("#app-title")).to_have_text("Request Manager")
    launch.click()
    expect(details.get_by_role("status")).to_have_text("Pending")
    window.get_by_role("button", name="Discuss your project").click()
    expect(page.locator("#contact-title")).to_be_focused()
    print(f"PASS {width}px Power Apps projects, galleries, submit, review, decisions, reset, deep links and inquiry")


def verify(browser, origin, evidence):
    failures = []
    for width in WIDTHS:
        mobile = width <= 820
        full = width in (390, 1440)
        viewport = {"width": width, "height": 844 if mobile else 900}
        with browser.new_context(viewport=viewport, is_mobile=mobile, has_touch=mobile,
                                 reduced_motion="reduce") as context:
            page = context.new_page()
            page.set_default_timeout(8000)
            if full:
                home_to_demo(page, origin, evidence, width, mobile)
            else:
                page.goto(origin + "/demos/")
            launch = page.get_by_role("button", name="Launch Interactive Demo")
            expect(launch).to_be_visible()
            check_viewport(page, width)
            launch.click()
            dialog = page.locator("dialog.demo-window")
            frame = dialog.frame_locator("iframe")
            expect(frame.locator('[data-tone="total"] b')).to_have_text("25")
            if full or width in (320, 360):
                page.screenshot(path=evidence / f"demo-{width}.png")
            toolbar = dialog.locator(".demo-toolbar")
            expect(toolbar.get_by_role("button")).to_have_count(3)
            # Check before Playwright can scroll a clipped button into view.
            clipped = toolbar.evaluate("""bar => [bar, ...bar.querySelectorAll('button')]
                .filter(el => {
                    const r = el.getBoundingClientRect()
                    return !r.width || !r.height || r.left < -0.5 || r.top < -0.5 ||
                           r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5 ||
                           el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight
                }).map(el => [el.ariaLabel || 'toolbar', el.scrollWidth, el.clientWidth,
                               el.scrollHeight, el.clientHeight, el.getBoundingClientRect().toJSON()])""")
            if clipped:
                failures.append(f"{width}px clipped [control, width/box, height/box, bounds] {clipped}")
                continue
            for button in toolbar.get_by_role("button").all():
                expect(button).to_be_in_viewport(ratio=0.99)
            if full:
                reset_demo(page, frame)
            if full or width in (320, 360):
                contact = toolbar.get_by_role("button", name="Discuss your project")
                if mobile:
                    contact.tap()
                else:
                    contact.click()
                expect(dialog).to_be_hidden()
                expect(page).to_have_url(origin + "/demos/#contact")
                expect(page.locator("#contact-title")).to_be_focused()
                expect(page.locator("#contact-title")).to_be_in_viewport(ratio=0.99)
                print(f"PASS {width}px demo closes, scrolls and focuses the contact heading")
            if full:
                resources(page, origin, evidence, width, mobile)
                page.goto(origin + "/demos/")
                pricing(page, origin, mobile)
            if full or width == 320:
                power_apps(page, origin, evidence, width)
            if full:
                page.goto(origin + "/#resources")
            handover(page, origin, evidence, width)
    if failures:
        raise AssertionError("\n".join(failures))
    print(f"PASS toolbar fits at all {len(WIDTHS)} widths from 320 to 1440px")

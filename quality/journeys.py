"""Exercise the built site and its embedded demo in isolated Chromium sessions."""
import re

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
    expect(page.locator(".service-grid article")).to_have_count(4)
    expect(page.locator("#pricing .price")).to_have_text(
        ["Starting at$1,500", "Starting at$3,500", "Starting at$6,000"])
    expect(page.locator(".email a")).to_have_attribute("href", "mailto:slimzztv@outlook.com")
    expect(page.locator("#contact a.primary")).to_have_attribute(
        "href", re.compile(r"^mailto:slimzztv@outlook\.com\?subject=.+"))
    hero = page.locator(".hero-actions")
    discuss = hero.get_by_role("link", name="Discuss Your Project")
    explore = hero.get_by_role("link", name="Explore Asset Manager")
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
    pricing(page, origin, mobile)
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
                pricing(page, origin, mobile)
    if failures:
        raise AssertionError("\n".join(failures))
    print(f"PASS toolbar fits at all {len(WIDTHS)} widths from 320 to 1440px")

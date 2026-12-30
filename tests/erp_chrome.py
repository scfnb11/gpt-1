from playwright.sync_api import sync_playwright, expect
from pathlib import Path
from tempfile import TemporaryDirectory

ext = Path(__file__).resolve().parents[1] / "tools/erp/chrome"
with TemporaryDirectory() as profile, sync_playwright() as pw:
    ctx = pw.chromium.launch_persistent_context(profile, executable_path="/usr/bin/chromium",
        headless=True)
    page = ctx.new_page()
    page.route("http://localhost/*",lambda route: route.fulfill(path=ext / route.request.url.split("/")[-1]))
    page.goto("http://localhost/index.html")
    page.set_default_timeout(3000)
    def mock(route):
        assert route.request.headers["authorization"] == "Bearer dummy"
        route.fulfill(status=status, json={"success":True,"pagination":{"totalElements":12},"data":[{}]})
    page.route("https://openapi.leadplanet.kr/**",mock)
    for status, message in [(200,"연결 성공 · 가맹점 기본정보 12건"), (403,"403")]:
        page.fill("#token","dummy")
        page.click("#run")
        expect(page.locator("output")).to_contain_text(message)
        assert page.input_value("#token") == ""
    ctx.close()
    print("Chrome checks passed")

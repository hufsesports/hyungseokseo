"""히어로 3D 장면을 캡처해 public/wordart.webp(정지 이미지)와 public/og.png(링크 공유 이미지)를 만듭니다.
사용: npx astro build && npx astro preview --port 4329  →  python3 tools/wordart-poster.py
필요: pip install playwright pillow"""
import io
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

PUB = Path(__file__).resolve().parent.parent / 'public'
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    g = b.new_context(viewport={'width': 1360, 'height': 700}, device_scale_factor=2).new_page()
    g.goto('http://localhost:4329/')
    g.wait_for_selector('.art.live')
    g.wait_for_timeout(1500)
    g.add_style_tag(content='html,body,.hero{background:transparent!important}.bar{visibility:hidden}')
    art = Image.open(io.BytesIO(g.locator('.art').screenshot(omit_background=True))).convert('RGBA')
    art.save(PUB / 'wordart.webp', quality=90, method=6)

    g2 = b.new_context(viewport={'width': 1200, 'height': 630}, device_scale_factor=1).new_page()
    g2.goto('http://localhost:4329/')
    g2.wait_for_selector('.art.live')
    g2.add_style_tag(content='.bar,main>:not(.hero){display:none!important}.hero{height:630px;margin:0!important;padding:0!important;align-items:center}'
                             '.art{width:1060px!important}.l2{font-size:36px!important;margin-top:10px}')
    g2.wait_for_timeout(1500)
    g2.screenshot(path=str(PUB / 'og.png'))
    b.close()

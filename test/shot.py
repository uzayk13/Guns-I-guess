import sys, asyncio
from playwright.async_api import async_playwright
async def main():
    page_url, out = sys.argv[1], sys.argv[2]
    wait = int(sys.argv[3]) if len(sys.argv)>3 else 1500
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width':1200,'height':800})
        logs=[]
        pg.on('console', lambda m: logs.append(m.type+': '+m.text))
        pg.on('pageerror', lambda e: logs.append('PAGEERROR: '+str(e)))
        await pg.goto(page_url)
        await pg.wait_for_timeout(wait)
        await pg.screenshot(path=out)
        for l in logs[:30]: print(l)
        await b.close()
asyncio.run(main())

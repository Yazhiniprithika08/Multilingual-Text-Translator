import puppeteer from 'puppeteer';

(async () => {
    try {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        await page.goto('http://localhost:5173');
        await page.waitForSelector('input[type="text"]');
        await page.type('input[type="text"]', 'test');
        await page.type('input[type="password"]', '123');
        await page.click('button[type="submit"]');
        await page.waitForNavigation();

        await page.waitForSelector('textarea');

        // Select source language
        const selects = await page.$$('select');
        await selects[0].select('1');

        // Wait for target dialects to load
        await page.waitForFunction(() => document.querySelectorAll('select')[1].options.length > 1);
        await selects[1].select('1'); // Select source dialect

        await selects[2].select('2');
        await page.waitForFunction(() => document.querySelectorAll('select')[3].options.length > 1);
        await selects[3].select('3'); // Select target dialect

        await page.type('textarea', 'Hello');

        await page.evaluate(() => {
            const btns = Array.from(document.querySelectorAll('button'));
            const translateBtn = btns.find(b => b.innerText.includes('Translate'));
            if (translateBtn) translateBtn.click();
            else throw new Error('Button not found');
        });

        const response = await page.waitForResponse(res => res.url().includes('/api/translate'), { timeout: 5000 });
        console.log('Response Status:', response.status());
        console.log('Response JSON:', await response.json());

        await browser.close();
    } catch (e) {
        console.error('ERROR:', e.message);
        process.exit(1);
    }
})();

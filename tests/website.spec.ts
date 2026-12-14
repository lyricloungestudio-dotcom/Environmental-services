import {test,expect} from '@playwright/test';
test('catalogue, prices, persistent basket and estimate download',async({page})=>{
 await page.goto('/');await expect(page.getByRole('heading',{level:1})).toContainText('Less waste.');
 await page.getByRole('button',{name:'Add Two-seater sofa to basket',exact:true}).click();
 await page.getByRole('button',{name:'Add Cabinet or chest of drawers to basket',exact:true}).click();
 await page.reload();await expect(page.getByRole('button',{name:'Basket 2'})).toBeVisible();
 await page.getByRole('button',{name:'Basket 2'}).click();
 const dialog=page.getByRole('dialog');await expect(dialog).toContainText('£125');
 await dialog.getByRole('button',{name:'Add collection details'}).click();
 await dialog.getByLabel('Collection postcode').fill('SG1 1AA');
 await expect(dialog.getByRole('button',{name:'Save example estimate'})).toBeEnabled();
 const downloaded=page.waitForEvent('download');await dialog.getByRole('button',{name:'Save example estimate'}).click();
 expect((await downloaded).suggestedFilename()).toBe('Environmental-Services-Estimate.txt');
 await expect(dialog.getByRole('status')).toContainText('No booking has been made');
 await page.keyboard.press('Escape');await expect(dialog).not.toBeVisible();
});
test('filters, specialist enquiries and package contents',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Liquids',exact:true}).click();
 await expect(page.locator('.item-card')).toHaveCount(1);
 await page.locator('.item-card').getByRole('button',{name:'Enquire'}).click();
 const dialog=page.getByRole('dialog');await expect(dialog).toContainText('Enquiries aren’t open yet');
 await expect(dialog.getByLabel('Collection type')).toHaveValue('Paint, oils & other liquids');
 await page.keyboard.press('Escape');
 await page.getByRole('button',{name:'All items',exact:true}).click();
 await page.getByRole('textbox',{name:'Search collection items'}).fill('cabnet');await expect(page.locator('.item-card')).toHaveCount(1);
 await page.getByRole('textbox',{name:'Search collection items'}).fill('not-an-item');await expect(page.getByRole('heading',{name:'No items found'})).toBeVisible();
 await page.getByRole('button',{name:'Show all items'}).click();await expect(page.locator('.item-card')).toHaveCount(18);
 await page.locator('.package-card').first().getByRole('button',{name:'Add package to basket'}).click();
 await page.getByRole('button',{name:'Basket 1'}).click();await expect(page.getByRole('dialog')).toContainText('£149');
});
test('mobile layout has no horizontal overflow and supports collection flow',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('/');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.getByRole('button',{name:'Toggle menu'}).click();await expect(page.getByRole('navigation')).toBeVisible();
 await page.getByRole('link',{name:'Packages',exact:true}).first().click();await expect(page.getByRole('navigation')).not.toBeVisible();
 await page.getByRole('button',{name:'Add Double mattress to basket',exact:true}).click();
 await page.getByRole('button',{name:/View collection/}).click();await expect(page.getByRole('dialog')).toContainText('£45');
 await page.getByRole('button',{name:'Add collection details'}).click();
 await page.getByLabel('Collection postcode').fill('invalid');await expect(page.getByRole('button',{name:'Save example estimate'})).toBeDisabled();
 await page.getByRole('button',{name:'Close dialog'}).click();
 await page.screenshot({path:'test-results/mobile.png',fullPage:true});
});
test('production server exposes health and security headers',async({request})=>{
 const res=await request.get('/api/health');expect(res.status()).toBe(200);expect((await res.json()).app).toBe('environmental-services');
 const home=await request.get('/');expect(home.headers()['content-security-policy']).toContain("default-src 'self'");
 expect((await request.post('/api/bookings',{data:{name:'test'}})).status()).toBe(405);
 expect((await request.get('/missing.js')).status()).toBe(404);
});

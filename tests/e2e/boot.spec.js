import {test,expect} from '@playwright/test';
test('forced WebGL boot, scan, pause, resume, reload',async({page})=>{
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('/?renderer=webgl');
  await expect(page.locator('#start')).toBeEnabled();
  await expect(page.locator('#loading')).toContainText('WEBGL2');
  await page.locator('#start').click();
  await expect(page.locator('#hud')).toBeVisible();
  await page.keyboard.press('f');
  await expect(page.locator('.step.done')).toHaveCount(1);
  await page.locator('#pausebtn').click();
  await expect(page.locator('#overlay')).toBeVisible();
  await page.locator('#resume').click();
  await expect(page.locator('#overlay')).toBeHidden();
  await page.reload();
  await expect(page.locator('#continue')).toBeVisible();
  await page.locator('#continue').click();
  await expect(page.locator('.step.done')).toHaveCount(1);
  expect(errors).toEqual([]);
});
test('invalid saved checkpoint does not enable Continue',async({page})=>{
  await page.addInitScript(()=>localStorage.setItem('infinity-first-contact',JSON.stringify({v:2,stage:99,mode:'ground',pos:[0,0,0],savedAt:Date.now()})));
  await page.goto('/?renderer=webgl');
  await expect(page.locator('#start')).toBeEnabled();
  await expect(page.locator('#continue')).toBeHidden();
});

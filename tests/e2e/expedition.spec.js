import {test,expect} from '@playwright/test';
const count=(page,n,timeout=180000)=>expect(page.locator('.step.done')).toHaveCount(n,{timeout});
const distance=async page=>{
  const text=await page.locator('#markerdist').textContent();
  return Number.parseFloat(text)*(text.includes('KM')?1000:1);
};
const within=(page,n)=>expect.poll(()=>distance(page),{timeout:180000,intervals:[250,500,1000]}).toBeLessThan(n);
const capture=async(page,info,name)=>info.attach(name,{body:await page.screenshot(),contentType:'image/png'});
test('complete expedition and explore a new sector through player controls',async({page},info)=>{
  test.setTimeout(600000);
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.setViewportSize({width:900,height:600});
  await page.goto('/?renderer=webgl');
  await expect(page.locator('#start')).toBeEnabled();
  await expect(page.locator('#suitstate')).toHaveText('EVA / GLB RIG');
  await page.locator('#start').click();
  await page.locator('#pausebtn').click();
  await page.locator('#quality').selectOption('low');
  await page.locator('#resume').click();
  await test.step('Cockpit view and telemetry',async()=>{await page.keyboard.press('c');await expect(page.locator('#camera')).toHaveText('CHASE C');await capture(page,info,'00-cockpit');await page.keyboard.press('c');await expect(page.locator('#camera')).toHaveText('COCKPIT C')});
  await test.step('Scan and land',async()=>{
    await page.keyboard.press('f');await count(page,1);
    await page.keyboard.press('f');await count(page,2);
    await expect(page.locator('#mode')).toHaveText('LANDED');
    await capture(page,info,'01-touchdown');
  });
  await test.step('Exit, walk, navigate and recover core',async()=>{
    await page.keyboard.press('f');await count(page,3);
    await expect(page.locator('#mode')).toHaveText('SURFACE EVA');
    const before=await distance(page);
    await page.keyboard.down('w');
    try{await expect.poll(()=>distance(page),{timeout:15000}).toBeLessThan(before-1)}finally{await page.keyboard.up('w')}
    await page.keyboard.press('e');await within(page,4.5);
    await page.keyboard.press('f');await count(page,4);
    await capture(page,info,'02-data-recovered');
  });
  await test.step('Return and transmit',async()=>{
    await page.keyboard.press('e');await within(page,8);
    await page.keyboard.press('f');await count(page,5);
    await expect(page.locator('#mode')).toHaveText('LANDED');
    await page.keyboard.press('f');
    await expect.poll(async()=>Number((await page.locator('#alt').textContent()).replace(/[^0-9]/g,'')),{timeout:180000}).toBeGreaterThan(4100);
    await page.keyboard.press('f');await count(page,6);
    await capture(page,info,'03-mission-complete');
  });
  await test.step('Reload completed mission and travel to Obsidian Basin',async()=>{
    await page.reload();await expect(page.locator('#continue')).toBeVisible();
    await page.locator('#continue').click();await count(page,6);
    await page.locator('#mapbtn').click();
    await expect(page.locator('#sectors button')).toHaveCount(5);
    await page.getByRole('button',{name:/Obsidian Basin/}).click();
    await expect(page.locator('#mode')).toHaveText('LANDED',{timeout:180000});
    await page.keyboard.press('f');await expect(page.locator('#mode')).toHaveText('SURFACE EVA');
    await expect(page.locator('#location')).toContainText('OBSIDIAN BASIN');
    await capture(page,info,'04-obsidian-basin');
    await page.keyboard.press('e');await within(page,8);
    await page.keyboard.press('f');await expect(page.locator('#mode')).toHaveText('LANDED');
    await page.keyboard.down('Shift');
    try{await expect(page.locator('#mode')).not.toHaveText('LANDED',{timeout:15000})}finally{await page.keyboard.up('Shift')}
    await count(page,6);
  });
  expect(errors).toEqual([]);
});

import {test,expect} from '@playwright/test';
for(const viewport of [{width:390,height:844},{width:844,height:390}]){
 test('touch HUD keeps actions reachable at '+viewport.width+'x'+viewport.height,async({browser})=>{
  const context=await browser.newContext({viewport,hasTouch:true,isMobile:true,deviceScaleFactor:1});
  try{const page=await context.newPage();await page.goto('/?renderer=webgl');await expect(page.locator('#start')).toBeEnabled();await page.locator('#start').tap();await expect(page.locator('#hud')).toBeVisible();await expect(page.locator('#leftstick')).toBeVisible();const boxes=await page.locator('.buttons button').evaluateAll(els=>els.map(e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,top:r.top,bottom:r.bottom}}));for(const b of boxes){expect(b.left).toBeGreaterThanOrEqual(0);expect(b.right).toBeLessThanOrEqual(viewport.width+.5);expect(b.bottom).toBeLessThanOrEqual(viewport.height+.5)}for(let i=1;i<boxes.length;i++)expect(boxes[i].left).toBeGreaterThanOrEqual(boxes[i-1].right-.5);await page.locator('#interact').tap();await expect(page.locator('.step.done')).toHaveCount(1);await page.locator('#pausebtn').tap();await expect(page.locator('#overlay')).toBeVisible()}finally{await context.close()}
 });
}

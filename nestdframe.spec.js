//ts-check
const {test, expect} = require ("@playwright/test");
test ('Handling Nested Frame', async({page}) =>{
    await page.goto ("https://the-internet.herokuapp.com/nested_frames")
    //PARENT FRAME
    const MainFrame = await page.locator('[name="frame-top"]')
    //CHILD FRAMES
    const LeftFrame = await page.frameLocator('[name="frame-left"]').locator('body').textContent()
    console.log(LeftFrame)
    const MiddleFrame = await page.frameLocator('[name="frame-middle"]').locator('body').textContent()
    console.log(MiddleFrame)
    const RightFrame = await page.frameLocator('[name="frame-right"]').locator('body').textContent()
    console.log(RightFrame)
    await page.waitForTimeout(5000);
})






//npx playwright test -g 'Handling Nested Frame' --headed
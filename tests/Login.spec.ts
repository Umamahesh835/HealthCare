import { test, expect, firefox, Browser, Page, FrameLocator, Locator } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test("Login", async({page})=>{

    const loginPage = new LoginPage(page);

    await page.goto("https://healthcare.pallasoftsolutions.com/");
    await loginPage.enterCredentials("training.admin@local.test","Tr!AtFDhiV4ADcqWg7b");
    
    //await page.pause();
    
  
})
/*test("verify employee", async ({page})=>{

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForLoadState('load');
    await page.locator("[name = 'txtUserName']").fill("Maheshreddy");
    await page.locator("[name = 'txtPassword']").fill("Maheshpw@123");
    await page.locator("[name = 'Submit']").click();
    
    let WelcomeMsg:string|null = await page.locator('ul li').nth(0).textContent();
    console.log("The welcome message is : "+WelcomeMsg);
    await page.waitForLoadState('load');
    let frame:FrameLocator = page.frameLocator("#rightMenu");
    let dropdown:Locator = frame.locator("#loc_code");
    let droplist:Locator = dropdown.locator('option');
    let dropdownsize:number = await droplist.count();

    for(let i=0;i<dropdownsize;i++)
    {
        let text:string|null = await droplist.nth(i).textContent();
        console.log("The dropdown options are : "+text);
    }
    await dropdown.selectOption({index: 1});
    await frame.locator('#loc_name').fill("0007");
    await frame.locator("xpath=//input[@onclick ='returnSearch();']").click();
    let count:number = await frame.locator("xpath=//tbody//tr/td[3]/a").count();
    console.log(count);
    await page.waitForTimeout(3000);
    let empname:string|null =await frame.locator("//table//tbody//tr[1]/td[3]/a").textContent();
    console.log("The emp name is :"+empname);




})

test('delete employee', async({page})=>{
 
    
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForLoadState('load');
    await page.locator("[name = 'txtUserName']").fill("Maheshreddy");
    await page.locator("[name = 'txtPassword']").fill("Maheshpw@123");
    await page.locator("[name = 'Submit']").click();
    
    let WelcomeMsg:string|null = await page.locator('ul li').nth(0).textContent();
    console.log("The welcome message is : "+WelcomeMsg);
    await page.waitForLoadState('load');
    let frame:FrameLocator = page.frameLocator("#rightMenu");
    let dropdown:Locator = frame.locator("#loc_code");
    let droplist:Locator = dropdown.locator('option');
    let dropdownsize:number = await droplist.count();

    for(let i=0;i<dropdownsize;i++)
    {
        let text:string|null = await droplist.nth(i).textContent();
        console.log("The dropdown options are : "+text);
    }

    let checkbox= frame.locator('//table//tbody//tr[2]/td[1]/input');
    await checkbox.check();
    if(await checkbox.isChecked()){

        console.log("the checkbox is checked");
    }else{
        console.log("the checkbox not checked");
    }
    await frame.locator("//input[@onclick='returnDelete();']").click();
    await page.waitForTimeout(3000);
    let deletemsg:string|null = await frame.getByText("Successfully Deleted").textContent();
    console.log('the employee : '+deletemsg);

})

test("edit employee", async({page})=> {


    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.waitForLoadState('load');
    await page.locator("[name = 'txtUserName']").fill("Maheshreddy");
    await page.locator("[name = 'txtPassword']").fill("Maheshpw@123");
    await page.locator("[name = 'Submit']").click();
    
    let WelcomeMsg:string|null = await page.locator('ul li').nth(0).textContent();
    console.log("The welcome message is : "+WelcomeMsg);
    await page.waitForLoadState('load');
    let frame:FrameLocator = page.frameLocator("#rightMenu");
    let dropdown:Locator = frame.locator("#loc_code");
    let droplist:Locator = dropdown.locator('option');
    let dropdownsize:number = await droplist.count();

    for(let i=0;i<dropdownsize;i++)
    {
        let text:string|null = await droplist.nth(i).textContent();
        console.log("The dropdown options are : "+text);
    }

    await frame.locator("//table//tbody//tr[1]/td[3]/a").click();

    let empid:string|null = await frame.locator('//table//tbody/tr[1]/td[2]').textContent();

    console.log("The emp id before edit : "+empid);
    //click on edit button
    await frame.locator('#btnEditPers').click();
    await page.waitForTimeout(3000);
    //clear empid
    await frame.locator('#txtEmployeeId').clear();
    //enter new empid
    await frame.locator('#txtEmployeeId').fill("0015");
    //click on save
    await frame.locator('#btnEditPers').click();
    //click on back button
    await frame.locator('.backbutton').click();

    await page.waitForTimeout(3000);
    //empid after edit
    let empid1:string|null = await frame.locator('//table//tbody/tr[1]/td[2]').textContent();

    console.log("The emp id after edit : "+empid1);

})*/
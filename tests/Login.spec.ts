import { test } from '../fixtures/BaseFixture.ts';
import { expect, Locator, Page } from 'playwright/test';
import { LoginPage } from "../pages/LoginPage";
import { DashBoard } from "../pages/DashBoard";
import loginData from "../testdata/loginData.json";

test("Login with valid credentials", async({page,loginPage,dashboard})=>{

    await page.goto("https://healthcare.pallasoftsolutions.com/");
    await page.waitForLoadState('load');
    let text:string|null = await loginPage.getLoginText();
    console.log("The text is : "+text);
    expect(text).toContain("Sign in with the account provided to you.");
    await loginPage.enterCredentials("training.admin@local.test","Tr!AtFDhiV4ADcqWg7b");
    let welcomeText:string|null = await dashboard.getWelcomeMessage();
    expect(welcomeText).toContain("Training Administrator");
    await dashboard.enterSearchText("Sindu Mora");
    //await page.pause();
    

})

test("Invalid email and password", async({page})=>{

    const loginPage = new LoginPage(page);
    const dashBoard = new DashBoard(page);

    await page.goto("https://healthcare.pallasoftsolutions.com/");
    await page.waitForLoadState('load');
    let text:string|null = await loginPage.getLoginText();
    console.log("The text is : "+text);
    expect(text).toContain("Sign in with the account provided to you.");
    await loginPage.enterCredentials("umamumr@gmail.com","Mahesh@123");
    let invalidtext:string|null  = await loginPage.getInvalidMsg();
    expect(invalidtext).toContain("Invalid credentials.");
})

test("Valid email, invalid password", async({page})=>{

    const loginPage = new LoginPage(page);
    const dashBoard = new DashBoard(page);

    await page.goto("https://healthcare.pallasoftsolutions.com/");
    await page.waitForLoadState('load');
    await loginPage.enterCredentials("training.admin@local.test","Mahesh@123");
    let invalidtext:string|null  = await loginPage.getInvalidMsg();
    expect(invalidtext).toContain("Invalid credentials.");
})

test("Invalid email, valid-format password", async({page})=>{

    const loginPage = new LoginPage(page);
    const dashBoard = new DashBoard(page);

    await page.goto("https://healthcare.pallasoftsolutions.com/");
    await page.waitForLoadState('load');
    await loginPage.enterCredentials("umamumr@gmail.com","Mahesh@123");
    let invalidtext:string|null  = await loginPage.getInvalidMsg();
    expect(invalidtext).toContain("Invalid credentials.");
})
test("Both fields empty", async({page})=>{

    const loginPage = new LoginPage(page);
    const dashBoard = new DashBoard(page);

    await page.goto("https://healthcare.pallasoftsolutions.com/");
    await page.waitForLoadState('load');
    await loginPage.enterCredentials("","");
    const validationMessage = await loginPage.Email.evaluate(
        (element: HTMLInputElement) => element.validationMessage
    );
    console.log(validationMessage);
})
test("Email empty", async({page})=>{

    const loginPage = new LoginPage(page);
    const dashBoard = new DashBoard(page);

    await page.goto("https://healthcare.pallasoftsolutions.com/");
    await page.waitForLoadState('load');
    await loginPage.enterCredentials("","Tr!AtFDhiV4ADcqWg7b");
    const validationMessage = await loginPage.Email.evaluate(
        (element: HTMLInputElement) => element.validationMessage
    );
    console.log(validationMessage);
})

test("table data", async({page})=>{
    const loginPage = new LoginPage(page);
    const dashBoard = new DashBoard(page);

    await page.goto("https://healthcare.pallasoftsolutions.com/");
    await loginPage.enterCredentials("training.admin@local.test","Tr!AtFDhiV4ADcqWg7b");
    let welcomeText:string|null = await dashBoard.getWelcomeMessage();
    expect(welcomeText).toContain("Training Administrator");
    await dashBoard.getTableDetails();


})

test("orange", async({page})=>{
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
   
    let image:Locator = page.locator("//img[@src='themes/orange/pictures/orange_new_13.jpg']");
    let width:string|null = await image.getAttribute('width');
    let Height:string|null = await image.getAttribute('height');

    console.log("The width of image is "+width);
    console.log("The height of image is "+Height);

   
})

test("api" , async({request})=>{

    const response = await request.get("https://jsonplaceholder.typicode.com/users/1");

    console.log(response.status());

    const responseBody = await response.json();
    console.log(responseBody);
    expect(response.status()).toBe(200);
    expect(responseBody.id).toBe(1);

})

for (const [datasetName, data] of Object.entries(loginData)){
test(`Login data - ${datasetName}`, async ({ page }) => {

    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
    await page.locator("[name='txtUserName']").fill(data.username);
    await page.locator("[name='txtPassword']").fill(data.password);
    await page.locator("//input[@type='Submit']").click();
    
})
}
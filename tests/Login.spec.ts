import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashBoard } from "../pages/DashBoard";

test("Login with valid credentials", async({page})=>{

    const loginPage = new LoginPage(page);
    const dashBoard = new DashBoard(page);

    await page.goto("https://healthcare.pallasoftsolutions.com/");
    await page.waitForLoadState('load');
    let text:string|null = await loginPage.getLoginText();
    console.log("The text is : "+text);
    expect(text).toContain("Sign in with the account provided to you.");
    await loginPage.enterCredentials("training.admin@local.test","Tr!AtFDhiV4ADcqWg7b");
    let welcomeText:string|null = await dashBoard.getWelcomeMessage();
    expect(welcomeText).toContain("Training Administrator");
    
  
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
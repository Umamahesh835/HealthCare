import { Locator, Page } from "@playwright/test";


export class LoginPage{

    readonly page:Page;
    readonly loginText;
    readonly WelcomeText:Locator;
    readonly Email:Locator;
    readonly Password:Locator;
    readonly SignIn:Locator;
    readonly InvalidMsg:Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.loginText = page.getByText("Sign in with the account provided to you.");
        this.WelcomeText = page.getByText("Welcome back");
        this.Email = page.getByLabel("Email address");
        this.Password = page.getByLabel("Password");
        this.SignIn = page.getByRole('button', {name: 'Sign in securely →'});
        this.InvalidMsg = page.getByText("Invalid credentials.");

    }

    async getLoginText():Promise<string|null>{
        return await this.loginText.textContent();
    }
    async getWelcomeText():Promise<string|null>{
        return await this.WelcomeText.textContent();
    }
    async enterCredentials(email:string,password:string):Promise<void>{
        await this.Email.fill(email);
        await this.Password.fill(password);
        await this.SignIn.click();
    }
    async getInvalidMsg():Promise<string|null>{
        return await this.InvalidMsg.textContent();
    }
    
}
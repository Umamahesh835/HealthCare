import { Locator, Page } from "@playwright/test";


export class LoginPage{

    readonly page:Page;
    readonly Email:Locator;
    readonly Password:Locator;
    readonly SignIn:Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.Email = page.getByLabel("Email address");
        this.Password = page.getByLabel("Password");
        this.SignIn = page.getByRole('button', {name: 'Sign in securely →'});



    }

    async enterCredentials(email:string,password:string){
        await this.Email.fill(email);
        await this.Password.fill(password);
        await this.SignIn.click();
    }
    
}
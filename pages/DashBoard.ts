import { Locator, Page } from "@playwright/test";


export class DashBoard{
    readonly page:Page;
    readonly welcomeMessage:Locator;

    constructor(page:Page)
    {
        this.page = page;
        this.welcomeMessage = page.getByText("Training Administrator");

    }

    async getWelcomeMessage():Promise<string|null>{
        return await this.welcomeMessage.textContent();
    }
}
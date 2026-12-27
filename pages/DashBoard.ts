import { Locator, Page } from "@playwright/test";


export class DashBoard{
    readonly page:Page;
    readonly welcomeMessage:Locator;
    readonly tableDetails:Locator;
    readonly SearchBar:Locator;
    
    constructor(page:Page)
    {
        this.page = page;
        this.welcomeMessage = page.getByText("Training Administrator");
        this.tableDetails = page.locator("xpath=//div//table");
        this.SearchBar = page.getByPlaceholder("Search by applicant or application ID");
    

    }

    async getWelcomeMessage():Promise<string|null>{
        return await this.welcomeMessage.textContent();
    }
    async getTableDetails(){

    let rows = this.tableDetails.locator("tr");
    let rowscount = await rows.count();
    for(let i:number =0;i<rowscount;i++){

        let columns = await rows.locator("td").allTextContents();
        console.log(columns);

    }
}

    async enterSearchText(text:string):Promise<void>{
        await this.SearchBar.fill(text);
    }
        

}
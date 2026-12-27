import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashBoard } from '../pages/DashBoard';


type MyFixtures = {
    loginPage: LoginPage;
    dashboard: DashBoard;
};

export const test = base.extend<MyFixtures>({

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },

    dashboard: async ({ page }, use) => {
        const dashboardPage = new DashBoard(page);
        await use(dashboardPage);
    }

});
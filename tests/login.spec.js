import { test, expect } from '@playwright/test';

import {LoginPage} from '../pages/login'

test('login test', async ({ page }) => {

    const Login = new LoginPage(page)

    await Login.gotoURL()
    await Login.loginMethod('tomsmith','SuperSecretPassword')
});
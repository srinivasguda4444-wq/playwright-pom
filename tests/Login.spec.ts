import { test, expect } from '@playwright/test';

import { user } from '../testdata/testdata';
import { HomePage } from '../pages/Home.page';
import { LoginPage } from '../pages/login.page';
import { SettingsPage } from '../pages/Settings.page';
import { LogoutPage } from '../pages/Logout.page';

test('User can login and logout', async ({ page }) => {
  // Page objects
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const settingsPage = new SettingsPage(page);
  const logoutPage = new LogoutPage(page);

  // Open home and login
  await homePage.open();

  //await homePage.goToLoginPage();
  await loginPage.login(user.email, user.password);

  // Verify login
  expect(await loginPage.isLoginSuccessful()).toBeTruthy();

  // Logout
  await settingsPage.logout();

  // Verify logout
  expect(await logoutPage.userIsLoggedOut()).toBeTruthy();
});

test.skip('User cannot login with invalid credentials', async ({ page }) => {
  // Page objects
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const logoutPage = new LogoutPage(page);

  // Open home and login
  await homePage.open();
  await homePage.goToLoginPage();
  //await loginPage.login('');

  // Verify error message
  //expect(await loginPage.isErrorMessageVisible()).toBeTruthy();

  // Verify still logged out
  expect(await logoutPage.userIsLoggedOut()).toBeTruthy();
});


test.skip('User can update profile settings', async ({ page }) => {
  // Page objects
  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const settingsPage = new SettingsPage(page);
  const logoutPage = new LogoutPage(page);
  // Open home and login
  await homePage.open();
  await homePage.goToLoginPage();
  await loginPage.login(user.email, user.password);
  // Verify login
  expect(await homePage.userIsLoggedIn()).toBeTruthy();
  // Navigate to settings
  await homePage.goToSettings();
  // Update profile
  const newUsername = 'testuser' + Date.now();
  const newEmail = 'testuser' + Date.now() + '@example.com';
  const newPassword = 'NewPass123!';

  await settingsPage.updateProfile('https://newimage.url',
    newUsername, 'New bio', newEmail, newPassword);

  // Verify profile update by checking if the new username appears in the UI
  expect(await page.textContent('a[routerlink="/@' + newUsername + '"]')).toBe(newUsername);

  // Logout
  await settingsPage.logout();

  // Verify logout
  expect(await logoutPage.userIsLoggedOut()).toBeTruthy();
});



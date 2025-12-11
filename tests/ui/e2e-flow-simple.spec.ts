import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/login-page'
import { faker } from '@faker-js/faker/locale/en'
import { PASSWORD, USERNAME } from '../../config/env-data'

test('signIn button disabled when incorrect data inserted', async ({ page }) => {
  const authPage = new LoginPage(page)
  await authPage.open()
  await authPage.usernameField.fill(faker.lorem.word(2))
  await authPage.passwordField.fill(faker.lorem.word(7))
  await expect(authPage.signInButton).toBeDisabled()
})

test('login with correct credentials and verify order creation page', async ({ page }) => {
  const authPage = new LoginPage(page)
  await authPage.open()
  const orderCreationPage = await authPage.signIn(USERNAME, PASSWORD)
  await expect(orderCreationPage.mainpageLink).toBeVisible()
  await expect(orderCreationPage.usernameField).toBeVisible()
  await expect(orderCreationPage.orderButton).toBeVisible()
})

test('login and create order', async ({ page }) => {
  const authPage = new LoginPage(page)
  await authPage.open()
  const orderCreationPage = await authPage.signIn(USERNAME, PASSWORD)
  await orderCreationPage.usernameField.fill(faker.lorem.word(2))
  await orderCreationPage.phoneField.fill(faker.lorem.word(6))
  await (orderCreationPage.orderButton).click()
  await expect(orderCreationPage.orderCreatedButton).toBeVisible()

})

test('logout and check sing-in button', async ({ page }) => {
  const authPage = new LoginPage(page)
  await authPage.open()
  const orderCreationPage = await authPage.signIn(USERNAME, PASSWORD)
  await (orderCreationPage.logoutButton).click()
  await expect(authPage.signInButton).toBeVisible()

})

test('Verify language toggle is visible', async ({ page }) => {
  const authPage = new LoginPage(page)
  await authPage.open()
  await authPage.verifyLanguageSelector()

})



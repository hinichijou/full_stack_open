const { test, expect, beforeEach, describe } = require('@playwright/test')
const { loginWith, createBlog, expectSuccessMessage, createUser, createBlogAndExpectVisible, likeBlogAndHide, assertBlogOrder } = require('./helper')

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await createUser(request, 'Matti Luukkainen', 'mluukkai', 'salainen')

    await page.goto('/')
  })

  test('Login form is shown', async ({ page }) => {
    const locatorHeader = await page.getByText('Log in to application')
    const locatorUsername = await page.getByText('username')
    const locatorPassword = await page.getByText('password')
    const locatorUsernameInput = await page.getByLabel('Username')
    const locatorPasswordInput = await page.getByLabel('Password')
    const locatorLoginButton = await page.getByRole('button', { name: 'login' })
    await expect(locatorHeader).toBeVisible()
    await expect(locatorUsername).toBeVisible()
    await expect(locatorPassword).toBeVisible()
    await expect(locatorUsernameInput).toBeVisible()
    await expect(locatorPasswordInput).toBeVisible()
    await expect(locatorLoginButton).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
      await page.waitForLoadState()
      const locatorBlogs = await page.getByRole('heading', { name: 'Blogs', exact: true })
      await expect(locatorBlogs).toBeVisible()
      await expectSuccessMessage(page, 'Login successful. Welcome')
    })

    test('fails with wrong credentials', async ({ page }) => {
      await page.getByLabel('Username').fill('mluukkai')
      await page.getByLabel('Password').fill('wrong')
      await page.getByRole('button', { name: 'login' }).click()

      const errorDiv = await page.locator('.error')
      await expect(errorDiv).toContainText('wrong username or password')
      await expect(errorDiv).toHaveCSS('border-style', 'solid')
      await expect(errorDiv).toHaveCSS('color', 'rgb(255, 0, 0)')

      await expect(page.getByText('Blogs')).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
    })
  
    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, 'test title', 'test author', 'testurl')
      await page.waitForLoadState()
      await expect(page.getByText('test title test author')).toBeVisible()
      await expectSuccessMessage(page, `a new blog test title by test author added`)
    })

    test('a blog can be liked', async ({ page }) => {
      await createBlog(page, 'test title', 'test author', 'testurl')
      await page.waitForLoadState()
      await page.getByRole('button', { name: 'view' }).click()
      await page.getByRole('button', { name: 'like' }).click()
      await page.waitForLoadState()
      await expect(page.getByText('likes 1')).toBeVisible()
    })

    test('a blog can be deleted by the person who created it', async ({ page }) => {
      await createBlog(page, 'test title', 'test author', 'testurl')
      await page.waitForLoadState()
      await expect(page.getByText('test title test author')).toBeVisible()
      await page.getByRole('button', { name: 'view' }).click()
      //register a dialog handler
      page.on('dialog', dialog => dialog.accept());
      await page.getByRole('button', { name: 'remove' }).click()
      await page.waitForLoadState()
      await expect(page.getByText('test title test author')).not.toBeVisible()
    })

    test('a blog cannot be deleted by a person who did not create it', async ({ page, request }) => {
      await createUser(request, 'nichijou', 'hinichijou', 'salasanainen')

      await createBlog(page, 'test title', 'test author', 'testurl')
      await page.waitForLoadState()
      await expect(page.getByText('test title test author')).toBeVisible()
      await page.getByRole('button', { name: 'logout' }).click()
      await loginWith(page, 'hinichijou', 'salasanainen')
      await page.waitForLoadState()
      await expect(page.getByText('test title test author')).toBeVisible()
      await page.getByRole('button', { name: 'view' }).click()
      await expect(page.getByRole('button', { name: 'remove' })).not.toBeVisible()
    })

    test('blogs are ordered based on the amount of likes', async ({ page }) => {
      await createBlogAndExpectVisible(page, 'test title', 'test author', 'testurl', true)
      await createBlogAndExpectVisible(page, 'test title2', 'test author2', 'testurl2', true)
      await createBlogAndExpectVisible(page, 'test title3', 'test author3', 'testurl3', true)

      await likeBlogAndHide(page, 'test title test author', 1)

      await assertBlogOrder(page, ['test title test author'])

      await likeBlogAndHide(page, 'test title2 test author2', 1)
      await likeBlogAndHide(page, 'test title2 test author2', 2)

      await assertBlogOrder(page, ['test title2 test author2', 'test title test author', 'test title3 test author3'])

      await likeBlogAndHide(page, 'test title3 test author3', 1)
      await likeBlogAndHide(page, 'test title3 test author3', 2)
      await likeBlogAndHide(page, 'test title3 test author3', 3)

      await assertBlogOrder(page, ['test title3 test author3', 'test title2 test author2', 'test title test author'])
    })
  })
})
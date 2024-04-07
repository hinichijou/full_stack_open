const { expect } = require('@playwright/test')

const createUser = async (request, name, username, password) => {
  await request.post('/api/users', {
    data: {
      name: name,
      username: username,
      password: password
    }
  })
}

const loginWith = async (page, username, password)  => {
  await page.getByLabel('Username').fill(username)
  await page.getByLabel('Password').fill(password)
  await page.getByRole('button', { name: 'login' }).click()
}

const createBlog = async (page, title, author, url) => {
  await page.getByRole('button', { name: 'create new blog' }).click()
  await page.getByLabel('Title').fill(title)
  await page.getByLabel('Author').fill(author)
  await page.getByLabel('url').fill(url)
  await page.getByRole('button', { name: 'create' }).click()
}

const expectSuccessMessage = async (page, message) => {
  const successDiv = await page.locator('.success')
  await expect(successDiv).toContainText(message)
  await expect(successDiv).toHaveCSS('border-style', 'solid')
  await expect(successDiv).toHaveCSS('color', 'rgb(0, 128, 0)')
}

export { loginWith, createBlog, expectSuccessMessage, createUser }
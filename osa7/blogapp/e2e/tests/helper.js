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

const createBlogAndExpectVisible = async (page, title, author, url) => {
  await createBlog(page, title, author, url, true)
  await page.waitForLoadState()
  await expect(page.getByText(`${title} ${author}`)).toBeVisible()
}

const likeBlogAndHide = async (page, blogshort, expectedLikes) => {
  const blogText = await page.getByText(blogshort)
  const blogTextParent = await blogText.locator('..')
  await blogTextParent.getByRole('button', { name: 'view' }).click()
  await page.getByRole('button', { name: 'like' }).click()
  await page.waitForLoadState()
  await expect(page.getByText(`likes ${expectedLikes}`)).toBeVisible()
  await blogTextParent.getByRole('button', { name: 'hide' }).click()
}

const assertBlogOrder = async (page, expectedBlogs) => {
  const viewButtons = await page.getByRole('button', { name: 'view' }).all()
  console.log(viewButtons)

  for (let index = 0; index < viewButtons.length; index++) {
    const blog = viewButtons[index].locator('..')
    console.log(blog)
    if(expectedBlogs.length > index)
      await expect(blog).toContainText(expectedBlogs[index])
    else
      break
  }
}

const expectSuccessMessage = async (page, message) => {
  const successDiv = await page.locator('.success')
  await expect(successDiv).toContainText(message)
  await expect(successDiv).toHaveCSS('border-style', 'solid')
  await expect(successDiv).toHaveCSS('color', 'rgb(0, 128, 0)')
}

export { loginWith, createBlog, expectSuccessMessage, createUser, createBlogAndExpectVisible, likeBlogAndHide, assertBlogOrder }
const config = require('../utils/config')
const { test, after, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const api = supertest(app)

const helper = require('./test_helper')
const test_data = require('./data/test_data')
const Blog = require('../models/blog')

beforeEach(async () => {
  await Blog.deleteMany({})
  await Blog.insertMany(test_data.blogs)
})

const getBlogs = async() => {
  return await api
    .get(config.BLOGS_PATH)
    .expect(200)
    .expect('Content-Type', /application\/json/)
}

describe('fetch all blogs', () => {
  test('blogs are returned as json', async () => {
    await getBlogs()
  })

  test('there is expected amount of blogs', async () => {
    const response = await getBlogs()
    assert.strictEqual(response.body.length, test_data.blogs.length)
  })

  //I don't think this needs to be separate test as the call is the same as above but this was a separate task (4.9)
  test('blogs have expected properties', async () => {
    const response = await getBlogs()
    for (const blog of response.body)
      assert.deepStrictEqual(Object.keys(blog), test_data.blogProperties)
  })
})

const assertAdded = async(blog) => {
  await api
    .post(config.BLOGS_PATH)
    .send(blog)
    .expect(201)
    .expect('Content-Type', /application\/json/)

  const response = await getBlogs()

  assert.strictEqual(response.body.length, test_data.blogs.length + 1)

  const addedBlog = response.body.find(b => b.title === blog.title)
  assert.ok(addedBlog)

  return addedBlog
}

const assertNotAdded = async (blog) => {
  await api
    .post(config.BLOGS_PATH)
    .send(blog)
    .expect(400)

  const response = await getBlogs()

  assert.strictEqual(response.body.length, test_data.blogs.length)
}

describe('addition of a new blog', () => {
  test('a valid blog can be added', async () => {
    const addedBlog = await assertAdded(test_data.validBlogToAdd)
    for (const property of test_data.blogProperties) {
      //id added by mongo so equality with client data can't be validated
      if (property !== 'id')
        assert.strictEqual(addedBlog[property], test_data.validBlogToAdd[property])
    }
  })

  //4.11, defined likes 0 as a schema default, based on the documentation that should be a valid solution
  test('a blog with no likes can be added', async () => {
    const addedBlog = await assertAdded(test_data.blogNoLikes)
    assert.strictEqual(addedBlog.likes, 0)
  })

  //4.12 didn't specify author but treating it as required (at least for now)
  test('a blog with no title, url or author should not be added', async () => {
    await assertNotAdded(test_data.blogNoTitle)
    await assertNotAdded(test_data.blogNoUrl)
    await assertNotAdded(test_data.blogNoAuthor)
  })
})

describe('deletion of a blog', (blog) => {
  const assertDeleted = async(id) => {
    await api
      .delete(`${config.BLOGS_PATH}/${id}`)
      .expect(204)

    return await helper.blogsInDb()
  }

  test('succeeds with status code 204 if id is valid', async () => {
    const blogsAtStart = await helper.blogsInDb()
    const blogToDelete = blogsAtStart[0]

    const blogsAtEnd = await assertDeleted(blogToDelete.id)

    assert.strictEqual(blogsAtEnd.length, test_data.blogs.length - 1)

    const addedBlog = blogsAtEnd.find(b => b.title === blogToDelete.title)
    assert.ifError(addedBlog)
  })

  test('returns status code 204 also if id is not valid', async () => {
    const blogsAtEnd = await assertDeleted('1111a1aa1a111111111111a1')
    assert.strictEqual(blogsAtEnd.length, test_data.blogs.length)
  })

})

describe('modify a blog', () => {
  const assertModified = async(property, modifiedValue) => {
    const blogsAtStart = await helper.blogsInDb()

    const blogToModify = blogsAtStart[0]
    blogToModify[property] = modifiedValue

    const resultBlog = await api
      .put(`${config.BLOGS_PATH}/${blogToModify.id}`)
      .send(blogToModify)
      .expect(200)
      .expect('Content-Type', /application\/json/)

    assert.deepStrictEqual(resultBlog.body[property], blogToModify[property])
  }

  test('modify title', async () => await assertModified('title', 'THISISAMODIFIEDTITLE'))
  test('modify url', async () => await assertModified('url', 'THISISAMODIFIEDURL'))
  test('modify author', async () => await assertModified('author', 'THISISAMODIFIEDAUTHOR'))
  test('modify likes', async () => await assertModified('likes', 999999))

  const assertNotModified = async(property, modifiedValue, status) => {
    const blogsAtStart = await helper.blogsInDb()

    const blogToModify = blogsAtStart[0]
    blogToModify[property] = modifiedValue

    const resultBlog = await api
      .put(`${config.BLOGS_PATH}/${blogToModify.id}`)
      .send(blogToModify)
      .expect(status)

    assert.notDeepStrictEqual(resultBlog.body[property], blogToModify[property])
  }

  //Undefined values are not validated, the modification is ignored and backend returns 200. So basically the client could send only the modified value and it should work the same
  //Setting empty values is blocked bu the validation (at least for strings)
  test('remove title', async () => await assertNotModified('title', '', 400))
  test('remove url', async () => await assertNotModified('url', '', 400))
  test('remove author', async () => await assertNotModified('author', '', 400))
  test('remove likes', async () => await assertNotModified('likes', undefined, 200))
  test('set string to likes', async () => await assertNotModified('likes', 'likes', 400))
})

after(async () => {
  await mongoose.connection.close()
})
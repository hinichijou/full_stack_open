const { test, describe } = require('node:test')
const assert = require('node:assert')
const totalLikes = require('../utils/list_helper').favouriteBlog
const blogs = require('./data/test_data').blogs

describe('favourite blog', () => {
  test('of empty list is null', () => {
    assert.strictEqual(totalLikes([]), undefined)
  })

  test('when list has only one blog equals that blog', () => {
    assert.strictEqual(totalLikes([blogs[1]]), blogs[1])
  })

  test('of a bigger list is returned correctly', () => {
    assert.strictEqual(totalLikes(blogs), blogs[2])
  })
})
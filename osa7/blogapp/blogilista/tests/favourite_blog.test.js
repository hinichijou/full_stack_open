const { test, describe } = require('node:test')
const assert = require('node:assert')
const favouriteBlog = require('../utils/list_helper').favouriteBlog
const blogs = require('./data/test_data').blogs
const favouriteblog = require('./data/test_data').favouriteBlogObj

describe('favourite blog', () => {
    test('of empty list is null', () => {
        assert.strictEqual(favouriteBlog([]), undefined)
    })

    test('when list has only one blog equals that blog', () => {
        assert.strictEqual(favouriteBlog([blogs[1]]), blogs[1])
    })

    test('of a bigger list is returned correctly', () => {
        assert.deepStrictEqual(favouriteBlog(blogs), favouriteblog)
    })
})

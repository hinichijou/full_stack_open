const { test, describe } = require('node:test')
const assert = require('node:assert')
const mostBlogs = require('../utils/list_helper').mostBlogs
const blogs = require('./data/test_data').blogs
const mostblogs = require('./data/test_data').mostBlogsObj

describe('most blogs', () => {
    test('of empty list is null', () => {
        assert.strictEqual(mostBlogs([]), undefined)
    })

    test('when list has only one blog equals 1', () => {
        assert.deepStrictEqual(mostBlogs([blogs[1]]), {
            author: blogs[1].author,
            blogs: 1,
        })
    })

    test('of a bigger list is returned correctly', () => {
        assert.deepStrictEqual(mostBlogs(blogs), mostblogs)
    })
})

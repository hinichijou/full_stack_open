const { test, describe } = require('node:test')
const assert = require('node:assert')
const mostLikes = require('../utils/list_helper').mostLikes
const blogs = require('./data/test_data').blogs
const mostlikes = require('./data/test_data').mostLikesObj

describe('most likes', () => {
    test('of empty list is null', () => {
        assert.strictEqual(mostLikes([]), undefined)
    })

    test('when list has only one blog equals the likes of that', () => {
        assert.deepStrictEqual(mostLikes([blogs[1]]), {
            author: blogs[1].author,
            likes: blogs[1].likes,
        })
    })

    test('of a bigger list is returned correctly', () => {
        assert.deepStrictEqual(mostLikes(blogs), mostlikes)
    })
})

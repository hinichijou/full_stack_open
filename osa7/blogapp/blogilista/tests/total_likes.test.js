const { test, describe } = require('node:test')
const assert = require('node:assert')
const totalLikes = require('../utils/list_helper').totalLikes
const blogs = require('./data/test_data').blogs

describe('total likes', () => {
    test('of empty list is zero', () => {
        assert.strictEqual(totalLikes([]), 0)
    })

    test('when list has only one blog equals the likes of that', () => {
        assert.strictEqual(totalLikes([blogs[1]]), blogs[1].likes)
    })

    test('of a bigger list is calulated right', () => {
        assert.strictEqual(totalLikes(blogs), 36)
    })
})

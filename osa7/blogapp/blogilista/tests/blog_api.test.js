const config = require('../utils/config')
const { test, after, before, beforeEach, describe } = require('node:test')
const assert = require('node:assert')
const bcrypt = require('bcrypt')
const mongoose = require('mongoose')
const supertest = require('supertest')
const app = require('../app')
const api = supertest(app)

const helper = require('./test_helper')
const test_data = require('./data/test_data')
const Blog = require('../models/blog')
const User = require('../models/user')

const getContent = async (path) => {
    return await api
        .get(path)
        .expect(200)
        .expect('Content-Type', /application\/json/)
}

const getUserData = async (user) => {
    const userResponse = await api
        .post('/api/users')
        .send(user)
        .expect(201)
        .expect('Content-Type', /application\/json/)

    const loginResponse = await api
        .post('/api/login')
        .send(user)
        .expect(200)
        .expect('Content-Type', /application\/json/)

    return { id: userResponse.body.id, token: loginResponse.body.token }
}
describe('All', () => {
    describe('Blogs', () => {
        let testUserToken = ''
        let testUserId = ''

        before(async () => {
            await User.deleteMany({})
            const { token, id } = await getUserData(test_data.baseUser)
            testUserToken = token
            testUserId = id
        })
        beforeEach(async () => {
            await Blog.deleteMany({})
            const userBlogs = []
            for (const blog of test_data.blogs) {
                blog.user = testUserId
                userBlogs.push(blog._id)
            }
            await Blog.insertMany(test_data.blogs)
            await User.findOneAndUpdate(
                { _id: testUserId },
                { blogs: userBlogs },
            )
        })

        const getBlogs = async () => {
            return await getContent(config.BLOGS_PATH)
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
                    assert.deepStrictEqual(
                        Object.keys(blog),
                        test_data.blogProperties,
                    )
            })
        })

        const assertAdded = async (blog) => {
            await api
                .post(config.BLOGS_PATH)
                .set('Authorization', 'Bearer ' + testUserToken)
                .send(blog)
                .expect(201)
                .expect('Content-Type', /application\/json/)

            const response = await getBlogs()

            assert.strictEqual(response.body.length, test_data.blogs.length + 1)

            const addedBlog = response.body.find((b) => b.title === blog.title)
            assert.ok(addedBlog)

            return addedBlog
        }

        const assertNotAdded = async (blog, testToken, status) => {
            await api
                .post(config.BLOGS_PATH)
                .set('Authorization', 'Bearer ' + testToken)
                .send(blog)
                .expect(status)

            const response = await getBlogs()

            assert.strictEqual(response.body.length, test_data.blogs.length)
        }

        describe('addition of a new blog', () => {
            test('a valid blog can be added', async () => {
                const addedBlog = await assertAdded(test_data.validBlogToAdd)
                for (const property of test_data.blogProperties) {
                    //id added by mongo so equality with client data can't be validated
                    if (property !== 'id' && property !== 'user')
                        assert.strictEqual(
                            addedBlog[property],
                            test_data.validBlogToAdd[property],
                        )
                }
            })

            //4.11, defined likes 0 as a schema default, based on the documentation that should be a valid solution
            test('a blog with no likes can be added', async () => {
                const addedBlog = await assertAdded(test_data.blogNoLikes)
                assert.strictEqual(addedBlog.likes, 0)
            })

            //4.12 didn't specify author but treating it as required (at least for now)
            test('a blog with no token, title, url or author should not be added', async () => {
                await assertNotAdded(test_data.validBlogToAdd, '', 401)
                await assertNotAdded(test_data.blogNoTitle, testUserToken, 400)
                await assertNotAdded(test_data.blogNoUrl, testUserToken, 400)
                await assertNotAdded(test_data.blogNoAuthor, testUserToken, 400)
            })
        })

        describe('deletion of a blog', () => {
            const assertDeleted = async (id, testToken, status) => {
                await api
                    .delete(`${config.BLOGS_PATH}/${id}`)
                    .set('Authorization', 'Bearer ' + testToken)
                    .expect(status)

                return await helper.blogsInDb()
            }

            test('succeeds with status code 204 if id is valid', async () => {
                const blogsAtStart = await helper.blogsInDb()
                const blogToDelete = blogsAtStart[0]

                const blogsAtEnd = await assertDeleted(
                    blogToDelete.id,
                    testUserToken,
                    204,
                )

                assert.strictEqual(
                    blogsAtEnd.length,
                    test_data.blogs.length - 1,
                )

                const addedBlog = blogsAtEnd.find(
                    (b) => b.title === blogToDelete.title,
                )
                assert.ifError(addedBlog)
            })

            test('returns status code 204 also if id is not valid', async () => {
                const blogsAtEnd = await assertDeleted(
                    '1111a1aa1a111111111111a1',
                    testUserToken,
                    204,
                )
                assert.strictEqual(blogsAtEnd.length, test_data.blogs.length)
            })

            test('deletion with no token should fail with 401', async () => {
                const blogsAtStart = await helper.blogsInDb()
                const blogToDelete = blogsAtStart[0]

                const blogsAtEnd = await assertDeleted(blogToDelete.id, '', 401)
                assert.strictEqual(blogsAtEnd.length, test_data.blogs.length)
            })
        })

        describe('modify a blog', () => {
            const assertModified = async (property, modifiedValue) => {
                const blogsAtStart = await helper.blogsInDb()

                const blogToModify = structuredClone(blogsAtStart[0])
                blogToModify[property] = modifiedValue

                const resultBlog = await api
                    .put(`${config.BLOGS_PATH}/${blogToModify.id}`)
                    .send(blogToModify)
                    .expect(200)
                    .expect('Content-Type', /application\/json/)

                assert.deepStrictEqual(
                    resultBlog.body[property],
                    blogToModify[property],
                )
            }

            test('modify title', async () =>
                await assertModified('title', 'THISISAMODIFIEDTITLE'))
            test('modify url', async () =>
                await assertModified('url', 'THISISAMODIFIEDURL'))
            test('modify author', async () =>
                await assertModified('author', 'THISISAMODIFIEDAUTHOR'))
            test('modify likes', async () =>
                await assertModified('likes', 999999))

            const assertNotModified = async (
                property,
                modifiedValue,
                status,
            ) => {
                const blogsAtStart = await helper.blogsInDb()

                const blogToModify = structuredClone(blogsAtStart[0])
                blogToModify[property] = modifiedValue

                const resultBlog = await api
                    .put(`${config.BLOGS_PATH}/${blogToModify.id}`)
                    .send(blogToModify)
                    .expect(status)

                assert.notDeepStrictEqual(
                    resultBlog.body[property],
                    blogToModify[property],
                )
            }

            //Undefined values are not validated, the modification is ignored and backend returns 200. So basically the client could send only the modified value and it should work the same
            //Setting empty values is blocked bu the validation (at least for strings)
            test('remove title', async () =>
                await assertNotModified('title', '', 400))
            test('remove url', async () =>
                await assertNotModified('url', '', 400))
            test('remove author', async () =>
                await assertNotModified('author', '', 400))
            test('remove likes', async () =>
                await assertNotModified('likes', undefined, 200))
            test('set string to likes', async () =>
                await assertNotModified('likes', 'likes', 400))
        })
    })

    describe('Users', () => {
        const getUsers = async () => {
            return await getContent(config.USERS_PATH)
        }

        describe('fetch all users', () => {
            beforeEach(async () => {
                await User.deleteMany({})
                await User.insertMany(test_data.users)
            })

            test('users are returned as json there is expected amount of users and they have expected properties', async () => {
                const response = await getUsers()
                assert.strictEqual(response.body.length, test_data.users.length)
                for (const user of response.body)
                    assert.deepStrictEqual(
                        Object.keys(user),
                        test_data.userProperties,
                    )
            })
        })

        const assertUserCreation = async (user, status) => {
            const usersAtStart = await helper.usersInDb()

            const result = await api
                .post(config.USERS_PATH)
                .send(user)
                .expect(status)
                .expect('Content-Type', /application\/json/)

            return {
                result: result,
                usersAtStart: usersAtStart,
                usersAtEnd: await helper.usersInDb(),
            }
        }

        const createStringOfLength = (length) => {
            const characters =
                'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
            let counter = 0
            let string = ''
            while (counter < length) {
                string += characters.charAt(
                    Math.floor(Math.random() * characters.length),
                )
                counter += 1
            }
            return string
        }

        describe('when there is initially one user at db', () => {
            beforeEach(async () => {
                await User.deleteMany({})

                const passwordHash = await bcrypt.hash(
                    test_data.baseUser.password,
                    10,
                )
                const user = new User({
                    username: test_data.baseUser.username,
                    name: test_data.baseUser.name,
                    passwordHash,
                })

                await user.save()
            })

            test('creation succeeds with a fresh username', async () => {
                const { usersAtStart, usersAtEnd } = await assertUserCreation(
                    test_data.newUser,
                    201,
                )
                assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1)

                const usernames = usersAtEnd.map((u) => u.username)
                assert(usernames.includes(test_data.newUser.username))
            })

            test('creation fails with proper statuscode and message if username already taken', async () => {
                const newUser = structuredClone(test_data.baseUser)
                newUser.name = 'Superuser'

                const { result, usersAtStart, usersAtEnd } =
                    await assertUserCreation(newUser, 400)
                assert(
                    result.body.error.includes(
                        'expected `username` to be unique',
                    ),
                )

                assert.strictEqual(usersAtEnd.length, usersAtStart.length)
            })
        })

        describe('user data input validation', () => {
            beforeEach(async () => {
                await User.deleteMany({})
            })

            const assertValidationFail = async (
                property,
                failingValue,
                message,
            ) => {
                const newUser = structuredClone(test_data.baseUser)
                newUser[property] = failingValue

                const { result, usersAtStart, usersAtEnd } =
                    await assertUserCreation(newUser, 400)
                assert(result.body.error.includes(message))

                assert.strictEqual(usersAtEnd.length, usersAtStart.length)
            }

            test('creation fails with proper statuscode and message if no username is given', async () => {
                await assertValidationFail(
                    'username',
                    '',
                    'User validation failed: username: Path `username` is required.',
                )
            })

            test('creation fails with proper statuscode and message if username is too short', async () => {
                const username = createStringOfLength(
                    config.USERNAME_MINLENGTH - 1,
                )
                await assertValidationFail(
                    'username',
                    username,
                    `Path \`username\` (\`${username}\`) is shorter than the minimum allowed length (${config.USERNAME_MINLENGTH})`,
                )
            })

            test('creation fails with proper statuscode and message if no password is given', async () => {
                await assertValidationFail(
                    'password',
                    '',
                    `Invalid password. Needs to be at least ${config.PASSWORD_MINLENGTH} characters long`,
                )
            })

            test('creation fails with proper statuscode and message if password is too short', async () => {
                await assertValidationFail(
                    'password',
                    createStringOfLength(config.PASSWORD_MINLENGTH - 1),
                    `Invalid password. Needs to be at least ${config.PASSWORD_MINLENGTH} characters long`,
                )
            })

            test('creation succeeds with a min length password', async () => {
                const newUser = structuredClone(test_data.baseUser)
                newUser.password = createStringOfLength(
                    config.PASSWORD_MINLENGTH,
                )
                const { usersAtStart, usersAtEnd } = await assertUserCreation(
                    newUser,
                    201,
                )
                assert.strictEqual(usersAtEnd.length, usersAtStart.length + 1)

                const usernames = usersAtEnd.map((u) => u.username)
                assert(usernames.includes(newUser.username))
            })
        })
    })
})

after(async () => {
    await mongoose.connection.close()
})

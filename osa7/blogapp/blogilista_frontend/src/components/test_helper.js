const testUser = {
    id: '5a422ba71b54a676234d17fb',
    username: 'ReactPatterns',
    name: 'Michael Chan',
    passwordhash:
        '$3c$10$vWCymDPiUFocPEnKFSyBD.GrMZurMPpSJjvl6QPl9a.3UZiQK/BoW',
    blogs: [],
}

const blogs = [
    {
        id: '5a422a851b54a676234d17f7',
        title: 'React patterns',
        author: 'Michael Chan',
        url: 'https://reactpatterns.com/',
        likes: 7,
        user: {
            id: '5a422ba71b54a676234d17fb',
            username: 'ReactPatterns',
            name: 'Michael Chan',
        },
    },
    {
        id: '5a422aa71b54a676234d17f8',
        title: 'Go To Statement Considered Harmful',
        author: 'Edsger W. Dijkstra',
        url: 'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html',
        likes: 5,
        user: {
            id: '5a422ba71b54a676234d17fb',
            username: 'ReactPatterns',
            name: 'Michael Chan',
        },
    },
    {
        id: '5a422b3a1b54a676234d17f9',
        title: 'Canonical string reduction',
        author: 'Edsger W. Dijkstra',
        url: 'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
        likes: 12,
        user: {
            id: '5a422ba71b54a676234d17fb',
            username: 'ReactPatterns',
            name: 'Michael Chan',
        },
    },
    {
        id: '5a422b891b54a676234d17fa',
        title: 'First class tests',
        author: 'Robert C. Martin',
        url: 'http://blog.cleancoder.com/uncle-bob/2017/05/05/TestDefinitions.html',
        likes: 10,
        user: {
            id: '5a422ba71b54a676234d17fb',
            username: 'ReactPatterns',
            name: 'Michael Chan',
        },
    },
    {
        id: '5a422ba71b54a676234d17fb',
        title: 'TDD harms architecture',
        author: 'Robert C. Martin',
        url: 'http://blog.cleancoder.com/uncle-bob/2017/03/03/TDD-Harms-Architecture.html',
        likes: 0,
        user: {
            id: '5a422ba71b54a676234d17fb',
            username: 'ReactPatterns',
            name: 'Michael Chan',
        },
    },
    {
        id: '5a422bc61b54a676234d17fc',
        title: 'Type wars',
        author: 'Robert C. Martin',
        url: 'http://blog.cleancoder.com/uncle-bob/2016/05/01/TypeWars.html',
        likes: 2,
        user: {
            id: '5a422ba71b54a676234d17fb',
            username: 'ReactPatterns',
            name: 'Michael Chan',
        },
    },
]

const blog = {
    id: '5a422bc61b54a676234d17fd',
    title: 'Component testing is done with react-testing-library',
    author: 'hinichijou',
    url: 'thisisurl',
    likes: 3,
    user: {
        id: '5a422ba71b54a676234d17fb',
        username: 'ReactPatterns',
        name: 'Michael Chan',
    },
}

const testMessageContext = {
    showSuccessMessage: (message) => {},
    showErrorMessage: (message) => {},
}
const testUserContext = { user: testUser }
const testBlogContext = {
    modifyBlog: () => {
        return blog
    },
    deleteBlog: () => {},
    blogs: blogs,
}

module.exports = {
    testMessageContext,
    testUserContext,
    testBlogContext,
    blogs,
    blog,
}

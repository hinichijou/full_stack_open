const dummy = (blogs) => {
    return 1
}

const totalLikes = (blogs) => {
    const reducer = (sum, blog) => {
        return sum + blog.likes
    }
    return blogs.length === 0 ? 0 : blogs.reduce(reducer, 0)
}

const favouriteBlog = (blogs) => {
    const reducer = (fav, blog) => {
        return !fav || blog.likes > fav.likes ? blog : fav
    }
    return blogs.length === 0 ? undefined : blogs.reduce(reducer, undefined)
}

const returnMostBlogger = (
    blogs,
    authorNotFound,
    authorFound,
    compareProperty,
) => {
    const reducer = ({ maxBlogger, amounts }, blog) => {
        const author = amounts.find((a) => a.author === blog.author)
        !author ? authorNotFound(amounts, blog) : authorFound(author, blog)

        if (!maxBlogger)
            return { maxBlogger: amounts[amounts.length - 1], amounts: amounts }

        if (author && maxBlogger[compareProperty] < author[compareProperty])
            return { maxBlogger: author, amounts: amounts }

        return { maxBlogger: maxBlogger, amounts: amounts }
    }
    return blogs.length === 0
        ? undefined
        : blogs.reduce(reducer, { maxBlogger: undefined, amounts: [] })
              .maxBlogger
}

const mostBlogs = (blogs) => {
    return returnMostBlogger(
        blogs,
        (amounts, blog) => amounts.push({ author: blog.author, blogs: 1 }),
        (author, blog) => (author.blogs = author.blogs + 1),
        'blogs',
    )
}

const mostLikes = (blogs) => {
    return returnMostBlogger(
        blogs,
        (amounts, blog) =>
            amounts.push({ author: blog.author, likes: blog.likes }),
        (author, blog) => (author.likes = author.likes + blog.likes),
        'likes',
    )
}

module.exports = {
    dummy,
    totalLikes,
    favouriteBlog,
    mostBlogs,
    mostLikes,
}

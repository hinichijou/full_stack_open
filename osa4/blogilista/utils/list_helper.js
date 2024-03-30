const dummy = (blogs) => {
  return 1
}

const totalLikes = (blogs) => {
  const reducer = (sum, blog) => {
    return sum + blog.likes
  }
  return blogs.length === 0
    ? 0
    : blogs.reduce(reducer, 0)
}

const favouriteBlog = (blogs) => {
  const reducer = (fav, blog) => {
    return !fav || blog.likes > fav.likes ? blog : fav
  }
  //Not sure what would be a good return value for the empty case, returning null
  return blogs.length === 0
    ? undefined
    : blogs.reduce(reducer, undefined)
}

module.exports = {
  dummy,
  totalLikes,
  favouriteBlog
}
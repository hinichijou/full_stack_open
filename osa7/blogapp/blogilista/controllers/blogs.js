const blogsRouter = require('express').Router()
const Blog = require('../models/blog')
const logger = require('../utils/logger')
const { blogExtractor } = require('../utils/middleware')

blogsRouter.get('/', async (request, response) => {
  response.json(
    await Blog.find({}).populate('user', { username: 1, name: 1, id: 1 }),
  )
})

blogsRouter.post('/', async (request, response) => {
  if (!request.user)
    return response.status(401).json({ error: request.userstatusmessage })

  const body = request.body
  const user = request.user

  const blog = new Blog({
    title: body.title,
    author: body.author,
    url: body.url,
    likes: body.likes,
    user: user._id,
  })

  const savedBlog = await blog.save()
  user.blogs = user.blogs.concat(savedBlog._id)
  await user.save()
  //We know that the user is the poster for this blog so no need to populate with mongoose and requery
  savedBlog._doc.user = {
    username: user.username,
    name: user.name,
    id: user.id,
  }
  response.status(201).json(savedBlog)
})

//Middleware can also be registered for a single route or a path
blogsRouter.delete('/:id', blogExtractor, async (request, response) => {
  if (!request.user)
    return response
      .status(request.userstatus)
      .json({ error: request.userstatusmessage })

  if (!request.blog)
    return response
      .status(request.blogstatus)
      .json({ error: request.blogstatusmessage })

  const user = request.user
  const blog = request.blog

  if (blog.user.toString() !== user._id.toString()) {
    return response
      .status(401)
      .json({ error: 'user is not authorized to remove this blog' })
  }

  await Blog.findByIdAndDelete(request.params.id)
  const index = user.blogs.indexOf(blog._id)
  if (index > -1) {
    user.blogs.splice(index, 1)
    await user.save()
  } else {
    logger.info("Couldn't find blog from user blogs, possible issue")
  }
  response.status(204).end()
})

blogsRouter.put('/:id', async (request, response) => {
  if (!request.user)
    return response
      .status(request.userstatus)
      .json({ error: request.userstatusmessage })

  const body = request.body
  const blog = {
    title: body.title,
    author: body.author,
    url: body.url,
    likes: body.likes,
  }

  //console.log(blog)
  const updatedblog = await Blog.findByIdAndUpdate(request.params.id, blog, {
    new: true,
    runValidators: true,
  }).populate('user', { username: 1, name: 1, id: 1 })
  response.json(updatedblog)
})

blogsRouter.post('/:id/comments', blogExtractor, async (request, response) => {
  if (!request.user)
    return response
      .status(request.userstatus)
      .json({ error: request.userstatusmessage })

  if (!request.blog)
    return response
      .status(request.blogstatus)
      .json({ error: request.blogstatusmessage })

  const blog = request.blog
  const comment = request.body.comment

  blog.comments.push(comment)
  await blog.save()

  response.status(204).end()
})

module.exports = blogsRouter

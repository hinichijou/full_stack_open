const jwt = require('jsonwebtoken')
const logger = require('./logger')
const User = require('../models/user')
const Blog = require('../models/blog')

const unknownEndpoint = (request, response) => {
    response.status(404).send({ error: 'unknown endpoint' })
}

const errorHandler = (error, request, response, next) => {
    logger.error(error.message)

    if (error.name === 'CastError') {
        return response.status(400).send({ error: error.message })
    } else if (error.name === 'ValidationError') {
        return response.status(400).json({ error: error.message })
    } else if (
        error.name === 'MongoServerError' &&
        error.message.includes('E11000 duplicate key error')
    ) {
        return response
            .status(400)
            .json({ error: 'expected `username` to be unique' })
    } else if (error.name === 'JsonWebTokenError') {
        return response.status(400).json({ error: 'token missing or invalid' })
    } else if (error.name === 'TokenExpiredError') {
        return response.status(401).json({
            error: 'token expired',
        })
    }

    next(error)
}

const tokenExtractor = (request, response, next) => {
    const authorization = request.get('authorization')
    if (authorization && authorization.startsWith('Bearer ')) {
        const token = authorization.replace('Bearer ', '')
        request.token = token
    }
    next()
}

const extractor = async (
    request,
    prop,
    propstatus,
    propstatusmessage,
    errorstatus,
    findfunction,
) => {
    if (request.token) {
        const decodedToken = jwt.verify(request.token, process.env.SECRET)
        if (decodedToken.id) {
            request[prop] = await findfunction(decodedToken.id)
            if (request[prop]) {
                request[propstatus] = 200
                request[propstatusmessage] = 'ok'
            } else {
                request[propstatus] = errorstatus
                request[propstatusmessage] = `${prop} not found`
            }
        } else {
            request[propstatus] = 401
            request[propstatusmessage] = 'invalid token'
        }
    } else {
        request[propstatus] = 401
        request[propstatusmessage] = 'request.token not found'
    }
}

const userExtractor = async (request, response, next) => {
    await extractor(
        request,
        'user',
        'userstatus',
        'userstatusmessage',
        404,
        async (id) => await User.findById(id),
    )
    next()
}

const blogExtractor = async (request, response, next) => {
    await extractor(
        request,
        'blog',
        'blogstatus',
        'blogstatusmessage',
        204,
        async () => await Blog.findById(request.params.id),
    )
    next()
}

module.exports = {
    unknownEndpoint,
    errorHandler,
    tokenExtractor,
    userExtractor,
    blogExtractor,
}

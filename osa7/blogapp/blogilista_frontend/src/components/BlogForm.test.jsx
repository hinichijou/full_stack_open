import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MessageContext } from '../App'
import BlogForm from './BlogForm'
import helper from './test_helper'

const renderWithProviders = (
    messageContext = helper.testMessageContext,
    createBlog = () => {},
) => {
    render(
        <MessageContext.Provider value={messageContext}>
            <BlogForm createBlog={createBlog} />
        </MessageContext.Provider>,
    )
}

test('create form contains correct properties', async () => {
    const mockHandler = vi.fn()

    const createBlog = (blog) => {
        mockHandler(blog)
        return blog
    }

    renderWithProviders(helper.testMessageContext, createBlog)

    const titleInput = screen.getByRole('textbox', { name: 'Title' })
    const authorInput = screen.getByRole('textbox', { name: 'Author' })
    const urlInput = screen.getByRole('textbox', { name: 'url' })
    const user = userEvent.setup()
    await user.type(titleInput, helper.blog.title)
    await user.type(authorInput, helper.blog.author)
    await user.type(urlInput, helper.blog.url)
    const createButton = screen.getByText('create')
    await user.click(createButton)

    expect(mockHandler.mock.calls[0][0]).toHaveProperty('title')
    expect(mockHandler.mock.calls[0][0]).toHaveProperty('author')
    expect(mockHandler.mock.calls[0][0]).toHaveProperty('url')
    expect(mockHandler.mock.calls[0][0].title).toBe(helper.blog.title)
    expect(mockHandler.mock.calls[0][0].author).toBe(helper.blog.author)
    expect(mockHandler.mock.calls[0][0].url).toBe(helper.blog.url)

    expect(mockHandler.mock.calls).toHaveLength(1)
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MessageContext, BlogContext, UserContext } from '../App'
import helper from './test_helper'
import Blog from './Blog'

const renderWithProviders = (
    messageContext = helper.testMessageContext,
    userContext = helper.testUserContext,
    blogContext = helper.testBlogContext,
) => {
    render(
        <MessageContext.Provider value={messageContext}>
            <UserContext.Provider value={userContext}>
                <BlogContext.Provider value={blogContext}>
                    <Blog blog={helper.blog} />
                </BlogContext.Provider>
            </UserContext.Provider>
        </MessageContext.Provider>,
    )
}

test('renders content', () => {
    renderWithProviders()

    const elementTitle = screen.getByText(
        'Component testing is done with react-testing-library',
        { exact: false },
    )
    const elementAuthor = screen.getByText('hinichijou', { exact: false })
    const elementUrl = screen.queryByText('thisisurl', { exact: false })
    const elementLikes = screen.queryByText('3', { exact: false })

    expect(elementTitle).toBeDefined()
    expect(elementAuthor).toBeDefined()
    expect(elementUrl).toBeNull()
    expect(elementLikes).toBeNull()
})

test('clicking the view button shows also url, likes and user', async () => {
    renderWithProviders()

    const user = userEvent.setup()
    const button = screen.getByText('view')
    await user.click(button)

    const elementTitle = screen.getByText(
        'Component testing is done with react-testing-library',
        { exact: false },
    )
    const elementAuthor = screen.getByText('hinichijou', { exact: false })
    const elementUrl = screen.getByText('thisisurl')
    const elementLikes = screen.getByText('likes 3')
    const elementUser = screen.getByText('Michael Chan')

    expect(elementTitle).toBeDefined()
    expect(elementAuthor).toBeDefined()
    expect(elementUrl).toBeDefined()
    expect(elementLikes).toBeDefined()
    expect(elementUser).toBeDefined()
})

test('clicking like button twice registers two callbacks', async () => {
    const mockHandler = vi.fn()

    const blogContext = {
        ...helper.testBlogContext,
        modifyBlog: () => {
            mockHandler()
            return helper.blog
        },
    }

    renderWithProviders(
        helper.testMessageContext,
        helper.testUserContext,
        blogContext,
    )

    const user = userEvent.setup()
    const viewButton = screen.getByText('view')
    await user.click(viewButton)

    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
})

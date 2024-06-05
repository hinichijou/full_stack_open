import { Link } from 'react-router-dom'

const NavigationMenu = () => {
  const padding = {
    paddingRight: 5,
  }
  return (
    <>
      <Link style={padding} to="/">
        blogs
      </Link>
      <Link style={padding} to="/users">
        users
      </Link>
    </>
  )
}

NavigationMenu.displayName = 'NavigationMenu'

export default NavigationMenu

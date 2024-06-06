import { Link } from 'react-router-dom'
import { Button } from '@mui/material'

const NavigationMenu = () => {
  return (
    <>
      <Button color="inherit" component={Link} to="/">
        blogs
      </Button>
      <Button color="inherit" component={Link} to="/users">
        users
      </Button>
    </>
  )
}

NavigationMenu.displayName = 'NavigationMenu'

export default NavigationMenu

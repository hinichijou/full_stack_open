import { AppBar, Toolbar } from '@mui/material'

import LoggedinSection from '../components/LoggedinSection'
import NavigationMenu from '../components/NavigationMenu'

const TopBar = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <NavigationMenu />
        <span style={{ flex: 1 }}></span>
        <LoggedinSection />
      </Toolbar>
    </AppBar>
  )
}

TopBar.displayName = 'TopBar'

export default TopBar

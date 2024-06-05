import LoggedinSection from '../components/LoggedinSection'
import NavigationMenu from '../components/NavigationMenu'

const TopBar = () => {
  const topBarStyle = {
    background: '#e0dfdc',
    paddingTop: 5,
    paddingLeft: 5,
    paddingBottom: 5,
  }
  return (
    <div style={topBarStyle}>
      <NavigationMenu />
      <LoggedinSection />
    </div>
  )
}

TopBar.displayName = 'TopBar'

export default TopBar

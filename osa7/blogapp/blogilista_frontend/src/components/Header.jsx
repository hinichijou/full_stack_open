import PropTypes from 'prop-types'
import { Typography } from '@mui/material'

const Header = ({ text, level }) => {
  return (
    <Typography variant={level} style={{ marginTop: 10, marginBottom: 10 }}>
      {text}
    </Typography>
  )
}

Header.propTypes = {
  text: PropTypes.string.isRequired,
  level: PropTypes.string.isRequired,
}

export default Header

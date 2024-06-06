import PropTypes from 'prop-types'
import { TextField } from '@mui/material'

// 5.16: aria-label works but not sure if it is a good solution. At least this is a clear way of naming the component, all other ways for
// getting the component reference for tests seemed either unrecommended or requiring too much assumptions
const Input = ({ header, type, value, name, handleChange }) => (
  <div style={{ marginTop: 10, marginBottom: 5 }}>
    <TextField
      label={header}
      aria-label={name}
      type={type}
      value={value}
      name={name}
      onChange={handleChange}
    />
  </div>
)

Input.propTypes = {
  header: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  handleChange: PropTypes.func.isRequired,
}

export default Input

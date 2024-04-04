import Span from './Span'
import PropTypes from 'prop-types'

const Input = ({ header, type, value, name, handleChange }) =>
  <div>
    <Span text={header} minWidth={50} />
    <input
      type={type}
      value={value}
      name={name}
      onChange={handleChange}
    />
  </div>

Input.propTypes = {
  header: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  value: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  handleChange: PropTypes.func.isRequired
}


export default Input
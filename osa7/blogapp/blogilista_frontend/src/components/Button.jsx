import PropTypes from 'prop-types'

const Button = ({ type, text, onClick }) => (
    <button type={type} onClick={onClick}>
        {text}
    </button>
)

Button.propTypes = {
    type: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
}

export default Button

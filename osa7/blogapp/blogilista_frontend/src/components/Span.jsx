import PropTypes from 'prop-types'

const Span = ({ text, minWidth }) => (
    <span style={{ display: 'inline-block', minWidth: minWidth }}>{text}</span>
)

Span.propTypes = {
    text: PropTypes.string.isRequired,
    minWidth: PropTypes.number.isRequired,
}

export default Span

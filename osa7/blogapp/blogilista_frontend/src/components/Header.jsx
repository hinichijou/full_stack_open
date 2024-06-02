import PropTypes from 'prop-types'

const Header = ({ text, level }) => {
    const Level = level
    return <Level>{text}</Level>
}

Header.propTypes = {
    text: PropTypes.string.isRequired,
    level: PropTypes.string.isRequired,
}

export default Header

import Button from './Button'
import PropTypes from 'prop-types'

const TextWithButton = ({ tag, text, buttonType, buttonText, handleClick }) => {
    const Tag = tag
    return (
        <>
            <Tag style={{ display: 'inline-block', paddingRight: '1%' }}>
                {text}
            </Tag>
            <Button type={buttonType} onClick={handleClick} text={buttonText} />
        </>
    )
}

TextWithButton.propTypes = {
    tag: PropTypes.string.isRequired,
    text: PropTypes.string.isRequired,
    buttonType: PropTypes.string.isRequired,
    buttonText: PropTypes.string.isRequired,
    handleClick: PropTypes.func.isRequired,
}

export default TextWithButton

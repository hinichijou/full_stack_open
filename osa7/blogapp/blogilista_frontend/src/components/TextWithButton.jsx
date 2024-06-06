import { Button } from '@mui/material'
import PropTypes from 'prop-types'

const TextWithButton = ({ tag, text, buttonType, buttonText, handleClick }) => {
  const Tag = tag
  return (
    <>
      <Tag style={{ display: 'inline-block', paddingRight: '1%' }}>{text}</Tag>
      <Button
        variant="contained"
        color="primary"
        type={buttonType}
        onClick={handleClick}
        style={{ marginTop: 5, marginBottom: 5 }}
      >
        {buttonText}
      </Button>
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

const TextWithButton = ({ tag, text, buttonType, buttonText, handleClick }) => {
  const Tag = tag
  return <>
    <Tag style={{ display: "inline-block", minWidth: 200 }}>{text}</Tag>
    <button type={buttonType} onClick={handleClick} >
      {buttonText}
    </button>
  </>
}

export default TextWithButton
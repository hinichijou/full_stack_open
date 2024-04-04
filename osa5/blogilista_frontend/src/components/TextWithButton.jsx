import Button from './Button'
const TextWithButton = ({ tag, text, buttonType, buttonText, handleClick }) => {
  const Tag = tag
  return <>
    <Tag style={{ display: "inline-block", paddingRight: "1%" }}>{text}</Tag>
    <Button type={buttonType} onClick={handleClick} text={buttonText} />
  </>
}

export default TextWithButton
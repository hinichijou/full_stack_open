import Span from './Span'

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

export default Input
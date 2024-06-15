export interface HeaderProps {
  text: string;
  level: keyof HTMLElementTagNameMap;
}

const Header = ({text, level}: HeaderProps) => {
  const Level = level
  return (
    <Level>{text}</Level>
  )
}

export default Header
type HeaderProps = {
  title: string;
  subtitle?: string;
  backgroundColor?: string;
  textColor?: string;
};

function Header({
  title,
  subtitle,
  backgroundColor = "#282c34",
  textColor = "#ffffff",
}: HeaderProps) {
  return (
    <header
      style={{
        backgroundColor,
        color: textColor,
        padding: "20px",
      }}
    >
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
}

export default Header;
import { useTheme } from "../context/ThemeContext";

function ThemeSwitcher() {
  const { setThemeName } = useTheme();

  const handleClick = (theme) => {
    setThemeName(theme);
  };

  return (
    <div className="themes">
      <button
        className="theme-button their-theme"
        onClick={() => handleClick("theirs")}
      >
        Theirs
      </button>
      <button
        className="theme-button his-theme"
        onClick={() => handleClick("his")}
      >
        His
      </button>
      <button
        className="theme-button her-theme"
        onClick={() => handleClick("hers")}
      >
        Hers
      </button>
    </div>
  );
}

export default ThemeSwitcher;

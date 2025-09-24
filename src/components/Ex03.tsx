import { useDispatch } from "react-redux";
import { toggleTheme } from "../redux/slices/themeSlice";
import { useAppSelector } from "../hooks/useRedux";

export default function ThemeToggle() {
  const { mode } = useAppSelector((store) => store.theme);
  const dispatch = useDispatch();

  const handleToggleTheme = () => {
    dispatch(toggleTheme());
  };

  return (
    <div style={{
      width: "300px",
      height: "200px",
      margin: "20px auto",
      padding: "20px",
      backgroundColor: mode === "light" ? "#ffffff" : "#2c2c2c",
      color: mode === "light" ? "#000000" : "#ffffff",
      border: "2px solid " + (mode === "light" ? "#ddd" : "#555"),
      borderRadius: "8px",
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <button 
        onClick={handleToggleTheme}
        style={{
          padding: "10px 20px",
          backgroundColor: mode === "light" ? "#f0f0f0" : "#444",
          color: mode === "light" ? "#000" : "#fff",
          border: "1px solid " + (mode === "light" ? "#ccc" : "#666"),
          borderRadius: "4px",
          cursor: "pointer",
          marginTop: "10px"
        }}
      >
        {mode === "light" ? "Light" : "Dark"}
      </button>
    </div>
  );
}
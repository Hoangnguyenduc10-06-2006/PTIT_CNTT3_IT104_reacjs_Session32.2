import { useSelector, useDispatch } from "react-redux";

const ThemeToggle = () => {
  const theme = useSelector((state: any) => state.theme);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch({ type: "TOGGLE_THEME" });
  };

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: theme === "light" ? "#fff" : "#000000ff",
        color: theme === "light" ? "#000" : "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <h2>Chế độ hiện tại: {theme === "light" ? "Sáng" : "Tối"}</h2>
      <label>
        <input
          type="checkbox"
          checked={theme === "dark"}
          onChange={handleToggle}
        />
        Bật chế độ tối
      </label>
    </div>
  );
};

export default ThemeToggle;

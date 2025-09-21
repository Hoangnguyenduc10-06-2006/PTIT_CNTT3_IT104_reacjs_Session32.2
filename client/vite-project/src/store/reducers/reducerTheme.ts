const savedTheme = localStorage.getItem("theme") || "light";

type Action = { type: string; payload?: any };

function themeReducer(state = savedTheme, action: Action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      const newTheme = state === "light" ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
      return newTheme;
    default:
      return state;
  }
}

export default themeReducer;

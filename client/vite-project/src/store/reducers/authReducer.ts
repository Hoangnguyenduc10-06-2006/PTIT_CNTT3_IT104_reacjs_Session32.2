type AuthState = {
  isLoggedIn: boolean;
  email: string | null;
};

const initState: AuthState = {
  isLoggedIn: false,
  email: null,
};

type Action = { type: string; payload?: any };

function authReducer(state = initState, action: Action) {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return { isLoggedIn: true, email: action.payload.email };
    case "LOGOUT":
      return { isLoggedIn: false, email: null };
    default:
      return state;
  }
}

export default authReducer;

type Account = {
  email: string;
  password: string;
};

const initState: Account | null = null;

type Action = { type: string; payload?: any };

function accountReducer(state = initState, action: Action) {
  switch (action.type) {
    case "REGISTER":
      return action.payload;
    default:
      return state;
  }
}

export default accountReducer;

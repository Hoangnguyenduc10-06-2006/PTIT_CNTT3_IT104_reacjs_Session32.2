const initState = 0;

type Action = {
  type: string;
};

function countReducer(state = initState, action: Action) {
  switch (action.type) {
    case "INCREASE":
      return state + 1;
    case "DECREASE":
      return state - 1;
    default:
      return state;
  }
}

export default countReducer;

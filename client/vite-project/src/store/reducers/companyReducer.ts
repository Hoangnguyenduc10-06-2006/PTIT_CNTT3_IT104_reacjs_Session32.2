const initState = "Rikkei Academy";

type Action = { type: string; payload?: any };

function companyReducer(state = initState, action: Action) {
  switch (action.type) {
    case "CHANGE_COMPANY":
      return "RikkeiSoft";
    default:
      return state;
  }
}

export default companyReducer;

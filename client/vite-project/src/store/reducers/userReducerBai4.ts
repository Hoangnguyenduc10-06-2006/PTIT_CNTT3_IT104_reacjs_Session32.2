export type User = {
  id: number;
  userName: string;
  gender: string;
  dateBirth: string;
  address: string;
};

const initState: User[] = [
  { id: 1, userName: "Nguyễn Văn A", gender: "Nam", dateBirth: "20/11/2023", address: "Thanh Xuân, Hà Nội" },
  { id: 2, userName: "Nguyễn Thị B", gender: "Nữ", dateBirth: "22/11/2023", address: "Cầu Giấy, Hà Nội" },
];

type Action = { type: string; payload?: any };

function userReducer(state = initState, action: Action) {
  switch (action.type) {
    case "ADD_USER":
      return [...state, action.payload];
    case "DELETE_USER":
      return state.filter((user) => user.id !== action.payload.id);
    case "EDIT_USER":
      return state.map((user) =>
        user.id === action.payload.id ? { ...action.payload } : user
      );
    default:
      return state;
  }
}

export default userReducer;

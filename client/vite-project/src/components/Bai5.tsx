import { useSelector, useDispatch } from "react-redux";

const ChangeState = () => {
  const company = useSelector((state: any) => state.company);
  const dispatch = useDispatch();

  const handleChange = () => {
    dispatch({ type: "CHANGE_COMPANY" });
  };

  return (
    <div>
      <h2>Company: {company}</h2>
      <button onClick={handleChange}>Change state</button>
    </div>
  );
};

export default ChangeState;

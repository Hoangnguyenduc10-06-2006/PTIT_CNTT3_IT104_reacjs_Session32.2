import { useSelector, useDispatch } from "react-redux";

const ListUser = () => {
  const users = useSelector((state: any) => state.user);
  const dispatch = useDispatch();

  const handleDelete = (id: number) => {
    dispatch({ type: "DELETE_USER", payload: { id } });
  };

  return (
    <table border={1} style={{ marginTop: "20px" }}>
      <thead>
        <tr>
          <th>Id</th>
          <th>Tên</th>
          <th>Giới tính</th>
          <th>Ngày sinh</th>
          <th>Địa chỉ</th>
          <th>Chức năng</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u: any) => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.userName}</td>
            <td>{u.gender}</td>
            <td>{u.dateBirth}</td>
            <td>{u.address}</td>
            <td>
              <button onClick={() => alert("Sửa user!")}>Sửa</button>
              <button onClick={() => handleDelete(u.id)}>Xóa</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ListUser;

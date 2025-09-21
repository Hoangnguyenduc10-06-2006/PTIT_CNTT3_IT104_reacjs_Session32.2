import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";

const ListUser = () => {
  const users = useSelector((state: any) => state.user);
  const dispatch = useDispatch();
  const [editingUser, setEditingUser] = useState<any>(null);
  const [editForm, setEditForm] = useState<any>(null);

  const handleDelete = (id: number) => {
    dispatch({ type: "DELETE_USER", payload: { id } });
  };

  const handleEdit = (user: any) => {
    setEditingUser(user.id);
    setEditForm({ ...user });
  };

  const handleSave = () => {
    dispatch({ type: "EDIT_USER", payload: editForm });
    setEditingUser(null);
    setEditForm(null);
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
            <td>
              {editingUser === u.id ? (
                <input
                  value={editForm.userName}
                  onChange={(e) =>
                    setEditForm({ ...editForm, userName: e.target.value })
                  }
                />
              ) : (
                u.userName
              )}
            </td>
            <td>
              {editingUser === u.id ? (
                <input
                  value={editForm.gender}
                  onChange={(e) =>
                    setEditForm({ ...editForm, gender: e.target.value })
                  }
                />
              ) : (
                u.gender
              )}
            </td>
            <td>
              {editingUser === u.id ? (
                <input
                  value={editForm.dateBirth}
                  onChange={(e) =>
                    setEditForm({ ...editForm, dateBirth: e.target.value })
                  }
                />
              ) : (
                u.dateBirth
              )}
            </td>
            <td>
              {editingUser === u.id ? (
                <input
                  value={editForm.address}
                  onChange={(e) =>
                    setEditForm({ ...editForm, address: e.target.value })
                  }
                />
              ) : (
                u.address
              )}
            </td>
            <td>
              {editingUser === u.id ? (
                <>
                  <button onClick={handleSave}>Lưu</button>
                  <button onClick={() => setEditingUser(null)}>Hủy</button>
                </>
              ) : (
                <>
                  <button onClick={() => handleEdit(u)}>Sửa</button>
                  <button onClick={() => handleDelete(u.id)}>Xóa</button>
                </>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ListUser;

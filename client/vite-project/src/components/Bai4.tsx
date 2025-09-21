import { useDispatch } from "react-redux";
import { useState } from "react";

const Bai4 = () => {
  const [form, setForm] = useState({
    id: Date.now(),
    userName: "",
    gender: "",
    dateBirth: "",
    address: "",
  });

  const dispatch = useDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    dispatch({ type: "ADD_USER", payload: form });
    setForm({
      id: Date.now(),
      userName: "",
      gender: "",
      dateBirth: "",
      address: "",
    });
  };

  return (
    <div>
      <h3>Thêm user mới</h3>
      <input
        name="userName"
        placeholder="Tên"
        value={form.userName}
        onChange={handleChange}
      />
      <input
        name="gender"
        placeholder="Giới tính"
        value={form.gender}
        onChange={handleChange}
      />
      <input
        name="dateBirth"
        placeholder="Ngày sinh"
        value={form.dateBirth}
        onChange={handleChange}
      />
      <input
        name="address"
        placeholder="Địa chỉ"
        value={form.address}
        onChange={handleChange}
      />
      <button onClick={handleSubmit}>Thêm</button>
    </div>
  );
};

export default Bai4;
import { useDispatch } from "react-redux";
import { useState } from "react";

const Bai4 = () => {
  const [form, setForm] = useState({
    id: Date.now(),
    userName: "",
    gender: "",
    dateBirth: "",
    address: "",
  });

  const dispatch = useDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    dispatch({ type: "ADD_USER", payload: form });
    setForm({
      id: Date.now(),
      userName: "",
      gender: "",
      dateBirth: "",
      address: "",
    });
  };

  return (
    <div>
      <h3>Thêm user mới</h3>
      <input
        name="userName"
        placeholder="Tên"
        value={form.userName}
        onChange={handleChange}
      />
      <input
        name="gender"
        placeholder="Giới tính"
        value={form.gender}
        onChange={handleChange}
      />
      <input
        name="dateBirth"
        placeholder="Ngày sinh"
        value={form.dateBirth}
        onChange={handleChange}
      />
      <input
        name="address"
        placeholder="Địa chỉ"
        value={form.address}
        onChange={handleChange}
      />
      <button onClick={handleSubmit}>Thêm</button>
    </div>
  );
};

export default Bai4;

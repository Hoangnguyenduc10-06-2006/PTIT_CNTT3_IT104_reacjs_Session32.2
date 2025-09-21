import { useDispatch } from "react-redux";
import { useState } from "react";

type Props = { onSuccess: () => void };
const Register = ({ onSuccess }: Props) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "REGISTER", payload: form });
    onSuccess(); 
  };

  return (
    <div style={{ width: 300, margin: "50px auto", textAlign: "center" }}>
      <h2>Form Đăng ký</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 10 }}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Mật khẩu"
          value={form.password}
          onChange={handleChange}
          style={{ width: "100%", marginBottom: 10 }}
          required
        />
        <button type="submit" style={{ width: "100%" }}>
          Đăng ký
        </button>
      </form>
    </div>
  );
};

export default Register;

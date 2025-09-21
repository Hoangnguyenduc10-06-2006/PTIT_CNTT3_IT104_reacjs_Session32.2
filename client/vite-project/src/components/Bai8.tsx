import { useDispatch } from "react-redux";
import { useState } from "react";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.email && form.password) {
      dispatch({ type: "LOGIN_SUCCESS", payload: { email: form.email } });
      alert("Đăng nhập thành công!");
    }
  };

  return (
    <div style={{ width: 300, margin: "50px auto", textAlign: "center" }}>
      <h2>Form Đăng nhập</h2>
      <form onSubmit={handleLogin}>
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
          Đăng nhập
        </button>
      </form>
    </div>
  );
};

export default Login;

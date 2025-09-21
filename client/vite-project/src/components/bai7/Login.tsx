import { useSelector } from "react-redux";
import { useState, useEffect } from "react";

const Login = () => {
  const account = useSelector((state: any) => state.account);
  const [form, setForm] = useState({ email: "", password: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Đăng nhập với: ${form.email} - ${form.password}`);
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

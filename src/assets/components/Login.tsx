import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const userInfo = {
    email: "nva@gmail.com",
    password: "1234321",
    role: "Admin",
  };
  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "",
  });
  const [error, setError] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.email === userInfo.email && form.password === userInfo.password && form.role === userInfo.role) {
      navigate("/account");
    } else {
      setError("Sai thông tin đăng nhập");
    }
  };
  return (
    <>
      <h2>Đăng nhập</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", width: 300, gap: 10 }}>
        <input name="email" value={form.email} type="email" placeholder="Nhập Email" onChange={handleChange} />
        <input
          name="password"
          value={form.password}
          type="password"
          placeholder="Nhập mật khẩu"
          onChange={handleChange}
        />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="">-- Chọn quyền --</option>
          <option value="Admin">Admin</option>
          <option value="User">User</option>
        </select>
        <button>Đăng nhập</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </>
  );
}

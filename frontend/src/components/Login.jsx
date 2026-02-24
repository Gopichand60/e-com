import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { saveToken } from "../utils/auth";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const data = await res.json();

    if (res.ok) {
      saveToken(data.token);
      navigate("/");
    } else {
      alert(data.message);
    }
  };

  
  return (
  <div className="auth-container">
    <div className="auth-box">
      <h2>Login</h2>

      <form onSubmit={handleSubmit} className="auth-form">
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <button type="submit" className="auth-btn">
          Login
        </button>
      </form>

      <p className="auth-link">
        Don't have an account? <a href="/register">Register</a>
      </p>
    </div>
  </div>
);
}

export default Login;
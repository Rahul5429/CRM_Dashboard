import { useState } from "react";
import API from "../services/api";

export default function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await API.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    window.location.reload();
  };

  return (
    <div style={box}>
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          style={input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          style={input}
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button style={btn}>Login</button>
      </form>
      <p onClick={() => setPage("register")} style={link}>
        New user? Register
      </p>
    </div>
  );
}

const box = {
  width: 300,
  margin: "100px auto",
  padding: 20,
  background: "white",
  borderRadius: 10,
};
const input = { width: "100%", padding: 10, marginBottom: 10 };
const btn = {
  width: "100%",
  padding: 10,
  background: "#2563eb",
  color: "white",
  border: "none",
};
const link = { color: "#2563eb", cursor: "pointer", marginTop: 10 };

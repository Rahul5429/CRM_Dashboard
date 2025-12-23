import { useState } from "react";
import API from "../services/api";

export default function Register({ setPage }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    await API.post("/auth/register", { name, email, password });
    setPage("login");
  };

  return (
    <div style={box}>
      <h2>Register</h2>
      <form onSubmit={handleRegister}>
        <input
          style={input}
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        />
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
        <button style={btn}>Register</button>
      </form>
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
  background: "#16a34a",
  color: "white",
  border: "none",
};

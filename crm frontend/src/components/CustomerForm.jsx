import { useState } from "react";
import API from "../services/api";

export default function CustomerForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    await API.post("/customers", { name, phone });
    setName("");
    setPhone("");
  };

  return (
    <form onSubmit={submit} style={card}>
      <h3>Add Customer</h3>
      <input
        style={input}
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        style={input}
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />
      <button style={btn}>Add</button>
    </form>
  );
}

const card = {
  background: "white",
  padding: 20,
  marginTop: 20,
  borderRadius: 10,
};
const input = { width: "100%", padding: 10, marginBottom: 10 };
const btn = {
  background: "#2563eb",
  color: "white",
  padding: 10,
  border: "none",
};

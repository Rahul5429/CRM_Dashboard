export default function Navbar() {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <div style={nav}>
      ICICI CRM Dashboard
      <button onClick={logout} style={btn}>
        Logout
      </button>
    </div>
  );
}

const nav = {
  background: "linear-gradient(90deg,#2563eb,#4f46e5)",
  padding: 15,
  color: "white",
  display: "flex",
  justifyContent: "space-between",
};
const btn = {
  background: "white",
  color: "#2563eb",
  border: "none",
  padding: "5px 10px",
};

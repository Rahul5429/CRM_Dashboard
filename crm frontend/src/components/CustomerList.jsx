import { useEffect, useState } from "react";
import API from "../services/api";

export default function CustomerList() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    API.get("/customers").then((res) => setCustomers(res.data));
  }, []);

  return (
    <div style={card}>
      <h3>Customers</h3>
      {customers.map((c) => (
        <p key={c._id}>
          {c.name} - {c.phone}
        </p>
      ))}
    </div>
  );
}

const card = {
  background: "white",
  padding: 20,
  marginTop: 20,
  borderRadius: 10,
};

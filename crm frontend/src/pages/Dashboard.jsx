import Navbar from "../components/Navbar";
import StatsCard from "../components/StatsCard";
import CustomerForm from "../components/CustomerForm";
import CustomerList from "../components/CustomerList";

export default function Dashboard() {
  return (
    <div style={{ background: "#f4f6fa", minHeight: "100vh" }}>
      <Navbar />
      <div style={{ padding: 20 }}>
        <div style={{ display: "flex", gap: 20 }}>
          <StatsCard title="Customers" value="120" color="#4f46e5" />
          <StatsCard title="Leads" value="30" color="#16a34a" />
          <StatsCard title="Follow Ups" value="15" color="#f97316" />
        </div>
        <CustomerForm />
        <CustomerList />
      </div>
    </div>
  );
}

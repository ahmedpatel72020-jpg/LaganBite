import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Home() {
  const { user } = useAuth();

  return (
    <div style={{ padding: 30, fontFamily: "Arial" }}>
      <h2>Welcome to LaganBite 🍱</h2>

      <p><b>Logged in as:</b> {user?.phoneNumber || "Not found"}</p>

      <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
        <Link to="/profile">
          <button style={{ padding: 12 }}>Profile</button>
        </Link>

        <Link to="/addresses">
          <button style={{ padding: 12 }}>Delivery Address</button>
        </Link>
      </div>
    </div>
  );
}

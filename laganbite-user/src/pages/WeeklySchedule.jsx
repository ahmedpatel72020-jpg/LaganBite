import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";

const dayOrder = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

export default function WeeklySchedule() {
  const [schedule, setSchedule] = useState([]);
  const [msg, setMsg] = useState("Loading schedule...");

  const today = new Date().toLocaleDateString("en-US", { weekday: "long" });

  useEffect(() => {
    async function load() {
      try {
        const snap = await getDocs(collection(db, "weekly_schedule"));
        const data = snap.docs.map((d) => ({ id: d.id, ...d.data() }));

        // Sort by "day" field (best) if present, else by doc id
        data.sort((a, b) => {
          const aKey = (a.day || a.id || "").toString().toLowerCase();
          const bKey = (b.day || b.id || "").toString().toLowerCase();
          return dayOrder.indexOf(aKey) - dayOrder.indexOf(bKey);
        });

        setSchedule(data);
        setMsg(`Loaded ${snap.size} days`);
      } catch (e) {
        console.error(e);
        setMsg("Firebase error ❌ (check console)");
      }
    }
    load();
  }, []);

  // ✅ Order function (saves to Firestore)
  const handleOrder = async (day) => {
    const items = day.items || day.Items || [];

    const customerName = window.prompt("Enter your name:");
    if (!customerName) return;

    const phone = window.prompt("Enter your phone number (10 digits):");
    if (!phone) return;

    if (!/^\d{10}$/.test(phone.trim())) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    const address = window.prompt("Enter delivery address:");
    if (!address) return;

    try {
      await addDoc(collection(db, "orders"), {
        day: day.day || day.id,
        items,
        customerName: customerName.trim(),
        phone: phone.trim(),
        address: address.trim(),
        orderDate: new Date().toISOString().split("T")[0],
        status: "pending",
        createdAt: serverTimestamp(),
      });

      alert("Order placed successfully ✅");
    } catch (error) {
      console.error(error);
      alert("Failed to place order ❌ (check console)");
    }
  };

  const whatsappNo = "7202059819";
  const waText = encodeURIComponent("Hi LaganBite! I want to order today's tiffin.");
  const waLink = `https://wa.me/91${whatsappNo}?text=${waText}`;

  return (
    <div style={{ minHeight: "100vh", background: "#fafafa" }}>
      <div style={{ maxWidth: 1100, margin: "auto", padding: 20 }}>
        {/* Header (logo later if you want) */}
        <div style={{ textAlign: "center", marginBottom: 10 }}>
          <h1 style={{ margin: 0 }}>Weekly Tiffin Schedule</h1>
          <p style={{ margin: 6, color: "#444" }}>{msg}</p>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 16,
          }}
        >
          {schedule.map((day) => {
            const dayName = day.day || day.id;
            const items = day.items || day.Items || [];
            const isToday = dayName === today;
            const isSpecial = day.type === "special";

            return (
              <div
                key={day.id}
                style={{
                  border: `2px solid ${isSpecial ? "#d84315" : "#2e7d32"}`,
                  borderRadius: 16,
                  padding: 16,
                  background: isToday ? "#e8f5e9" : "#fff",
                  boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <h2 style={{ margin: 0, color: isSpecial ? "#d84315" : "#2e7d32" }}>
                    {dayName} {isSpecial ? "⭐" : ""}
                  </h2>

                  {isToday && (
                    <span
                      style={{
                        fontSize: 12,
                        background: "#2e7d32",
                        color: "#fff",
                        padding: "5px 10px",
                        borderRadius: 999,
                        height: "fit-content",
                      }}
                    >
                      Today
                    </span>
                  )}
                </div>

                <ul style={{ marginTop: 12, paddingLeft: 18 }}>
                  {items.length === 0 ? (
                    <li style={{ color: "#999" }}>Menu not updated</li>
                  ) : (
                    items.map((item, i) => (
                      <li key={i} style={{ marginBottom: 6 }}>
                        {item}
                      </li>
                    ))
                  )}
                </ul>

                {isSpecial && (
                  <div
                    style={{
                      marginTop: 10,
                      padding: 10,
                      borderRadius: 10,
                      background: "#fff3e0",
                      border: "1px solid #ffccbc",
                    }}
                  >
                    <div><b>Special Thali:</b> ₹{day.priceRange}</div>
                    <div><b>Light Tiffin:</b> ₹{day.lightPrice}</div>
                  </div>
                )}

                {/* Order Button */}
                <button
                  onClick={() => handleOrder(day)}
                  style={{
                    marginTop: 12,
                    width: "100%",
                    background: "#2e7d32",
                    color: "white",
                    padding: "10px",
                    borderRadius: 10,
                    border: "none",
                    cursor: "pointer",
                    fontWeight: "bold",
                  }}
                >
                  Order This Tiffin
                </button>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{ marginTop: 22, textAlign: "center" }}>
          <p style={{ margin: 6 }}>
            <b>Order by:</b> 9:30 AM &nbsp; | &nbsp; <b>Delivery:</b> 12:00 – 2:00 PM
          </p>

          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "inline-block",
              marginTop: 10,
              background: "#111",
              color: "white",
              padding: "12px 18px",
              borderRadius: 12,
              textDecoration: "none",
              fontWeight: "bold",
            }}
          >
            Order on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

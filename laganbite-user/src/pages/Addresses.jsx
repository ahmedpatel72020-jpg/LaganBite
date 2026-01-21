import { useEffect, useState } from "react";
import {
  addDoc,
  collection,
  doc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

export default function Addresses() {
  const { user } = useAuth();

  const [label, setLabel] = useState("Home");
  const [fullAddress, setFullAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [pincode, setPincode] = useState("");
  const [list, setList] = useState([]);
  const [msg, setMsg] = useState("");

  const loadAddresses = async () => {
    const ref = collection(db, "users", user.uid, "addresses");
    const snap = await getDocs(ref);
    const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    setList(rows);
  };

  useEffect(() => {
    if (user) loadAddresses();
    // eslint-disable-next-line
  }, [user]);

  const addAddress = async () => {
    try {
      setMsg("");

      if (!fullAddress.trim()) return setMsg("Enter full address");
      if (!pincode.trim() || pincode.length !== 6) return setMsg("Enter 6 digit pincode");

      await addDoc(collection(db, "users", user.uid, "addresses"), {
        label,
        fullAddress: fullAddress.trim(),
        landmark: landmark.trim(),
        pincode: pincode.trim(),
        active: true,
        createdAt: serverTimestamp(),
      });

      setFullAddress("");
      setLandmark("");
      setPincode("");
      setMsg("Address saved ✅");
      loadAddresses();
    } catch (e) {
      console.error(e);
      setMsg("Failed ❌");
    }
  };

  const setDefault = async (addressId) => {
    await updateDoc(doc(db, "users", user.uid), {
      defaultAddressId: addressId,
      updatedAt: serverTimestamp(),
    });
    setMsg("Default address set ✅");
  };

  return (
    <div style={{ maxWidth: 700, margin: "40px auto", fontFamily: "Arial" }}>
      <h2>Delivery Addresses</h2>

      <div style={{ border: "1px solid #ddd", padding: 16, borderRadius: 10 }}>
        <div style={{ display: "flex", gap: 10 }}>
          <select value={label} onChange={(e) => setLabel(e.target.value)} style={{ padding: 10 }}>
            <option>Home</option>
            <option>Office</option>
            <option>Other</option>
          </select>

          <input
            placeholder="Pincode"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            style={{ padding: 10, width: 140 }}
          />
        </div>

        <textarea
          placeholder="Full address"
          value={fullAddress}
          onChange={(e) => setFullAddress(e.target.value)}
          style={{ width: "100%", padding: 10, marginTop: 10, height: 90 }}
        />

        <input
          placeholder="Landmark (optional)"
          value={landmark}
          onChange={(e) => setLandmark(e.target.value)}
          style={{ width: "100%", padding: 10, marginTop: 10 }}
        />

        <button onClick={addAddress} style={{ marginTop: 10, padding: 12, width: "100%" }}>
          Save Address
        </button>

        {msg && <p style={{ marginTop: 10 }}>{msg}</p>}
      </div>

      <h3 style={{ marginTop: 25 }}>Saved</h3>
      {list.length === 0 ? (
        <p>No address saved yet.</p>
      ) : (
        list.map((a) => (
          <div
            key={a.id}
            style={{
              border: "1px solid #eee",
              padding: 14,
              borderRadius: 10,
              marginTop: 10,
            }}
          >
            <b>{a.label}</b> — {a.pincode}
            <div>{a.fullAddress}</div>
            {a.landmark && <div>Landmark: {a.landmark}</div>}

            <button onClick={() => setDefault(a.id)} style={{ marginTop: 8, padding: 10 }}>
              Set as Default
            </button>
          </div>
        ))
      )}
    </div>
  );
}

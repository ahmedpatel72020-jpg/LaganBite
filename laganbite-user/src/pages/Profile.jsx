import { useEffect, useState } from "react";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const load = async () => {
      if (!user) return;
      const ref = doc(db, "users", user.uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        setName(snap.data().name || "");
      }
    };
    load();
  }, [user]);

  const saveProfile = async () => {
    try {
      setMsg("");
      if (!name.trim()) return setMsg("Enter your name");

      await setDoc(
        doc(db, "users", user.uid),
        {
          name: name.trim(),
          phone: user.phoneNumber,
          updatedAt: serverTimestamp(),
          createdAt: serverTimestamp(),
        },
        { merge: true }
      );

      setMsg("Profile saved ✅");
    } catch (e) {
      console.error(e);
      setMsg("Save failed ❌");
    }
  };

  return (
    <div style={{ maxWidth: 500, margin: "40px auto", fontFamily: "Arial" }}>
      <h2>Profile</h2>

      <label>Name</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ width: "100%", padding: 12, margin: "8px 0 18px" }}
        placeholder="Enter your name"
      />

      <label>Phone</label>
      <input
        value={user?.phoneNumber || ""}
        disabled
        style={{ width: "100%", padding: 12, margin: "8px 0 18px" }}
      />

      <button onClick={saveProfile} style={{ padding: 12, width: "100%" }}>
        Save Profile
      </button>

      {msg && <p style={{ marginTop: 12 }}>{msg}</p>}
    </div>
  );
}

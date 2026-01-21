import { useState } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function LoginOTP() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const sendOTP = async () => {
    try {
      setMsg("");

      if (phone.length !== 10) {
        setMsg("Enter valid 10 digit number");
        return;
      }

      window.recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        { size: "invisible" }
      );

      const res = await signInWithPhoneNumber(
        auth,
        "+91" + phone,
        window.recaptchaVerifier
      );

      setConfirmation(res);
      setMsg("OTP sent ✅");
    } catch (e) {
      console.error(e);
      setMsg("OTP failed ❌");
    }
  };

  const verifyOTP = async () => {
    try {
      if (otp.length !== 6) {
        setMsg("Enter 6 digit OTP");
        return;
      }
      await confirmation.confirm(otp);
      nav("/");
    } catch (e) {
      console.error(e);
      setMsg("Invalid OTP ❌");
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "80px auto" }}>
      <h2>Login with Mobile</h2>

      {!confirmation ? (
        <>
          <input
            placeholder="Mobile number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            style={{ width: "100%", padding: 12, marginBottom: 10 }}
          />
          <button onClick={sendOTP} style={{ width: "100%", padding: 12 }}>
            Send OTP
          </button>
        </>
      ) : (
        <>
          <input
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={{ width: "100%", padding: 12, marginBottom: 10 }}
          />
          <button onClick={verifyOTP} style={{ width: "100%", padding: 12 }}>
            Verify OTP
          </button>
        </>
      )}

      <div id="recaptcha-container"></div>
      {msg && <p>{msg}</p>}
    </div>
  );
}

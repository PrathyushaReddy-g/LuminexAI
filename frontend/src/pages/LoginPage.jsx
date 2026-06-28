import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaEye,
  FaEyeSlash,
  FaEnvelope,
  FaLock,
  FaMobileAlt,
} from "react-icons/fa";

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    // Get all users
    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    // No users found
    if (users.length === 0) {
      alert(
        "No account found. Please create an account first."
      );

      navigate("/signup");
      return;
    }

    // Find matching user
    const matchedUser = users.find(
      (user) =>
        user.email
          .trim()
          .toLowerCase() ===
          email.trim().toLowerCase() &&
        user.password === password
    );

    if (matchedUser) {
      // Login Status
      localStorage.setItem(
        "isLoggedIn",
        "true"
      );

      // Store Current User
      localStorage.setItem(
        "currentUser",
        matchedUser.email
      );

  alert("Login Successful ✅");

window.location.href = "/";
    } else {
      alert(
        "Incorrect Email or Password"
      );
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#020617,#0f172a,#1e1b4b)",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "450px",
          background:
            "rgba(255,255,255,0.05)",
          backdropFilter: "blur(20px)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          borderRadius: "32px",
          padding: "45px",
          boxShadow:
            "0 20px 60px rgba(0,0,0,0.45)",
          color: "white",
        }}
      >
        {/* Logo */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              width: "90px",
              height: "90px",
              margin: "0 auto 20px",
              borderRadius: "28px",
              background:
                "linear-gradient(135deg,#2563eb,#7c3aed)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "42px",
            }}
          >
            ✨
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: "42px",
              background:
                "linear-gradient(90deg,#60a5fa,#a855f7)",
              WebkitBackgroundClip:
                "text",
              color: "transparent",
            }}
          >
            Luminex AI
          </h1>

          <p
            style={{
              color: "#94a3b8",
              marginTop: "12px",
              fontSize: "16px",
            }}
          >
            Welcome back! Sign in to
            continue
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin}>
          {/* Email */}
          <div style={inputWrapper}>
            <FaEnvelope
              color="#94a3b8"
              size={18}
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              style={inputStyle}
              required
            />
          </div>

          {/* Password */}
          <div style={inputWrapper}>
            <FaLock
              color="#94a3b8"
              size={18}
            />

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              style={inputStyle}
              required
            />

            <span
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              style={{
                cursor: "pointer",
              }}
            >
              {showPassword ? (
                <FaEyeSlash
                  color="#94a3b8"
                />
              ) : (
                <FaEye
                  color="#94a3b8"
                />
              )}
            </span>
          </div>

          {/* Options */}
          <div
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              marginBottom: "28px",
              fontSize: "14px",
            }}
          >
            <span
              style={{
                color: "#60a5fa",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <FaMobileAlt />
              Login with OTP
            </span>

            <span
              style={{
                color: "#60a5fa",
                cursor: "pointer",
              }}
            >
              Forgot Password?
            </span>
          </div>

          <button
            type="submit"
            style={buttonStyle}
          >
            Login
          </button>
        </form>

        {/* Divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            margin: "30px 0",
          }}
        >
          <div style={lineStyle}></div>

          <span
            style={{
              color: "#94a3b8",
            }}
          >
            OR
          </span>

          <div style={lineStyle}></div>
        </div>

        {/* Google */}
        <button
          style={{
            width: "100%",
            padding: "16px",
            borderRadius: "16px",
            border:
              "1px solid rgba(255,255,255,0.1)",
            background:
              "rgba(255,255,255,0.06)",
            color: "white",
            cursor: "pointer",
            marginBottom: "25px",
          }}
        >
          Continue with Google
        </button>

        {/* Signup */}
        <div
          style={{
            textAlign: "center",
            color: "#94a3b8",
          }}
        >
          Don't have an account?{" "}
          <span
            onClick={() =>
              navigate("/signup")
            }
            style={{
              color: "#60a5fa",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Create Account
          </span>
        </div>
      </div>
    </div>
  );
}

const inputWrapper = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  padding: "0 18px",
  marginBottom: "20px",
  borderRadius: "16px",
  background:
    "rgba(255,255,255,0.06)",
  border:
    "1px solid rgba(255,255,255,0.08)",
};

const inputStyle = {
  flex: 1,
  padding: "18px 0",
  border: "none",
  background: "transparent",
  color: "white",
  outline: "none",
  fontSize: "15px",
};

const buttonStyle = {
  width: "100%",
  padding: "18px",
  border: "none",
  borderRadius: "16px",
  background:
    "linear-gradient(135deg,#2563eb,#7c3aed)",
  color: "white",
  fontSize: "17px",
  fontWeight: "600",
  cursor: "pointer",
};

const lineStyle = {
  flex: 1,
  height: "1px",
  background:
    "rgba(255,255,255,0.08)",
};

export default LoginPage;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

function SignupPage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [businessType, setBusinessType] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false);

  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // Get existing users
    const users =
      JSON.parse(
        localStorage.getItem("users")
      ) || [];

    // Check if email already exists
    const existingUser = users.find(
      (user) =>
        user.email.toLowerCase() ===
        email.toLowerCase()
    );

    if (existingUser) {
      alert(
        "Account already exists with this email."
      );
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name,
      email,
      mobile,
      businessType,
      password,
    };

    // Save all users
    users.push(newUser);

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    // Auto Login
    localStorage.setItem(
      "isLoggedIn",
      "true"
    );

    localStorage.setItem(
      "currentUser",
      newUser.email
    );

    alert("Account created successfully! ✅");

    navigate("/");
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
          width: "500px",
          padding: "45px",
          borderRadius: "30px",
          background:
            "rgba(255,255,255,0.05)",
          backdropFilter: "blur(20px)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          color: "white",
          boxShadow:
            "0 20px 50px rgba(0,0,0,0.4)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: "10px",
            fontSize: "42px",
            background:
              "linear-gradient(90deg,#60a5fa,#a855f7)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          Create Account
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
            marginBottom: "35px",
          }}
        >
          Join Luminex AI and start analyzing
          smarter.
        </p>

        <form onSubmit={handleSignup}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            style={inputStyle}
            required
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

          <input
            type="tel"
            placeholder="Mobile Number"
            maxLength="10"
            value={mobile}
            onChange={(e) =>
              setMobile(e.target.value)
            }
            style={inputStyle}
            required
          />

          <input
            type="text"
            placeholder="Business Type (Retail, Education, Healthcare...)"
            value={businessType}
            onChange={(e) =>
              setBusinessType(
                e.target.value
              )
            }
            style={inputStyle}
            required
          />

          {/* Password */}
          <div style={passwordWrapper}>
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
              style={passwordInput}
              required
            />

            <span
              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }
              style={eyeStyle}
            >
              {showPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </span>
          </div>

          {/* Confirm Password */}
          <div style={passwordWrapper}>
            <input
              type={
                showConfirmPassword
                  ? "text"
                  : "password"
              }
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(
                  e.target.value
                )
              }
              style={passwordInput}
              required
            />

            <span
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
              style={eyeStyle}
            >
              {showConfirmPassword ? (
                <FaEyeSlash />
              ) : (
                <FaEye />
              )}
            </span>
          </div>

          <button
            type="submit"
            style={buttonStyle}
          >
            Create Account
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            marginTop: "25px",
            color: "#94a3b8",
          }}
        >
          Already have an account?{" "}
          <span
            onClick={() =>
              navigate("/login")
            }
            style={{
              color: "#60a5fa",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "16px",
  marginBottom: "18px",
  borderRadius: "14px",
  border:
    "1px solid rgba(255,255,255,0.08)",
  background:
    "rgba(255,255,255,0.06)",
  color: "white",
  outline: "none",
  boxSizing: "border-box",
  fontSize: "15px",
};

const passwordWrapper = {
  position: "relative",
  marginBottom: "18px",
};

const passwordInput = {
  width: "100%",
  padding: "16px",
  borderRadius: "14px",
  border:
    "1px solid rgba(255,255,255,0.08)",
  background:
    "rgba(255,255,255,0.06)",
  color: "white",
  outline: "none",
  boxSizing: "border-box",
  fontSize: "15px",
};

const eyeStyle = {
  position: "absolute",
  right: "18px",
  top: "50%",
  transform: "translateY(-50%)",
  cursor: "pointer",
  color: "#94a3b8",
  fontSize: "18px",
};

const buttonStyle = {
  width: "100%",
  padding: "16px",
  border: "none",
  borderRadius: "14px",
  background:
    "linear-gradient(135deg,#2563eb,#7c3aed)",
  color: "white",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
  marginTop: "10px",
};

export default SignupPage;
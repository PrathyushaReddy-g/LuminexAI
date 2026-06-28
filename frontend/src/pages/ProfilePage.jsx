import React from "react";

function ProfilePage() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <div
      style={{
        padding: "40px",
        color: "white",
      }}
    >
      <h1
        style={{
          fontSize: "42px",
          marginBottom: "30px",
        }}
      >
        👤 Profile
      </h1>

      <div
        style={{
          maxWidth: "700px",
          background:
            "rgba(255,255,255,0.05)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          borderRadius: "25px",
          padding: "30px",
        }}
      >
        <h2>{user?.name}</h2>

        <p>
          <strong>Email:</strong>{" "}
          {user?.email}
        </p>

        <p>
          <strong>Mobile:</strong>{" "}
          {user?.mobile}
        </p>

        <p>
          <strong>Business Type:</strong>{" "}
          {user?.businessType}
        </p>
      </div>
    </div>
  );
}

export default ProfilePage;
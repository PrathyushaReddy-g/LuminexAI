import { useState, useEffect } from "react";

function SettingsPage() {
  const [voiceEnabled, setVoiceEnabled] = useState(
    JSON.parse(localStorage.getItem("voiceEnabled")) ?? true
  );

  const [analytics, setAnalytics] = useState(
    JSON.parse(localStorage.getItem("analytics")) ?? true
  );

  const [autoSave, setAutoSave] = useState(
    JSON.parse(localStorage.getItem("autoSave")) ?? true
  );

  const [notifications, setNotifications] = useState(
    JSON.parse(localStorage.getItem("notifications")) ?? true
  );

  const [sound, setSound] = useState(
    JSON.parse(localStorage.getItem("sound")) ?? true
  );

  const [twoFA, setTwoFA] = useState(
    JSON.parse(localStorage.getItem("twoFA")) ?? false
  );

  // Save Settings

  useEffect(() => {
    localStorage.setItem(
      "voiceEnabled",
      JSON.stringify(voiceEnabled)
    );

    localStorage.setItem(
      "analytics",
      JSON.stringify(analytics)
    );

    localStorage.setItem(
      "autoSave",
      JSON.stringify(autoSave)
    );

    localStorage.setItem(
      "notifications",
      JSON.stringify(notifications)
    );

    localStorage.setItem(
      "sound",
      JSON.stringify(sound)
    );

    localStorage.setItem(
      "twoFA",
      JSON.stringify(twoFA)
    );
  }, [
    voiceEnabled,
    analytics,
    autoSave,
    notifications,
    sound,
    twoFA,
  ]);

  const clearChats = () => {
    localStorage.removeItem("chatSessions");

    alert("Chat history cleared!");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "50px 40px",
        color: "#fff",
      }}
    >
      {/* Header */}

      <div
        style={{
          textAlign: "center",
          marginBottom: "40px",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "48px",
            background:
              "linear-gradient(90deg,#60a5fa,#a855f7)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          ⚙ Settings
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "18px",
          }}
        >
          Manage your Luminex AI experience
        </p>
      </div>

      {/* Settings Card */}

      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "rgba(255,255,255,0.04)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          borderRadius: "24px",
          overflow: "hidden",
        }}
      >
        <SettingRow
          label="🎤 Voice Assistant"
          control={
            <Toggle
              checked={voiceEnabled}
              onChange={() =>
                setVoiceEnabled(!voiceEnabled)
              }
            />
          }
        />

        <SettingRow
          label="📊 Smart Suggestions"
          control={
            <Toggle
              checked={analytics}
              onChange={() =>
                setAnalytics(!analytics)
              }
            />
          }
        />

        <SettingRow
          label="🔔 Notifications"
          control={
            <Toggle
              checked={notifications}
              onChange={() =>
                setNotifications(
                  !notifications
                )
              }
            />
          }
        />

        <SettingRow
          label="🔊 Sound Effects"
          control={
            <Toggle
              checked={sound}
              onChange={() =>
                setSound(!sound)
              }
            />
          }
        />

        <SettingRow
          label="💾 Auto Save Chats"
          control={
            <Toggle
              checked={autoSave}
              onChange={() =>
                setAutoSave(!autoSave)
              }
            />
          }
        />

        <SettingRow
          label="🛡 Two Factor Authentication"
          control={
            <Toggle
              checked={twoFA}
              onChange={() =>
                setTwoFA(!twoFA)
              }
            />
          }
        />

        <SettingRow
          label="🗑 Clear Chat History"
          control={
            <button
              style={dangerButton}
              onClick={clearChats}
            >
              Clear
            </button>
          }
        />
      </div>
    </div>
  );
}

function SettingRow({ label, control }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "26px 35px",
        borderBottom:
          "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <span
        style={{
          fontSize: "18px",
          fontWeight: "500",
        }}
      >
        {label}
      </span>

      {control}
    </div>
  );
}

function Toggle({ checked, onChange }) {
  return (
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      style={{
        width: "22px",
        height: "22px",
        cursor: "pointer",
      }}
    />
  );
}

const dangerButton = {
  padding: "10px 22px",
  border: "none",
  borderRadius: "12px",
  background: "red",
  color: "white",
  cursor: "pointer",
};

export default SettingsPage;
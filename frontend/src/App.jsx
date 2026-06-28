import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Sidebar from "./components/Sidebar";

import ChatPage from "./pages/ChatPage";
import FavoritesPage from "./pages/FavoritesPage";
import SavedChartsPage from "./pages/SavedChartsPage";
import DatabasePage from "./pages/DatabasePage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";

import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

function App() {
  const isLoggedIn =
    localStorage.getItem("isLoggedIn") ===
    "true";

  // Get settings
  const appearance =
    localStorage.getItem("appearance") ||
    "Dark";

  const theme =
    localStorage.getItem("theme") ||
    "Neon Purple";

  let backgroundGradient =
    "linear-gradient(135deg,#020617 0%,#0f172a 50%,#1e1b4b 100%)";

  if (appearance === "Light") {
    backgroundGradient =
      "linear-gradient(135deg,#f8fafc,#e2e8f0,#cbd5e1)";
  }

  if (
    appearance === "Dark" &&
    theme === "Ocean Blue"
  ) {
    backgroundGradient =
      "linear-gradient(135deg,#082f49,#0c4a6e,#0369a1)";
  }

  if (
    appearance === "Dark" &&
    theme === "Emerald Green"
  ) {
    backgroundGradient =
      "linear-gradient(135deg,#022c22,#064e3b,#065f46)";
  }

  if (
    appearance === "Dark" &&
    theme === "Sunset Orange"
  ) {
    backgroundGradient =
      "linear-gradient(135deg,#431407,#7c2d12,#9a3412)";
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC ROUTES */}

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/signup"
          element={<SignupPage />}
        />

        {/* PROTECTED ROUTES */}

        {isLoggedIn ? (
          <>
            <Route
              path="/"
              element={
                <Layout
                  backgroundGradient={
                    backgroundGradient
                  }
                  appearance={appearance}
                >
                  <ChatPage />
                </Layout>
              }
            />

            <Route
              path="/favorites"
              element={
                <Layout
                  backgroundGradient={
                    backgroundGradient
                  }
                  appearance={appearance}
                >
                  <FavoritesPage />
                </Layout>
              }
            />

            <Route
              path="/charts"
              element={
                <Layout
                  backgroundGradient={
                    backgroundGradient
                  }
                  appearance={appearance}
                >
                  <SavedChartsPage />
                </Layout>
              }
            />

            <Route
              path="/database"
              element={
                <Layout
                  backgroundGradient={
                    backgroundGradient
                  }
                  appearance={appearance}
                >
                  <DatabasePage />
                </Layout>
              }
            />

            <Route
              path="/profile"
              element={
                <Layout
                  backgroundGradient={
                    backgroundGradient
                  }
                  appearance={appearance}
                >
                  <ProfilePage />
                </Layout>
              }
            />

            <Route
              path="/settings"
              element={
                <Layout
                  backgroundGradient={
                    backgroundGradient
                  }
                  appearance={appearance}
                >
                  <SettingsPage />
                </Layout>
              }
            />

            <Route
              path="*"
              element={
                <Navigate to="/" replace />
              }
            />
          </>
        ) : (
          <Route
            path="*"
            element={
              <Navigate
                to="/login"
                replace
              />
            }
          />
        )}
      </Routes>
    </BrowserRouter>
  );
}

/* ---------------- LAYOUT ---------------- */

function Layout({
  children,
  backgroundGradient,
  appearance,
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          appearance === "Light"
            ? "#f8fafc"
            : "#0f172a",

        color:
          appearance === "Light"
            ? "#0f172a"
            : "white",
      }}
    >
      <Sidebar />

      <main
        style={{
          marginLeft: "280px",

          width: "calc(100% - 280px)",

          minHeight: "100vh",

          padding: "20px",

          boxSizing: "border-box",

          overflowX: "hidden",

          background:
            backgroundGradient,
        }}
      >
        {children}
      </main>
    </div>
  );
}

export default App;
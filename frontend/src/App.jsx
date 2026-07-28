import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

import Dashboard from "./pages/Dashboard";
import Chat from "./pages/Chat";
import Upload from "./pages/Upload";
import AITutor from "./pages/AITutor";
import Library from "./pages/Library";
import Quiz from "./pages/Quiz";
import Flashcards from "./pages/Flashcards";
import Progress from "./pages/Progress";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Document from "./pages/Document";

function App() {
  return (
    <Routes>
      {/* Public pages */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* Dashboard */}
      <Route
        path="/dashboard"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />

      {/* Chat */}
      <Route
        path="/chat"
        element={
          <Layout>
            <Chat />
          </Layout>
        }
      />

      <Route
        path="/chat/:id"
        element={
          <Layout>
            <Chat />
          </Layout>
        }
      />

      {/* Upload */}
      <Route
        path="/upload"
        element={
          <Layout>
            <Upload />
          </Layout>
        }
      />

      {/* Library */}
      <Route
        path="/library"
        element={
          <Layout>
            <Library />
          </Layout>
        }
      />

      {/* Quiz */}
      <Route
        path="/quiz"
        element={
          <Layout>
            <Quiz />
          </Layout>
        }
      />

      <Route
        path="/quiz/:id"
        element={
          <Layout>
            <Quiz />
          </Layout>
        }
      />

      {/* Flashcards */}
      <Route
        path="/flashcards"
        element={
          <Layout>
            <Flashcards />
          </Layout>
        }
      />

      <Route
        path="/flashcards/:id"
        element={
          <Layout>
            <Flashcards />
          </Layout>
        }
      />

      {/* Progress */}
      <Route
        path="/progress"
        element={
          <Layout>
            <Progress />
          </Layout>
        }
      />

      {/* Profile */}
      <Route
        path="/profile"
        element={
          <Layout>
            <Profile />
          </Layout>
        }
      />

      {/* Settings */}
      <Route
        path="/settings"
        element={
          <Layout>
            <Settings />
          </Layout>
        }
      />

      {/* Document */}
      <Route
        path="/document/:id"
        element={
          <Layout>
            <Document />
          </Layout>
        }
      />

        {/* AI Tutor */}

        <Route
        path="/ai-tutor"
        element={
          <Layout>
            <Chat />
          </Layout>
        }
        />


<Route
  path="/ai-tutor/:id"
  element={
    <Layout>
      <AITutor />
    </Layout>
  }
/>



      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
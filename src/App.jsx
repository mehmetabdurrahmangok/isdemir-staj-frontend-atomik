import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
  useLocation,
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import MalzemeListe from "./pages/MalzemeListePage";
import TurTanim from "./pages/TurTanimPage";
import MalzemeTanim from "./pages/MalzemeTanimPage";
import HareketSayfasi from "./pages/HareketPage";
import ProtectedRoute from "./components/ProtectedRoute";
import PoiRaporPage from "./pages/PoiRaporPage";
import Login from "./pages/LoginPage";

import Navbar from "./components/organisms/Navbar";
import Sidebar from "./components/organisms/Sidebar";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import "./App.css";

const queryClient = new QueryClient();



function AppContent() {
  const location = useLocation();

  // Login ekranında sadece Login componentini göster
  if (location.pathname === "/login") {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
      </Routes>
    );
  }

  return (
    <>
      <Navbar />

      <div className="app-layout">
        <Sidebar />

        {/* SAĞ TARAF */}
        <main className="content-area">
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <MalzemeListe />
                </ProtectedRoute>
              }
            />

            <Route
              path="/tur-tanim"
              element={
                <ProtectedRoute>
                  <TurTanim />
                </ProtectedRoute>
              }
            />

            <Route
              path="/malzeme-tanim"
              element={
                <ProtectedRoute>
                  <MalzemeTanim />
                </ProtectedRoute>
              }
            />

            <Route
              path="/hareket-giris"
              element={
                <ProtectedRoute>
                  <HareketSayfasi />
                </ProtectedRoute>
              }
            />
            <Route
              path="/poi-rapor"
              element={
                <ProtectedRoute>
                  <PoiRaporPage />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Toaster position="top-right" reverseOrder={false} />
        <AppContent />
      </Router>

      <ReactQueryDevtools initialIsOpen={false}/>
    </QueryClientProvider>
  );
}

export default App;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import api from "../api/axiosInstance";
import LoginForm from "../components/organisms/LoginForm";
import RegisterForm from "../components/organisms/RegisterForm";

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState("");
  const [adSoyad, setAdSoyad] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const users = localStorage.getItem("usersList");
    if (!users) {
      const initialUsers = [
        { id: 1, username: "admin", password: "123", adSoyad: "İSDEMİR Yöneticisi", rol: "ADMIN" }
      ];
      localStorage.setItem("usersList", JSON.stringify(initialUsers));
    }
  }, []);

  const loginMutation = useMutation({
    mutationFn: async (credentials) => {
      const response = await api.post("/users/login", credentials);
      return response.data;
    },
    onSuccess: (data) => {
      if (data) {
        localStorage.setItem("user", JSON.stringify(data));
        navigate("/");
        window.location.reload();
      }
    },
    onError: (err) => {
      if (err.response?.data?.message) setError(err.response.data.message);
      else setError("Giriş yapılırken sunucu bağlantı hatası oluştu!");
    }
  });

  const registerMutation = useMutation({
    mutationFn: async (userData) => {
      const response = await api.post("/users/register", userData);
      return response.data;
    },
    onSuccess: (data) => {
      if (data) {
        setSuccess("Kayıt işleminiz başarıyla tamamlandı! Giriş yapabilirsiniz.");
        setIsRegistering(false);
        setPassword(""); setConfirmPassword("");
      }
    },
    onError: (err) => {
      if (err.response?.data?.message) setError(err.response.data.message);
      else setError("Kayıt işlemi sırasında hata oluştu!");
    }
  });

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    loginMutation.mutate({ email: username, password });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError(""); setSuccess("");
    if (password !== confirmPassword) {
      setError("Şifreler birbiriyle uyuşmuyor!");
      return;
    }
    registerMutation.mutate({ email: username, password, adSoyad, oper: "USER" });
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    setError(""); setSuccess("");
    setUsername(""); setPassword(""); setConfirmPassword(""); setAdSoyad("");
  };

  return (
    <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "80vh" }}>
      <div className="card p-5 shadow-lg text-dark" style={{ width: "100%", maxWidth: "500px", backgroundColor: "rgb(255, 255, 255)", borderRadius: "8px" }}>
        
        <div className="text-center mb-4">
          <h2 className="fw-black m-0" style={{ fontSize: "1.8rem", letterSpacing: "1px" }}>■ NEURAL.STOK</h2>
          <p className="text-muted mt-2" style={{ fontSize: "0.8rem", textTransform: "uppercase" }}>
            {isRegistering ? "Yeni Kayıt Oluştur" : "Envanter Yönetim Portalı"}
          </p>
        </div>

        {error && <div className="alert alert-danger py-2 text-center" style={{ fontSize: "0.8rem" }}>⚠️ {error}</div>}
        {success && <div className="alert alert-success py-2 text-center" style={{ fontSize: "0.8rem" }}>✓ {success}</div>}

        {!isRegistering ? (
          <LoginForm 
            username={username} setUsername={setUsername}
            password={password} setPassword={setPassword}
            handleLogin={handleLogin} loading={loginMutation.isPending} toggleMode={toggleMode}
          />
        ) : (
          <RegisterForm 
            username={username} setUsername={setUsername}
            adSoyad={adSoyad} setAdSoyad={setAdSoyad}
            password={password} setPassword={setPassword}
            confirmPassword={confirmPassword} setConfirmPassword={setConfirmPassword}
            handleRegister={handleRegister} loading={registerMutation.isPending} toggleMode={toggleMode}
          />
        )}
      </div>
    </div>
  );
};

export default Login;
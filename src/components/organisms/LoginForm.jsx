import React from "react";
import Input from "../atoms/Input";
import Button from "../atoms/Button";

const LoginForm = ({ 
  username, setUsername, 
  password, setPassword, 
  handleLogin, loading, toggleMode 
}) => {
  return (
    <form onSubmit={handleLogin}>
      <Input
        label="KULLANICI ADI"
        type="text"
        placeholder="admin"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required={true}
      />

      <Input
        label="ŞİFRE"
        type="password"
        placeholder="123"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required={true}
      />

      <Button
        type="submit"
        variant="success"
        className="w-100 d-flex align-items-center justify-content-center gap-2 mb-3 mt-4"
        disabled={loading}
        style={{ height: "42px", fontWeight: 700, fontSize: "0.9rem" }}
      >
        {loading ? "GİRİŞ YAPILIYOR..." : "SİSTEME GİRİŞ YAP"}
      </Button>

      <div className="text-center mt-3">
        <span onClick={toggleMode} style={{ cursor: "pointer", fontSize: "0.8rem" }}>
          Hesabınız yok mu? <strong>Kaydol</strong>
        </span>
      </div>
    </form>
  );
};

export default LoginForm;
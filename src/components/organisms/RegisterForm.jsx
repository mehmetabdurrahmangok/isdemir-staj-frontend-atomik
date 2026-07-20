import React from "react";
import Input from "../atoms/Input";
import Button from "../atoms/Button";

const RegisterForm = ({
  username, setUsername,
  adSoyad, setAdSoyad,
  password, setPassword,
  confirmPassword, setConfirmPassword,
  handleRegister, loading, toggleMode
}) => {
  return (
    <form onSubmit={handleRegister}>
      <Input
        label="KULLANICI ADI"
        type="text"
        placeholder="Kullanıcı adınızı belirleyin"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required={true}
      />

      <Input
        label="AD SOYAD"
        type="text"
        placeholder="Adınızı ve soyadınızı yazın"
        value={adSoyad}
        onChange={(e) => setAdSoyad(e.target.value)}
        required={true}
      />

      <Input
        label="ŞİFRE"
        type="password"
        placeholder="Şifrenizi yazın"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required={true}
      />

      <Input
        label="ŞİFRE TEKRARI"
        type="password"
        placeholder="Şifrenizi tekrar yazın"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        required={true}
      />

      <Button
        type="submit"
        variant="success"
        className="w-100 d-flex align-items-center justify-content-center gap-2 mb-3 mt-4"
        disabled={loading}
        style={{ height: "42px", fontWeight: 700, fontSize: "0.9rem" }}
      >
        {loading ? "KAYIT YAPILIYOR..." : "HESABI OLUŞTUR VE KAYDOL"}
      </Button>

      <div className="text-center mt-3">
        <span onClick={toggleMode} style={{ cursor: "pointer", fontSize: "0.8rem", fontWeight: 500 }}>
          Zaten hesabınız var mı? <strong>Giriş Yapın</strong>
        </span>
      </div>
    </form>
  );
};

export default RegisterForm;
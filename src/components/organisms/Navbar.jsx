import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../atoms/Button";

const Navbar = () => {
  const [currentUser, setCurrentUser] = useState({ adSoyad: "Admin" });

  useEffect(() => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      setCurrentUser(JSON.parse(userStr));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light">
      <div className="container-fluid justify-content-between px-4">
        <Link className="navbar-brand fw-bold" to="/">
          ■ İSDEMİR.STOK
        </Link>

        <div className="d-flex align-items-center gap-3">
          <span
            style={{
              fontSize: "0.85rem",
              fontWeight: 600,
            }}
          >
            👤 {currentUser.adSoyad || currentUser.username || "Admin"}
          </span>

          <Button
            variant="outline-danger"
            onClick={handleLogout}
            className="btn-sm"
          >
            ÇIKIŞ YAP
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-title">MENÜ</div>

      <Link className="sidebar-link" to="/">
        📊 Genel Rapor
      </Link>

      <Link className="sidebar-link" to="/tur-tanim">
        📑 Tür Tanımı
      </Link>

      <Link className="sidebar-link" to="/malzeme-tanim">
        📦 Malzeme Tanımı
      </Link>

      <Link className="sidebar-link" to="/hareket-giris">
        🔄 Stok Hareketleri
      </Link>

      <Link className="sidebar-link" to="/poi-rapor">
        📊 POI Rapor Sayfası
      </Link>
    </aside>
  );
};

export default Sidebar;

import React from "react";
import MetricCard from "../molecules/MetricCard";

const MalzemeListeHeader = ({ isOffline, totalFlows, activeKinds }) => {
  return (
    <>
      <div
        className="d-flex justify-content-between align-items-center border-bottom border-secondary pb-3 mb-4"
        style={{ borderColor: "rgba(255,255,255,0.08) !important" }}
      >
        <h2
          className="m-0 border-0 p-0"
          style={{
            fontSize: "1.25rem",
            fontWeight: 700,
            color: "#0f172a",
          }}
        >
          ■ ENVANTER GENEL RAPORU
        </h2>
        <div className="d-flex align-items-center">
          <span className={`pulse-led ${isOffline ? "led-orange" : "led-green"}`}></span>
          <span
            className="font-mono"
            style={{
              fontSize: "0.75rem",
              color: isOffline ? "#f59e0b" : "#10b981",
              marginLeft: "8px",
            }}
          >
            {isOffline ? "BAĞLANTI HATASI" : "SİSTEM AKTİF"}
          </span>
        </div>
      </div>

      <div className="row g-3 mb-2">
        <div className="col-md-6">
          <MetricCard
            title="Toplam Kayıtlı Malzeme"
            value={totalFlows}
            subtitle="Veritabanı kayıt sayısı"
          />
        </div>
        <div className="col-md-6">
          <MetricCard
            title="Aktif Kategori Çeşidi"
            value={activeKinds}
            subtitle="Sistemde tanımlı türler"
          />
        </div>
      </div>
    </>
  );
};

export default MalzemeListeHeader;

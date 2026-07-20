import React from "react";

const MalzemeListeDetayModal = ({ modalData, closeModal }) => {
  if (!modalData) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.8)",
        zIndex: 1050,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="erp-container p-4 animate-fade-in"
        style={{
          width: "90%",
          overflowY: "auto",
          border: "1px solid rgba(255,255,255,0.1)",
          backgroundColor:"#ffffff"
        }}
      >
        <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom border-secondary">
          <div>
            <h3 className="m-0 text-dark" style={{ fontSize: "1.2rem" }}>
              {modalData.malzemeAdi} Detay Raporu
            </h3>
            <span
              className="font-mono text-muted"
              style={{ fontSize: "0.85rem" }}
            >
              KOD: {modalData.malzemeKodu} | TÜR: {modalData.malzemeTurAdi} | MENŞEİ: {modalData.mensei}
            </span>
          </div>
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={closeModal}
          >
            ✕ Kapat
          </button>
        </div>

        <div className="metric-card mb-4 d-inline-block px-4 py-2">
          <span
            style={{
              fontSize: "0.72rem",
              color: "#a1a1aa",
              textTransform: "uppercase",
            }}
          >
            Anlık Net Stok
          </span>
          <h4
            className="m-0 mt-1 font-mono fw-bold"
            style={{
              color: modalData.mevcutMiktar < 0 ? "#ef4444" : "#10b981",
            }}
          >
            {modalData.mevcutMiktar} Adet
          </h4>
        </div>

        <h5 className="text-dark mb-3" style={{ fontSize: "1rem" }}>
          Hareket Geçmişi
        </h5>
        <div className="table-responsive">
          <table className="table table-striped table-sm w-100">
            <thead>
              <tr>
                <th style={{ color: "#a1a1aa" }}>HAREKET ID</th>
                <th style={{ color: "#a1a1aa" }}>TARİH</th>
                <th style={{ color: "#a1a1aa" }}>İŞLEM TÜRÜ</th>
                <th style={{ color: "#a1a1aa" }}>OPER SİCİL</th>
                <th style={{ color: "#aaa1a1" }}>İŞLEM TARİHİ</th>
                <th className="text-end" style={{ color: "#a1a1aa" }}>
                  MİKTAR
                </th>
              </tr>
            </thead>
            <tbody>
              {modalData.hareketler && modalData.hareketler.length > 0 ? (
                modalData.hareketler.map((h) => {
                  const isNegative =
                    h.hareketTuru === "SATIS" || h.hareketTuru === "TUKETIM";
                  const prefix = isNegative ? "-" : "+";
                  const quantityColor = isNegative ? "#ef4444" : "#10b981";
                  const tarihFormatli = new Date(h.hareketTarihi).toLocaleString("tr-TR");

                  return (
                    <tr key={h.id}>
                      <td className="font-mono text-secondary">#{h.id}</td>
                      <td className="font-mono text-dark">{tarihFormatli}</td>
                      <td>
                        <span className="badge bg-secondary text-light">
                          {h.hareketTuru}
                        </span>
                      </td>
                      <td style={{ color: "#a1a1aa" }}>{h.oper || "-"}</td>
                      <td style={{ color: "#a1a1aa", fontSize: "0.85rem" }}>
                        {h.updatedAt ? new Date(h.updatedAt).toLocaleString("tr-TR") : "-"}
                      </td>
                      <td
                        className="text-end font-mono fw-bold"
                        style={{ color: quantityColor }}
                      >
                        {prefix}
                        {h.miktar}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan="6" className="text-center py-3 text-muted">
                    Bu malzemeye ait henüz stok hareketi bulunmuyor.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MalzemeListeDetayModal;

import React from "react";
import Button from "../atoms/Button";

const MalzemeTable = ({ malzemeler, onEdit, onDelete }) => {
  return (
    <div 
      className="table-responsive rounded p-1"
      style={{ 
        backgroundColor: "rgba(0,0,0,0.1)", 
        border: "1px solid rgba(255,255,255,0.05)",
        height: "400px",
        overflowY: "scroll" 
      }}
    >
      <table className="table table-striped w-100 m-0">
        <thead style={{ position: "sticky", top: 0, zIndex: 10, backgroundColor: "#1e1e2d" }}>
          <tr>
            <th style={{ width: "80px" }}>ID</th>
            <th>KODU</th>
            <th>ADI</th>
            <th>TÜRÜ</th>
            <th>MENŞEİ</th>
            <th>OPER SİCİL</th>
            <th>İŞLEM TARİHİ</th>
            <th className="text-end" style={{ minWidth: "140px" }}>İŞLEM</th>
          </tr>
        </thead>
        <tbody>
          {malzemeler.length > 0 ? (
            malzemeler.map((m) => (
              <tr key={m.id}>
                <td className="font-mono text-muted">#{m.id}</td>
                <td className="font-mono fw-bold text-dark">{m.malzemeKodu}</td>
                <td className="fw-semibold text-dark">{m.malzemeAdi}</td>
                <td>
                  <span className="badge-erp">{m.malzemeTurAdi || "-"}</span>
                </td>
                <td style={{ color: "var(--text-secondary)" }}>{m.mensei}</td>
                <td style={{ color: "var(--text-secondary)" }}>{m.oper || "-"}</td>
                <td style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
                  {m.updatedAt ? new Date(m.updatedAt).toLocaleString("tr-TR") : "-"}
                </td>
                <td className="text-end text-nowrap d-flex justify-content-end gap-2">
                  <Button variant="info" onClick={() => onEdit(m)}>Düzenle</Button>
                  <Button variant="danger" onClick={() => onDelete(m.id)}>Sil</Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8" className="text-center text-muted py-4">
                Arama kriterine uygun malzeme bulunamadı.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MalzemeTable;

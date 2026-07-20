import React from "react";
import Button from "../atoms/Button";

const HareketTable = ({ hareketler, onEdit, onDelete }) => {
  return (
    <div
      className="table-responsive rounded p-1"
      style={{
        backgroundColor: "rgba(0,0,0,0.1)",
        border: "1px solid rgba(255,255,255,0.05)",
        height: "400px",
        overflowY: "scroll",
      }}
    >
      <table className="table table-striped w-100 m-0">
        <thead style={{ position: "sticky", top: 0, zIndex: 10, backgroundColor: "#1e1e2d" }}>
          <tr>
            <th style={{ width: "80px" }}>ID</th>
            <th>MALZEME</th>
            <th>HAREKET</th>
            <th>TARİH</th>
            <th>OPER SİCİL</th>
            <th>İŞLEM TARİHİ</th>
            <th className="text-end">MİKTAR</th>
            <th className="text-end" style={{ minWidth: "140px" }}>İŞLEM</th>
          </tr>
        </thead>
        <tbody>
          {hareketler.length > 0 ? (
            hareketler.map((h) => {
              const isNegative = h.hareketTuru === "SATIS" || h.hareketTuru === "TUKETIM";
              const prefix = isNegative ? "-" : "+";
              const quantityColor = isNegative ? "var(--danger-accent)" : "var(--success-accent)";
              const tarihFormatli = new Date(h.hareketTarihi).toLocaleString("tr-TR");

              return (
                <tr key={h.id}>
                  <td className="font-mono text-muted">#{h.id}</td>
                  <td className="fw-semibold text-dark">
                    {h.malzeme?.malzemeAdi} ({h.malzeme?.malzemeKodu})
                  </td>
                  <td>
                    <span className="badge-erp">{h.hareketTuru}</span>
                  </td>
                  <td className="font-mono text-muted">{tarihFormatli}</td>
                  <td style={{ color: "var(--text-secondary)" }}>{h.oper || "-"}</td>
                  <td style={{ color: "var(--text-secondary)", fontSize: "0.85rem" }}>
                    {h.updatedAt ? new Date(h.updatedAt).toLocaleString("tr-TR") : "-"}
                  </td>
                  <td className="text-end font-mono fw-bold" style={{ color: quantityColor }}>
                    {prefix}{h.miktar}
                  </td>
                  <td className="text-end text-nowrap d-flex justify-content-end gap-2">
                    <Button variant="info" onClick={() => onEdit(h)}>Düzenle</Button>
                    <Button variant="danger" onClick={() => onDelete(h.id)}>Sil</Button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="8" className="text-center text-muted py-4">
                Arama veya sıralama kriterine uygun hareket bulunamadı.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default HareketTable;

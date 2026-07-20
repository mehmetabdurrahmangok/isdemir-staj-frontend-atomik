import React from "react";
import Button from "../atoms/Button";

const MalzemeDetayModal = ({ isOpen, onClose, veri }) => {
  if (!isOpen || !veri) return null;

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: "rgba(0,0,0,0.6)", zIndex: 9999,
      display: "flex", alignItems: "center", justifyContent: "center"
    }}>
      <div style={{
        backgroundColor: "#fff", padding: "24px", borderRadius: "12px",
        width: "90%", maxWidth: "450px", boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
      }}>
        <div className="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
          <h5 className="mb-0 text-primary fw-bold">
            📦 Malzeme Detayları
          </h5>
          <button type="button" className="btn-close" onClick={onClose} aria-label="Kapat"></button>
        </div>
        
        <div className="text-dark">
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted fw-semibold">Malzeme Kodu:</span>
            <span className="fw-bold text-primary">{veri.malzemeKodu || "-"}</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted fw-semibold">Malzeme Adı:</span>
            <span className="fw-bold">{veri.malzemeAdi || "-"}</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted fw-semibold">Türü:</span>
            <span className="badge bg-secondary text-white">{veri.malzemeTurAdi || "-"}</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted fw-semibold">Menşei:</span>
            <span className="fw-bold">{veri.mensei || "-"}</span>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted fw-semibold">Mevcut Stok:</span>
            <span className="fw-bold text-success fs-5">{veri.mevcutMiktar || 0}</span>
          </div>

          {/* Hareketler Listesi */}
          {veri.hareketler && veri.hareketler.length > 0 ? (
            <div className="mt-3">
              <h6 className="fw-bold mb-2 text-primary" style={{ fontSize: "0.9rem" }}>Geçmiş Hareketler:</h6>
              <div style={{ maxHeight: "150px", overflowY: "auto", border: "1px solid #dee2e6", borderRadius: "6px" }}>
                <table className="table table-sm table-striped table-hover mb-0" style={{ fontSize: "0.85rem" }}>
                  <thead className="table-light" style={{ position: "sticky", top: 0, zIndex: 1 }}>
                    <tr>
                      <th>Tarih</th>
                      <th>Tür</th>
                      <th className="text-end">Miktar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {veri.hareketler.map((h, i) => (
                      <tr key={i}>
                        <td>{new Date(h.hareketTarihi).toLocaleDateString("tr-TR")}</td>
                        <td>
                          <span className={`badge ${h.hareketTuru === 'GELEN' || h.hareketTuru === 'URETIM' ? 'bg-success' : 'bg-danger'}`}>
                            {h.hareketTuru}
                          </span>
                        </td>
                        <td className="text-end fw-bold">{h.miktar}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="alert alert-secondary py-2 mt-3 mb-0 text-center" style={{ fontSize: "0.85rem" }}>
              Bu malzemeye ait henüz bir hareket bulunmuyor.
            </div>
          )}
          
          <hr className="my-3" />
          <div className="small text-muted bg-light p-2 rounded">
            <div className="mb-1">
              <strong>İşlem Tarihi:</strong> {veri.updatedAt ? new Date(veri.updatedAt).toLocaleString("tr-TR") : "-"}
            </div>
            <div>
              <strong>Operatör (Kullanıcı):</strong> {veri.oper || "-"}
            </div>
          </div>
        </div>
        
        <div className="text-end mt-4">
          <Button variant="secondary" className="px-4" onClick={onClose}>
            Kapat
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MalzemeDetayModal;

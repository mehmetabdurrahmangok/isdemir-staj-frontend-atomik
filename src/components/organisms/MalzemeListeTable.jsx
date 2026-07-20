import React from "react";

const MalzemeListeTable = ({ filteredData, handleDetayClick, modalLoading }) => {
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
      <table className="table table-hover w-100 m-0">
        <thead
          style={{
            position: "sticky",
            top: 0,
            zIndex: 10,
            backgroundColor: "#121214",
          }}
        >
          <tr>
            <th style={{ width: "80px", color: "#a1a1aa" }}>ID</th>
            <th style={{ width: "130px", color: "#a1a1aa" }}>KOD</th>
            <th style={{ color: "#a1a1aa" }}>MALZEME TANIMI / ADI</th>
            <th style={{ width: "130px", color: "#a1a1aa" }}>TÜRÜ</th>
            <th style={{ width: "100px", color: "#a1a1aa" }}>MENŞEİ</th>
            <th style={{ width: "100px", color: "#a1a1aa" }}>OPER SİCİL</th>
            <th style={{ width: "120px", color: "#a1a1aa" }}>İŞLEM TARİHİ</th>
            <th className="text-end" style={{ width: "140px", color: "#a1a1aa" }}>
              ANLIK STOK
            </th>
            <th className="text-end" style={{ width: "120px", color: "#a1a1aa" }}>
              İŞLEM
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredData.length > 0 ? (
            filteredData.map((item) => {
              const mevcutMiktar = item.mevcutMiktar || 0;
              const quantityColor = mevcutMiktar < 0 ? "#ef4444" : "#10b981";
              const densityPercent = Math.min((Math.abs(mevcutMiktar) / 1000) * 100, 100);

              return (
                <tr key={item.id} className="align-middle">
                  <td className="font-mono text-secondary">#{item.id}</td>
                  <td className="font-mono fw-bold text-dark">{item.malzemeKodu || "-"}</td>
                  <td>
                    <div className="fw-semibold text-dark">
                      {item.malzemeAdi || "İsimsiz Malzeme"}
                    </div>
                  </td>
                  <td>
                    <span
                      style={{
                        background: "#eff6ff",
                        color: "#2563eb",
                        padding: "6px 12px",
                        borderRadius: "999px",
                        fontSize: "12px",
                        fontWeight: 600
                      }}
                    >
                      {item.malzemeTurAdi || "-"}
                    </span>
                  </td>
                  <td className="text-secondary">{item.mensei || "-"}</td>
                  <td style={{ color: "#a1a1aa" }}>{item.oper || "-"}</td>
                  <td style={{ color: "#a1a1aa", fontSize: "0.85rem" }}>
                    {item.updatedAt ? new Date(item.updatedAt).toLocaleString("tr-TR") : "-"}
                  </td>
                  <td className="text-end">
                    <div className="font-mono fw-bold mb-1" style={{ color: quantityColor }}>
                      {mevcutMiktar}
                    </div>
                    <div className="d-flex justify-content-end">
                      <div
                        style={{
                          width: "80px",
                          height: "6px",
                          backgroundColor: "rgba(255,255,255,0.1)",
                          borderRadius: "3px",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${densityPercent}%`,
                            backgroundColor: quantityColor,
                            transition: "width 0.3s ease",
                          }}
                        ></div>
                      </div>
                    </div>
                  </td>
                  <td className="text-end">
                    <button
                      className="btn btn-sm btn-outline-info py-0 px-2"
                      onClick={() => handleDetayClick(item.malzemeKodu)}
                      disabled={modalLoading}
                    >
                      Geçmişi İncele
                    </button>
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="9" className="text-center py-5 font-mono text-secondary">
                Arama kriterlerine uygun malzeme bulunamadı veya veritabanı boş.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MalzemeListeTable;

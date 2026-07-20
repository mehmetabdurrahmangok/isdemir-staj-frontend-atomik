import React from "react";
import Button from "../atoms/Button";

const TurAccordion = ({ turler, expandedIdx, setExpandedIdx, onEdit, onDelete, getFlowDetails }) => {
  return (
    <div 
      className="rounded p-2" 
      style={{ 
        backgroundColor: "rgba(0,0,0,0.1)", 
        border: "1px solid rgba(255,255,255,0.05)",
        height: "450px", 
        overflowY: "scroll" 
      }}
    >
      {turler.length > 0 ? (
        <ul className="list-unstyled m-0 d-flex flex-column gap-2">
          {turler.map((t) => {
            const details = getFlowDetails(t.malzemeTurAdi);
            const isExpanded = expandedIdx === t.id;
            
            return (
              <li key={t.id} className="rounded" style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", overflow: "hidden" }}>
                <div 
                  className="p-3 d-flex justify-content-between align-items-center cursor-pointer" 
                  onClick={() => setExpandedIdx(isExpanded ? null : t.id)}
                >
                  <div className="d-flex align-items-center gap-3">
                    <span className="badge-erp">{t.malzemeTurAdi ? t.malzemeTurAdi.toUpperCase() : "BİLİNMİYOR"}</span>
                    <span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>
                      <strong>İşlem:</strong> {t.oper || "-"} | <strong>Tarih:</strong> {t.updatedAt ? new Date(t.updatedAt).toLocaleString("tr-TR") : "-"}
                    </span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <span className="text-muted me-2" style={{ fontSize: "0.8rem" }}>
                      {isExpanded ? "▲" : "▼"}
                    </span>
                    <Button variant="info" onClick={(e) => { e.stopPropagation(); onEdit(t); }}>Düzenle</Button>
                    <Button variant="danger" onClick={(e) => { e.stopPropagation(); onDelete(t.id); }}>Sil</Button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="p-3 border-top border-secondary animate-fade-in" style={{ backgroundColor: "rgba(0,0,0,0.2)", borderColor: "rgba(255,255,255,0.05) !important" }}>
                    <div className="mb-2">
                      <strong className="text-dark d-block mb-1" style={{ fontSize: "0.75rem" }}>İSDEMİR'DE NELER ÜRETİLİR / NE İŞE YARAR?</strong>
                      <p className="m-0" style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{details.nelerYapilir}</p>
                    </div>
                    <div>
                      <strong className="text-dark d-block mb-1" style={{ fontSize: "0.75rem" }}>NEREDEN VE NASIL TEMİN EDİLİR?</strong>
                      <p className="m-0" style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>{details.neredenBulunur}</p>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="text-center p-4 text-muted" style={{ fontSize: "0.9rem" }}>
          Arama kriterine uygun malzeme türü bulunamadı.
        </div>
      )}
    </div>
  );
};

export default TurAccordion;

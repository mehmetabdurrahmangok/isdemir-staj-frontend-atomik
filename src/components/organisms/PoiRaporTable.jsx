import React from "react";

const PoiRaporTable = ({ reportData }) => {
  if (!reportData) {
    return (
      <div className="text-center py-5 text-secondary border border-secondary border-dashed rounded">
        Raporu görüntülemek ve Excel çıktısı almak için yukarıdan kriterleri belirleyip "Sorgula" butonuna basın.
      </div>
    );
  }

  return (
    <div
      className="table-responsive rounded p-1"
      style={{
        backgroundColor: "rgba(0,0,0,0.1)",
        border: "1px solid rgba(255,255,255,0.05)",
        maxHeight: "450px",
        overflowY: "auto",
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
            <th style={{ color: "#a1a1aa", textAlign: "left" }}>TARİH</th>
            {reportData.columns.map((col, idx) => (
              <th key={idx} style={{ color: "#a1a1aa", textAlign: "right" }}>
                {col.headerName.toUpperCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {reportData.rows.length > 0 ? (
            reportData.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                <td className="font-mono text-dark fw-semibold">{row.tarih}</td>
                {reportData.columns.map((col, cIdx) => (
                  <td key={cIdx} className="text-end font-mono text-dark">
                    {row.values[col.headerName] !== undefined ? row.values[col.headerName] : 0}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={reportData.columns.length + 1} className="text-center py-4 text-muted">
                Bu tarih aralığına uygun kayıt bulunamadı.
              </td>
            </tr>
          )}
        </tbody>
        {reportData.rows.length > 0 && (
          <tfoot style={{ position: "sticky", bottom: 0, backgroundColor: "#1e1e2d" }}>
            <tr className="fw-bold" style={{ borderTop: "2px solid rgba(255,255,255,0.1)" }}>
              <td className="text-dark">GENEL TOPLAM</td>
              {reportData.columns.map((col, cIdx) => (
                <td key={cIdx} className="text-end font-mono text-success">
                  {reportData.rowTotal[col.headerName] !== undefined ? reportData.rowTotal[col.headerName] : 0}
                </td>
              ))}
            </tr>
          </tfoot>
        )}
      </table>
    </div>
  );
};

export default PoiRaporTable;
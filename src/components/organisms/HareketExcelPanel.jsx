import React from "react";
import Button from "../atoms/Button";

const HareketExcelPanel = ({ 
  reportType, setReportType, 
  reportDate, setReportDate, 
  filterSearchInReport, setFilterSearchInReport, 
  searchQuery, onExport 
}) => {
  return (
    <div
      className="row g-3 mb-4 align-items-end border-top border-secondary pt-3"
      style={{ borderColor: "rgba(255,255,255,0.05) !important" }}
    >
      <div className="col-md-3">
        <label className="form-label text-dark-50">Log Rapor Türü</label>
        <select
          className="form-select mb-0"
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
        >
          <option value="cumulative">O Güne Kadar (Kümülatif Log)</option>
          <option value="daily">Sadece O Gün (Günlük Log)</option>
        </select>
      </div>
      <div className="col-md-3">
        <label className="form-label text-dark-50">Rapor Tarihi</label>
        <input
          type="date"
          className="form-control mb-0"
          value={reportDate}
          onChange={(e) => setReportDate(e.target.value)}
        />
      </div>
      <div className="col-md-3 d-flex align-items-center justify-content-center" style={{ height: "38px" }}>
        <div className="form-check form-switch mb-0">
          <input
            className="form-check-input"
            type="checkbox"
            id="filterSearchCheck"
            checked={filterSearchInReport}
            onChange={(e) => setFilterSearchInReport(e.target.checked)}
            style={{ cursor: "pointer" }}
          />
          <label
            className="form-check-label text-dark-50 ms-2"
            htmlFor="filterSearchCheck"
            style={{ fontSize: "0.82rem", cursor: "pointer" }}
          >
            Tablodaki Filtreyi Kullan ({searchQuery ? `"${searchQuery}"` : "Tümü"})
          </label>
        </div>
      </div>
      <div className="col-md-3">
        <button
          type="button"
          className="btn btn-outline-success w-100 mb-0 d-flex align-items-center justify-content-center gap-2"
          onClick={onExport}
          style={{ height: "38px", fontWeight: 600 }}
        >
          📊 Hareket Excelini İndir
        </button>
      </div>
    </div>
  );
};

export default HareketExcelPanel;

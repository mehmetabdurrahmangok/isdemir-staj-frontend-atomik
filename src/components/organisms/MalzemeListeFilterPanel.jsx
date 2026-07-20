import React from "react";

const MalzemeListeFilterPanel = ({ search, setSearch, selectedTur, setSelectedTur, data }) => {
  const categories = Array.from(new Set(data.map((item) => item.malzemeTurAdi).filter(Boolean)));

  return (
    <div className="row g-3 mb-4 align-items-end">
      <div className="col-md-6">
        <label className="form-label text-dark-50">Akıllı Arama</label>
        <input
          type="text"
          className="form-control mb-0"
          placeholder="Malzeme adı veya kod ile arayın..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <div className="col-md-6">
        <label className="form-label text-dark-50">Kategori Filtresi</label>
        <select
          className="select form-select mb-0"
          value={selectedTur}
          onChange={(e) => setSelectedTur(e.target.value)}
        >
          <option value="">TÜM KATEGORİLER</option>
          {categories.map((t, idx) => (
            <option key={idx} value={t}>
              {t.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default MalzemeListeFilterPanel;

import React from "react";
import Button from "../atoms/Button";
import Input from "../atoms/Input";
import Select from "../atoms/Select";

const PoiRaporForm = ({ 
  hareketTuru, setHareketTuru, 
  startDate, setStartDate, 
  endDate, setEndDate, 
  handleSorgula, handleExcelIndir, 
  loading, excelLoading, reportData 
}) => {
  
  return (
    <form
      onSubmit={handleSorgula}
      className="mb-5 p-4 rounded"
      style={{
        backgroundColor: "rgba(255,255,255,0.01)",
        border: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <div className="row g-3 align-items-end">
        <div className="col-md-3">
          <Select
            label="İŞLEM TÜRÜ"
            value={hareketTuru}
            onChange={(e) => setHareketTuru(e.target.value)}
            placeholder={null}
            options={[
              { value: "GELEN", label: "GELEN (ALINAN)" },
              { value: "URETIM", label: "ÜRETİM" },
              { value: "TUKETIM", label: "TÜKETİM" },
              { value: "SATIS", label: "SATIŞ (ÇIKAN)" }
            ]}
          />
        </div>

        <div className="col-md-3">
          <Input
            label="BAŞLANGIÇ TARİHİ"
            type="datetime-local"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required={true}
          />
        </div>

        <div className="col-md-3">
          <Input
            label="BİTİŞ TARİHİ"
            type="datetime-local"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required={true}
          />
        </div>

        <div className="col-md-3 d-flex gap-2 mb-3">
          <Button type="submit" className="w-50" disabled={loading}>
            {loading ? "Sorgulanıyor..." : "🔍 Sorgula"}
          </Button>
          <Button 
            type="button" 
            variant="success" 
            className="w-50" 
            onClick={handleExcelIndir} 
            disabled={excelLoading || !reportData}
          >
            {excelLoading ? "İndiriliyor..." : "📊 Excel (POI)"}
          </Button>
        </div>
      </div>
    </form>
  );
};

export default PoiRaporForm;
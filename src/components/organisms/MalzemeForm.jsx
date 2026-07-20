import React from "react";
import Input from "../atoms/Input";
import Select from "../atoms/Select";
import Button from "../atoms/Button";

const MalzemeForm = ({ formData, setFormData, onSubmit, turler, loading, editingId, onCancel }) => {
  return (
    <form
      onSubmit={onSubmit}
      className="mb-5 p-4 rounded"
      style={{ backgroundColor: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.04)" }}
    >
      <h4 className="mb-4 text-dark" style={{ fontSize: "0.9rem" }}>
        {editingId ? "[-] Malzeme Bilgilerini Güncelle" : "[+] Yeni Malzeme Tanımı"}
      </h4>
      
      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <Input 
            label="MALZEME ADI"
            value={formData.ad}
            onChange={(e) => setFormData({ ...formData, ad: e.target.value })}
            required={true}
          />
        </div>
        <div className="col-md-4">
          <Select 
            label="MALZEME TÜRÜ"
            value={formData.turId}
            onChange={(e) => setFormData({ ...formData, turId: e.target.value })}
            required={true}
            options={turler.map((t) => ({ value: t.id, label: t.malzemeTurAdi ? t.malzemeTurAdi.toUpperCase() : "BİLİNMEYEN TÜR" }))}
          />
        </div>
        <div className="col-md-4">
          <Select 
            label="MENŞEİ"
            value={formData.mensei}
            onChange={(e) => setFormData({ ...formData, mensei: e.target.value })}
            placeholder={null}
            options={[
              { value: "YERLI", label: "Yerli" },
              { value: "ITHAL", label: "İthal" }
            ]}
          />
        </div>
      </div>

      <div className="text-end d-flex justify-content-end gap-2 mt-2">
        {editingId && (
          <Button variant="secondary" onClick={onCancel}>
            İptal
          </Button>
        )}
        <Button type="submit" disabled={loading}>
          {loading ? "İşleniyor..." : (editingId ? "Güncelle" : "Sisteme Kaydet")}
        </Button>
      </div>
    </form>
  );
};

export default MalzemeForm;

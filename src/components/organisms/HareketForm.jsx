import React from "react";
import Button from "../atoms/Button";
import Input from "../atoms/Input";
import Select from "../atoms/Select";

const HareketForm = ({ formData, setFormData, onSubmit, malzemeler, loading, editingId, onCancel }) => {
  return (
    <form
      onSubmit={onSubmit}
      className="mb-5 p-4 rounded"
      style={{
        backgroundColor: "rgba(255,255,255,0.01)",
        border: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <h4 className="mb-4 text-dark" style={{ fontSize: "0.9rem" }}>
        {editingId ? "[-] Stok Hareketini Güncelle" : "[+] Yeni Stok Hareketi Tanımla"}
      </h4>
      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <Select
            label="MALZEME"
            value={formData.malzemeId}
            onChange={(e) => setFormData({ ...formData, malzemeId: e.target.value })}
            required={true}
            options={malzemeler.map(m => ({ value: m.id, label: `${m.malzemeAdi} (${m.malzemeKodu})` }))}
          />
        </div>
        <div className="col-md-4">
          <Select
            label="HAREKET TÜRÜ"
            value={formData.islem}
            onChange={(e) => setFormData({ ...formData, islem: e.target.value })}
            placeholder={null}
            options={[
              { value: "GELEN", label: "GELEN (ALINAN)" },
              { value: "URETIM", label: "ÜRETİM" },
              { value: "TUKETIM", label: "TÜKETİM" },
              { value: "SATIS", label: "SATIŞ (ÇIKAN)" }
            ]}
          />
        </div>
        <div className="col-md-4">
          <Input
            label="MİKTAR"
            type="number"
            value={formData.miktar}
            onChange={(e) => setFormData({ ...formData, miktar: e.target.value })}
            required={true}
          />
        </div>
      </div>
      <div className="text-end d-flex justify-content-end gap-2">
        {editingId && (
          <Button variant="secondary" onClick={onCancel}>
            İptal
          </Button>
        )}
        <Button type="submit" disabled={loading}>
          {loading ? "İşleniyor..." : editingId ? "Hareketi Güncelle" : "Hareketi Kaydet"}
        </Button>
      </div>
    </form>
  );
};

export default HareketForm;

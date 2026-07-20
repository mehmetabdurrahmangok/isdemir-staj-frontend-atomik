import React from "react";
import Input from "../atoms/Input";
import Button from "../atoms/Button";

const TurForm = ({ tur, setTur, onSubmit, loading, editingId, onCancel }) => {
  return (
    <form onSubmit={onSubmit}>
      <div className="mb-4">
        <Input
          label="Tür Adı"
          placeholder="Örn: SİNTER, KÖMÜR"
          value={tur}
          onChange={(e) => setTur(e.target.value)}
          required={true}
        />
      </div>
      <div className="d-flex gap-2">
        <Button type="submit" className="w-100" disabled={loading}>
          {loading ? "İşleniyor..." : (editingId ? "Güncelle" : "Tür Tanımını Ekle")}
        </Button>
        {editingId && (
          <Button variant="secondary" onClick={onCancel}>
            İptal
          </Button>
        )}
      </div>
    </form>
  );
};

export default TurForm;

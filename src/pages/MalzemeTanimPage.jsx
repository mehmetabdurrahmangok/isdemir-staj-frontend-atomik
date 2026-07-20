import React, { useState } from "react";
import api from "../api/axiosInstance";
import toast from "react-hot-toast";
import SearchBar from "../components/molecules/SearchBar";
import MalzemeForm from "../components/organisms/MalzemeForm";
import MalzemeTable from "../components/organisms/MalzemeTable";
import MalzemeDetayModal from "../components/organisms/MalzemeDetayModal";
import ConfirmModal from "../components/molecules/ConfirmModal";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const MalzemeTanimPage = () => {
  const queryClient = useQueryClient();

  const [formData, setFormData] = useState({
    ad: "",
    mensei: "YERLI",
    turId: "",
  });
  
  const [editingId, setEditingId] = useState(null);

  // Tablo Arama State'i
  const [searchQuery, setSearchQuery] = useState("");
  
  // Malzeme Detay Sorgulama State'leri
  const [detayKodu, setDetayKodu] = useState("");
  const [detayVeri, setDetayVeri] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Şık Onay (Confirm) Modalları State'leri
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const { data: turler = [] } = useQuery({
    queryKey: ['malzemeTurleri'],
    queryFn: async () => {
      const turRes = await api.get("/malzemeTurleri");
      return turRes.data || [];
    }
  });

  const { data: malzemeler = [] } = useQuery({
    queryKey: ['malzemeler'],
    queryFn: async () => {
      const malRes = await api.get("/malzemeler");
      return malRes.data || [];
    }
  });

  const saveMutation = useMutation({
    mutationFn: async (payload) => {
      if (editingId) {
        return await api.put(`/malzemeler/update/${editingId}`, payload);
      } else {
        return await api.post("/malzemeler/create", payload);
      }
    },
    onSuccess: () => {
      toast.success(editingId ? "Malzeme başarıyla güncellendi." : "Malzeme başarıyla eklendi.");
      handleCancelEdit();
      setIsConfirmOpen(false);
      queryClient.invalidateQueries({ queryKey: ['malzemeler'] });
    },
    onError: () => {
      setIsConfirmOpen(false);
      // Hata toast globalden atılıyor
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await api.delete(`/malzemeler/delete/${id}`);
    },
    onSuccess: () => {
      toast.success("Malzeme başarıyla silindi.");
      setDeleteConfirmId(null);
      queryClient.invalidateQueries({ queryKey: ['malzemeler'] });
    },
    onError: (error) => {
      setDeleteConfirmId(null);
      const status = error.response?.status;
      const errorMsg = error.response?.data?.message || "";
      if (status === 500 || status === 409 || errorMsg.toLowerCase().includes("constraint")) {
        toast.error("Hata: Bu malzeme silinemez çünkü kendisine bağlı stok hareketleri bulunmaktadır!");
      } else {
        toast.error("Silme işlemi başarısız oldu. Lütfen tekrar deneyin.");
      }
    }
  });

  const detayQuery = useMutation({
    mutationFn: async (kodu) => {
      const res = await api.get(`/malzemeler/detay/${kodu}`);
      return res.data;
    },
    onSuccess: (data) => {
      if (data) {
        setDetayVeri(data);
        setIsModalOpen(true);
        toast.success("Detaylar başarıyla getirildi.");
      } else {
        toast.error("Bu koda ait detay bulunamadı.");
      }
    },
    onError: (err) => {
      if (err.response && err.response.data && err.response.data.message) {
        toast.error(err.response.data.message);
      } else {
        toast.error("Aradığınız kod ile eşleşen bir malzeme bulunamadı!");
      }
    }
  });

  const handleDetayGetir = () => {
    if (!detayKodu.trim()) {
      toast.error("Lütfen bir malzeme kodu giriniz.");
      return;
    }
    setDetayVeri(null);
    detayQuery.mutate(detayKodu.trim());
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const isDuplicateName = malzemeler.some(
      (m) => m.malzemeAdi?.toLowerCase() === formData.ad.trim().toLowerCase() && m.id !== editingId
    );

    if (isDuplicateName) {
      toast.error("Hata: Bu malzeme adı sistemde zaten kullanılıyor! Lütfen farklı bir isim giriniz.");
      return;
    }

    setIsConfirmOpen(true);
  };

  const executeSave = () => {
    const userStr = localStorage.getItem("user");
    const currentUser = userStr ? JSON.parse(userStr) : null;
    const activeUser = currentUser?.oper || "SYSTEM";

    const payload = {
      malzemeKodu: null, 
      malzemeAdi: formData.ad,
      malzemeTurId: formData.turId ? Number(formData.turId) : null,
      mensei: formData.mensei,
      oper: activeUser,
    };

    saveMutation.mutate(payload);
  };

  const handleEditClick = (m) => {
    setFormData({
      ad: m.malzemeAdi || "",
      mensei: m.mensei || "YERLI",
      turId: m.malzemeTurId || "",
    });
    setEditingId(m.id);
  };

  const handleCancelEdit = () => {
    setFormData({ ad: "", mensei: "YERLI", turId: "" });
    setEditingId(null);
  };

  const handleDeleteClick = (id) => {
    if (!id) return;
    setDeleteConfirmId(id);
  };

  const executeDelete = () => {
    if (!deleteConfirmId) return;
    deleteMutation.mutate(deleteConfirmId);
  };

  const filteredMalzemeler = malzemeler.filter((m) => {
    const aranan = searchQuery.toLowerCase();
    const ad = m.malzemeAdi?.toLowerCase() || "";
    const kod = m.malzemeKodu?.toLowerCase() || "";
    const tur = m.malzemeTurAdi?.toLowerCase() || "";
    const mensei = m.mensei?.toLowerCase() || "";
    return ad.includes(aranan) || kod.includes(aranan) || tur.includes(aranan) || mensei.includes(aranan);
  });

  return (
    <div className="erp-container">
      <h2 className="erp-title">Malzeme Tanımlama Ekranı</h2>

      <MalzemeForm 
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        turler={turler}
        loading={saveMutation.isPending}
        editingId={editingId}
        onCancel={handleCancelEdit}
      />

      <div className="mb-4 p-3 rounded" style={{ backgroundColor: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.04)" }}>
        <h5 className="mb-3 text-dark" style={{ fontSize: "0.9rem" }}>🔍 Malzeme Detay Sorgulama</h5>
        <SearchBar 
          value={detayKodu}
          onChange={(e) => setDetayKodu(e.target.value)}
          onSearch={handleDetayGetir}
          placeholder="Malzeme kodu giriniz (Örn: MLZ001)..."
          buttonText="Detay Getir"
          isLoading={detayQuery.isPending}
        />
      </div>

      <div className="d-flex justify-content-between align-items-end mb-3">
        <h4 className="mb-0 text-dark" style={{ fontSize: "0.95rem" }}>
          Tanımlı Malzemeler Listesi
        </h4>
        <div style={{ width: "300px" }}>
          Ara:
          <input
            type="text"
            className="form-control form-control-sm mb-0"
            placeholder="Malzeme veya kod ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      
      <MalzemeTable 
        malzemeler={filteredMalzemeler}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />

      <MalzemeDetayModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        veri={detayVeri}
      />

      {/* Kaydetme/Güncelleme Şık Onay Modalı */}
      <ConfirmModal 
        isOpen={isConfirmOpen}
        title={editingId ? "Malzeme Güncelleme Onayı" : "Yeni Malzeme Kaydı Onayı"}
        message={editingId ? "Bu malzemenin bilgilerini güncelleyeceksiniz, devam etmek istiyor musunuz?" : `Sisteme '${formData.ad}' adında yeni bir malzeme tanımlamak üzeresiniz. Onaylıyor musunuz?`}
        onConfirm={executeSave}
        onCancel={() => setIsConfirmOpen(false)}
        confirmText="Evet, Onaylıyorum"
        cancelText="Vazgeç"
      />

      {/* Silme İşlemi Şık Onay Modalı */}
      <ConfirmModal 
        isOpen={deleteConfirmId !== null}
        title="Kritik İşlem: Malzeme Silme"
        message="Bu malzemeyi sistemden tamamen silmek üzeresiniz. Bu işlemin geri dönüşü yoktur ve malzemenin bağlı olduğu hareket logları varsa hata alabilirsiniz. Emin misiniz?"
        onConfirm={executeDelete}
        onCancel={() => setDeleteConfirmId(null)}
        confirmText={deleteMutation.isPending ? "Siliniyor..." : "Evet, Sil!"}
        cancelText="Vazgeç"
      />
    </div>
  );
};

export default MalzemeTanimPage;
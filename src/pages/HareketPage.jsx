import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../api/axiosInstance";
import toast from "react-hot-toast";
import HareketForm from "../components/organisms/HareketForm";
import HareketExcelPanel from "../components/organisms/HareketExcelPanel";
import HareketTable from "../components/organisms/HareketTable";
import Input from "../components/atoms/Input";
import Select from "../components/atoms/Select";
import ConfirmModal from "../components/molecules/ConfirmModal";

const HareketSayfasiPage = () => {
  const queryClient = useQueryClient();

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    malzemeId: "",
    islem: "GELEN",
    miktar: "",
  });

  const [reportDate, setReportDate] = useState(new Date().toISOString().split("T")[0]);
  const [reportType, setReportType] = useState("cumulative");
  const [filterSearchInReport, setFilterSearchInReport] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("tarih-azalan");

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const { data: malzemeler = [] } = useQuery({
    queryKey: ['malzemeler'],
    queryFn: async () => {
      const res = await api.get("/malzemeler");
      return res.data || [];
    }
  });

  const { data: hareketler = [] } = useQuery({
    queryKey: ['malzemeHareketleri'],
    queryFn: async () => {
      const res = await api.get("/malzemeHareketleri");
      return res.data || [];
    }
  });

  const saveMutation = useMutation({
    mutationFn: async (payload) => {
      if (editingId) {
        return await api.put(`/malzemeHareketleri/update/${editingId}`, payload);
      } else {
        return await api.post("/malzemeHareketleri/create", payload);
      }
    },
    onSuccess: () => {
      toast.success(editingId ? "Stok hareketi başarıyla güncellendi." : "Stok hareketi başarıyla işlendi.");
      handleCancelEdit();
      setIsConfirmOpen(false);
      queryClient.invalidateQueries({ queryKey: ['malzemeHareketleri'] });
    },
    onError: () => {
      toast.error("Hareket kaydedilirken hata oluştu.");
      setIsConfirmOpen(false);
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await api.delete(`/malzemeHareketleri/delete/${id}`);
    },
    onSuccess: () => {
      toast.success("Hareket başarıyla silindi.");
      setDeleteConfirmId(null);
      queryClient.invalidateQueries({ queryKey: ['malzemeHareketleri'] });
    },
    onError: () => {
      toast.error("Hareket silinemedi.");
      setDeleteConfirmId(null);
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Number(formData.miktar) <= 0) {
      toast.error("Hata: Miktar 0 veya negatif olamaz! Lütfen geçerli bir miktar giriniz.");
      return;
    }

    setIsConfirmOpen(true);
  };

  const executeSaveHareket = () => {
    const userStr = localStorage.getItem("user");
    const currentUser = userStr ? JSON.parse(userStr) : null;
    const activeUser = currentUser?.oper || "SYSTEM";

    const payload = {
      malzemeId: formData.malzemeId,
      hareketTuru: formData.islem,
      miktar: formData.miktar,
      hareketTarihi: new Date().toISOString(),
      oper: activeUser,
    };

    saveMutation.mutate(payload);
  };

  const handleEditClick = (h) => {
    setFormData({
      malzemeId: h.malzeme?.id || "",
      islem: h.hareketTuru,
      miktar: h.miktar,
    });
    setEditingId(h.id);
  };

  const handleCancelEdit = () => {
    setFormData({ malzemeId: "", islem: "GELEN", miktar: "" });
    setEditingId(null);
  };

  const handleDeleteClick = (id) => {
    setDeleteConfirmId(id);
  };

  const executeDeleteHareket = () => {
    if (!deleteConfirmId) return;
    deleteMutation.mutate(deleteConfirmId);
  };

  const handleExcelExport = () => {
    try {
      const filtrelenmisHareketler = hareketler.filter((h) => {
        const hareketTarihStr = h.hareketTarihi.split("T")[0];
        if (reportType === "cumulative") {
          return new Date(h.hareketTarihi) <= new Date(reportDate + "T23:59:59");
        } else {
          return hareketTarihStr === reportDate;
        }
      });

      let nihaiHareketler = filtrelenmisHareketler;
      if (filterSearchInReport && searchQuery) {
        const searchLower = searchQuery.toLowerCase();
        nihaiHareketler = filtrelenmisHareketler.filter((h) => {
          const ad = h.malzeme?.malzemeAdi?.toLowerCase() || "";
          const kod = h.malzeme?.malzemeKodu?.toLowerCase() || "";
          const tur = h.hareketTuru?.toLowerCase() || "";
          return ad.includes(searchLower) || kod.includes(searchLower) || tur.includes(searchLower);
        });
      }

      let csvContent = "Hareket ID;Malzeme Kodu;Malzeme Adi;Islem Turu;Islem Tarihi;Miktar\n";

      nihaiHareketler.forEach((h) => {
        const isNegative = h.hareketTuru === "SATIS" || h.hareketTuru === "TUKETIM";
        const miktarDegeri = isNegative ? `-${h.miktar}` : `+${h.miktar}`;
        const tarihFormatli = new Date(h.hareketTarihi).toLocaleString("tr-TR");
        csvContent += `${h.id};${h.malzeme?.malzemeKodu || "-"};${h.malzeme?.malzemeAdi || "-"};${h.hareketTuru};${tarihFormatli};${miktarDegeri}\n`;
      });

      const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      const dosyaEki = reportType === "cumulative" ? "KUMULATIF_LOGLAR" : "GUNLUK_LOGLAR";
      link.setAttribute("download", `Isdemir_${dosyaEki}_${reportDate}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Excel oluşturma hatası:", error);
      toast.error("Excel raporu oluşturulamadı.");
    }
  };

  const filteredHareketler = hareketler.filter((h) => {
    const searchLower = searchQuery.toLowerCase();
    const ad = h.malzeme?.malzemeAdi?.toLowerCase() || "";
    const kod = h.malzeme?.malzemeKodu?.toLowerCase() || "";
    const tur = h.hareketTuru?.toLowerCase() || "";
    return ad.includes(searchLower) || kod.includes(searchLower) || tur.includes(searchLower);
  });

  const sortedHareketler = [...filteredHareketler].sort((a, b) => {
    if (sortOption === "tarih-azalan") return new Date(b.hareketTarihi) - new Date(a.hareketTarihi);
    if (sortOption === "tarih-artan") return new Date(a.hareketTarihi) - new Date(b.hareketTarihi);
    if (sortOption === "miktar-azalan") return b.miktar - a.miktar;
    if (sortOption === "miktar-artan") return a.miktar - b.miktar;
    return 0;
  });

  const seciliMalzemeObj = malzemeler.find(m => m.id === Number(formData.malzemeId));
  const modalMalzemeAdi = seciliMalzemeObj ? seciliMalzemeObj.malzemeAdi : "Malzeme";

  return (
    <div className="erp-container">
      <h2 className="erp-title">Stok Hareket Yönetimi</h2>

      <HareketForm
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        malzemeler={malzemeler}
        loading={saveMutation.isPending}
        editingId={editingId}
        onCancel={handleCancelEdit}
      />

      <HareketExcelPanel
        reportType={reportType}
        setReportType={setReportType}
        reportDate={reportDate}
        setReportDate={setReportDate}
        filterSearchInReport={filterSearchInReport}
        setFilterSearchInReport={setFilterSearchInReport}
        searchQuery={searchQuery}
        onExport={handleExcelExport}
      />

      <div className="d-flex justify-content-between align-items-end mb-3">
        <h4 className="mb-0 text-black" style={{ fontSize: "0.95rem" }}>
          Son Stok Hareket Logları
        </h4>
        <div className="d-flex gap-2" style={{ width: "450px" }}>
          <Select
            className="form-select form-select-sm mb-0"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            placeholder={null}
            options={[
              { value: "tarih-azalan", label: "Tarih: En Yeni" },
              { value: "tarih-artan", label: "Tarih: En Eski" },
              { value: "miktar-azalan", label: "Miktar: En Yüksek" },
              { value: "miktar-artan", label: "Miktar: En Düşük" }
            ]}
          />
          <Input
            className="form-control form-control-sm mb-0 flex-grow-1"
            placeholder="Malzeme, kod veya işlem ara..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <HareketTable
        hareketler={sortedHareketler}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
      />

      <ConfirmModal 
        isOpen={isConfirmOpen}
        title={editingId ? "Stok Hareketi Güncelleme Onayı" : "Yeni Stok Hareketi Onayı"}
        message={editingId ? "Bu hareket logunu güncelleyeceksiniz, onaylıyor musunuz?" : `Sisteme '${modalMalzemeAdi}' için '${formData.miktar}' miktarında '${formData.islem}' hareketi eklemek üzeresiniz. Onaylıyor musunuz?`}
        onConfirm={executeSaveHareket}
        onCancel={() => setIsConfirmOpen(false)}
        confirmText="Evet, Onaylıyorum"
        cancelText="Vazgeç"
      />

      <ConfirmModal 
        isOpen={deleteConfirmId !== null}
        title="Kritik İşlem: Hareket Logu Silme"
        message="Bu stok hareket logunu (satırını) sistemden silmek üzeresiniz. Bu işlem ana malzeme kaydını etkilemez ancak stok raporlarında geçmiş miktar hatalarına sebep olabilir. Emin misiniz?"
        onConfirm={executeDeleteHareket}
        onCancel={() => setDeleteConfirmId(null)}
        confirmText={deleteMutation.isPending ? "Siliniyor..." : "Evet, Sil!"}
        cancelText="Vazgeç"
      />
    </div>
  );
};

export default HareketSayfasiPage;
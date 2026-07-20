import React, { useState } from "react";
import api from "../api/axiosInstance";
import toast from "react-hot-toast";
import TurForm from "../components/organisms/TurForm";
import TurAccordion from "../components/organisms/TurAccordion";
import Input from "../components/atoms/Input";
import ConfirmModal from "../components/molecules/ConfirmModal";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const TurTanimPage = () => {
  const queryClient = useQueryClient();

  const [tur, setTur] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [expandedIdx, setExpandedIdx] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const { data: turler = [] } = useQuery({
    queryKey: ['malzemeTurleri'],
    queryFn: async () => {
      const response = await api.get('/malzemeTurleri');
      return response.data || [];
    }
  });

  const saveMutation = useMutation({
    mutationFn: async (payload) => {
      if (editingId) {
        return await api.put(`/malzemeTurleri/update/${editingId}`, payload);
      } else {
        return await api.post("/malzemeTurleri/create", payload);
      }
    },
    onSuccess: () => {
      toast.success(editingId ? "Tür başarıyla güncellendi." : "Yeni tür başarıyla kaydedildi.");
      handleCancelEdit();
      setIsConfirmOpen(false);
      queryClient.invalidateQueries({ queryKey: ['malzemeTurleri'] });
    },
    onError: (error) => {
      setIsConfirmOpen(false);
      // Hata bildirimi global axiosInstance tarafından yapılıyor
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      return await api.delete(`/malzemeTurleri/delete/${id}`);
    },
    onSuccess: () => {
      toast.success("Tür silindi.");
      setDeleteConfirmId(null);
      queryClient.invalidateQueries({ queryKey: ['malzemeTurleri'] });
    },
    onError: (error) => {
      setDeleteConfirmId(null);
      // Hata bildirimi global axiosInstance tarafından yapılıyor
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tur.trim()) return;

    const isDuplicateTur = turler.some(
      (t) => t.malzemeTurAdi?.toLowerCase() === tur.trim().toLowerCase() && t.id !== editingId
    );

    if (isDuplicateTur) {
      toast.error("Hata: Bu tür adı sistemde zaten kullanılıyor! Lütfen farklı bir ad giriniz.");
      return;
    }

    setIsConfirmOpen(true);
  };

  const executeSaveTur = () => {
    const userStr = localStorage.getItem("user");
    const currentUser = userStr ? JSON.parse(userStr) : null;
    const activeUser = currentUser?.oper || "SYSTEM";

    saveMutation.mutate({
      malzemeTurAdi: tur,
      oper: activeUser,
    });
  };

  const executeDeleteTur = () => {
    if (!deleteConfirmId) return;
    deleteMutation.mutate(deleteConfirmId);
  };

  const handleEditClick = (item) => {
    setTur(item.malzemeTurAdi);
    setEditingId(item.id);
  };

  const handleCancelEdit = () => {
    setTur("");
    setEditingId(null);
  };

  const handleDeleteClick = (id) => {
    setDeleteConfirmId(id);
  };

  const FLOW_DETAILS = {
    cevher: { nelerYapilir: "Cevher, yüksek sıcaklıkta kok kömürü ve sinter ile reaksiyona sokularak ergimiş Sıvı Demir haline getirilir.", neredenBulunur: "Yerli kaynaklar ve ithal pelet cevherler harmanlanır." },
    kömür: { nelerYapilir: "Koklaşabilir kömürler kok bataryalarında havasız ortamda pişirilerek Kok Kömürü üretilir.", neredenBulunur: "Zonguldak taş kömürü havzası ve ithal kömürlerle karıştırılır." },
    sinter: { nelerYapilir: "Toz cevherler, kireçtaşı ve kok tozuyla harmanlanıp pişirilerek gözenekli sinter keki haline getirilir.", neredenBulunur: "İsdemir bünyesinde yer alan Sinter Tesislerinde üretilir." },
    toz: { nelerYapilir: "Demir ve çinko tozları toplanarak briket haline getirilir ve sinterleme sürecine geri beslenir.", neredenBulunur: "Baca gazı temizleme tesisleri ve toz toplama sistemlerinden sağlanır." }
  };

  const getIsdemirFlowDetails = (turAdi) => {
    if (!turAdi) return { nelerYapilir: "", neredenBulunur: "" };
    const matchedKey = Object.keys(FLOW_DETAILS).find(key => turAdi.toLowerCase().includes(key));
    return FLOW_DETAILS[matchedKey] || {
      nelerYapilir: "İkincil hammadde veya yardımcı malzeme olarak değerlendirilir.",
      neredenBulunur: "Tesis içi stok sahalarından veya yerli tedarikçilerden sağlanır."
    };
  };

  const filteredTurler = turler.filter((t) =>
    t.malzemeTurAdi && t.malzemeTurAdi.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="erp-container" style={{ maxWidth: "950px" }}>
      <h2 className="erp-title">Malzeme Tür Tanımlama</h2>

      <div className="row g-4">
        {/* SOL KOLON */}
        <div className="col-md-5 border-end border-secondary pe-4" style={{ borderColor: "rgba(255,255,255,0.08) !important" }}>
          <h4 className="mb-4 text-dark" style={{ fontSize: "0.95rem" }}>
            {editingId ? "[-] Tür Tanımını Güncelle" : "[+] Yeni Tür Tanımı"}
          </h4>
          <TurForm 
            tur={tur}
            setTur={setTur}
            onSubmit={handleSubmit}
            loading={saveMutation.isPending}
            editingId={editingId}
            onCancel={handleCancelEdit}
          />
        </div>

        {/* SAĞ KOLON */}
        <div className="col-md-7 ps-4">
          <h4 className="mb-3 text-dark" style={{ fontSize: "0.95rem" }}>
            Türler ve Akış Detayları
          </h4>
          
          <Input 
            placeholder="Türlerde ara... (Örn: Sinter)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          
          <TurAccordion 
            turler={filteredTurler}
            expandedIdx={expandedIdx}
            setExpandedIdx={setExpandedIdx}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
            getFlowDetails={getIsdemirFlowDetails}
          />
        </div>
      </div>

      {/* Kaydetme/Güncelleme Şık Onay Modalı */}
      <ConfirmModal 
        isOpen={isConfirmOpen}
        title={editingId ? "Kategori Güncelleme Onayı" : "Yeni Kategori Ekleme Onayı"}
        message={editingId ? "Bu kategorinin adını güncelleyeceksiniz, onaylıyor musunuz?" : `Sisteme '${tur}' adında yeni bir kategori eklemek üzeresiniz. Onaylıyor musunuz?`}
        onConfirm={executeSaveTur}
        onCancel={() => setIsConfirmOpen(false)}
        confirmText="Evet, Onaylıyorum"
        cancelText="Vazgeç"
      />

      {/* Silme İşlemi Şık Onay Modalı */}
      <ConfirmModal 
        isOpen={deleteConfirmId !== null}
        title="Kritik İşlem: Kategori Silme"
        message="Bu kategoriyi sistemden kalıcı olarak sileceksiniz. Kategoriye bağlı malzemeler varsa sistem hata verebilir. Silmek istediğinize emin misiniz?"
        onConfirm={executeDeleteTur}
        onCancel={() => setDeleteConfirmId(null)}
        confirmText={deleteMutation.isPending ? "Siliniyor..." : "Evet, Sil!"}
        cancelText="Vazgeç"
      />
    </div>
  );
};

export default TurTanimPage;

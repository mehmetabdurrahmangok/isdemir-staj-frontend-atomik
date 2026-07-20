import React, { useState, useEffect } from "react";
import api from "../api/axiosInstance";
import toast from "react-hot-toast";
import { useQuery } from "@tanstack/react-query"; // useQuery: veri çekme işlemlerini kolaylaştırır.
  // ve çekilen veriyi ön bellekte tutar

import MalzemeListeHeader from "../components/organisms/MalzemeListeHeader";
import MalzemeListeFilterPanel from "../components/organisms/MalzemeListeFilterPanel";
import MalzemeListeExcelPanel from "../components/organisms/MalzemeListeExcelPanel";
import MalzemeListeTable from "../components/organisms/MalzemeListeTable";
import MalzemeListeDetayModal from "../components/organisms/MalzemeListeDetayModal";

const MalzemeListePage = () => {
  const [search, setSearch] = useState("");
  const [selectedTur, setSelectedTur] = useState("");

  const [modalData, setModalData] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  
  const [reportDate, setReportDate] = useState(new Date().toISOString().split("T")[0]);
  const [reportType, setReportType] = useState("cumulative");
  const [filterCategoryInReport, setFilterCategoryInReport] = useState(false);


  const {data = [], isLoading: loading, isError: isOffline} = useQuery({
    queryKey: ['malzemeler'],
    queryFn: async () => {
      const response = await api.get('/malzemeler');
      return response.data || [];
    },
    // deneme sayısıs
    retry: 1,
  });

  const handleDetayClick = async (malzemeKodu) => {
    setModalLoading(true);
    try {
      const response = await api.get(`/malzemeler/detay/${malzemeKodu}`);
      if (response.data) setModalData(response.data);
    } catch (error) {
      // Hata bildirimi global axiosInstance tarafından yapılıyor
    } finally {
      setModalLoading(false);
    }
  };

  const closeModal = () => setModalData(null);

  const handleExcelExport = async () => {
    try {
      setModalLoading(true);
      const response = await api.get("/malzemeHareketleri");
      const hareketler = response.data;

      const raporVerileri = data.map((m) => {
        const mHareketleri = hareketler.filter((h) => {
          const ayniMalzeme = h.malzeme.id === m.id;
          const hareketTarihStr = h.hareketTarihi.split("T")[0];
          
          if (reportType === "cumulative") {
            return ayniMalzeme && new Date(h.hareketTarihi) <= new Date(reportDate + "T23:59:59");
          } else {
            return ayniMalzeme && hareketTarihStr === reportDate;
          }
        });

        let miktarToplami = 0;
        mHareketleri.forEach((h) => {
          const miktar = h.miktar || 0;
          if (h.hareketTuru === "GELEN" || h.hareketTuru === "URETIM") miktarToplami += miktar;
          else if (h.hareketTuru === "SATIS" || h.hareketTuru === "TUKETIM") miktarToplami -= miktar;
        });

        return {
          id: m.id, malzemeKodu: m.malzemeKodu, malzemeAdi: m.malzemeAdi,
          malzemeTurAdi: m.malzemeTurAdi, mensei: m.mensei, stokMiktari: miktarToplami
        };
      }).filter((row) => {
        if (reportType === "daily") return row.stokMiktari !== 0;
        return true;
      });

      let nihaiTabloVerileri = raporVerileri;
      if (filterCategoryInReport && selectedTur) {
        nihaiTabloVerileri = raporVerileri.filter((row) => row.malzemeTurAdi === selectedTur);
      }

      const miktarKolonBasligi = reportType === "cumulative" ? "Stok Bakiyesi" : "Gunluk Net Degisim";
      let csvContent = `ID;Malzeme Kodu;Malzeme Tanimi;Malzeme Turu;Mensei;${miktarKolonBasligi}\n`;
      nihaiTabloVerileri.forEach((row) => {
        csvContent += `${row.id};${row.malzemeKodu};${row.malzemeAdi};${row.malzemeTurAdi};${row.mensei};${row.stokMiktari}\n`;
      });

      const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      
      const dosyaEki = reportType === "cumulative" ? "KUMULATIF_OZET" : "GUNLUK_HAREKET";
      link.setAttribute("download", `Isdemir_${dosyaEki}_${reportDate}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Excel oluşturma hatası:", error);
      toast.error("Excel raporu oluşturulamadı.");
    } finally {
      setModalLoading(false);
    }
  };

  const filteredData = data.filter((item) => {
    const matchesSearch = search === "" || 
      (item.malzemeAdi || "").toLowerCase().includes(search.toLowerCase()) || 
      (item.malzemeKodu || "").toLowerCase().includes(search.toLowerCase());
    const matchesTur = selectedTur === "" || item.malzemeTurAdi === selectedTur;
    return matchesSearch && matchesTur;
  });

  const totalFlows = data.length;
  const activeKinds = Array.from(new Set(data.map((item) => item.malzemeTurAdi).filter(Boolean))).length;

  if (loading) {
    return (
      <div className="erp-container d-flex justify-content-center align-items-center" style={{ minHeight: "400px" }}>
        <div className="text-center">
          <div className="spinner-border text-light mb-3" role="status"></div>
          <h4 className="text-black">Lütfen bekleyin...</h4>
        </div>
      </div>
    );
  }

  return (
    <div className="erp-container">
      <MalzemeListeHeader 
        isOffline={isOffline} 
        totalFlows={totalFlows} 
        activeKinds={activeKinds} 
      />

      <MalzemeListeFilterPanel 
        search={search} setSearch={setSearch}
        selectedTur={selectedTur} setSelectedTur={setSelectedTur}
        data={data}
      />

      <MalzemeListeExcelPanel 
        reportType={reportType} setReportType={setReportType}
        reportDate={reportDate} setReportDate={setReportDate}
        filterCategoryInReport={filterCategoryInReport} setFilterCategoryInReport={setFilterCategoryInReport}
        selectedTur={selectedTur} handleExcelExport={handleExcelExport} modalLoading={modalLoading}
      />

      <MalzemeListeTable 
        filteredData={filteredData} 
        handleDetayClick={handleDetayClick} 
        modalLoading={modalLoading} 
      />

      <MalzemeListeDetayModal 
        modalData={modalData} 
        closeModal={closeModal} 
      />
    </div>
  );
};

export default MalzemeListePage;

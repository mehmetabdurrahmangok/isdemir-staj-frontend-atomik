import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import api from "../api/axiosInstance";
import toast from "react-hot-toast";
import PoiRaporForm from "../components/organisms/PoiRaporForm";
import PoiRaporTable from "../components/organisms/PoiRaporTable";

const PoiRaporPage = () => {
  const defaultStartDate = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().slice(0, 16);
  const defaultEndDate = new Date().toISOString().slice(0, 16);

  const [hareketTuru, setHareketTuru] = useState("GELEN");
  const [startDate, setStartDate] = useState(defaultStartDate);
  const [endDate, setEndDate] = useState(defaultEndDate);

  const [reportData, setReportData] = useState(null);

  const sorgulaMutation = useMutation({
    mutationFn: async ({ tur, start, end }) => {
      const response = await api.get("/reports/pivot", {
        params: { hareketTuru: tur, startDate: start, endDate: end },
      });
      return response.data;
    },
    onSuccess: (data) => {
      if (data) {
        setReportData(data);
        toast.success("Rapor başarıyla güncellendi.");
      }
    },
    onError: (error) => {
      console.error("Pivot veri çekme hatası:", error);
      toast.error("Rapor verileri çekilemedi.");
    }
  });

  const excelMutation = useMutation({
    mutationFn: async ({ tur, start, end }) => {
      const response = await api.get("/reports/pivot/excel", {
        params: { hareketTuru: tur, startDate: start, endDate: end },
        responseType: "blob",
      });
      return response.data;
    },
    onSuccess: (blobData) => {
      const blob = new Blob([blobData], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `Isdemir_Pivot_Raporu_${hareketTuru}.xlsx`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success("Excel Raporu (POI) başarıyla indirildi.");
    },
    onError: (error) => {
      console.error("Excel indirme hatası:", error);
      toast.error("Excel dosyası indirilemedi.");
    }
  });

  const handleSorgula = (e) => {
    e.preventDefault();
    const formattedStart = startDate + ":00";
    const formattedEnd = endDate + ":00";
    sorgulaMutation.mutate({ tur: hareketTuru, start: formattedStart, end: formattedEnd });
  };

  const handleExcelIndir = () => {
    const formattedStart = startDate + ":00";
    const formattedEnd = endDate + ":00";
    excelMutation.mutate({ tur: hareketTuru, start: formattedStart, end: formattedEnd });
  };

  return (
    <div className="erp-container">
      <div className="d-flex justify-content-between align-items-center border-bottom border-secondary pb-3 mb-4">
        <h2 className="m-0 text-dark" style={{ fontSize: "1.25rem", fontWeight: 700 }}>
          ■ APACHE POI DİNAMİK PİVOT RAPORU
        </h2>
      </div>

      <PoiRaporForm 
        hareketTuru={hareketTuru} setHareketTuru={setHareketTuru}
        startDate={startDate} setStartDate={setStartDate}
        endDate={endDate} setEndDate={setEndDate}
        handleSorgula={handleSorgula}
        handleExcelIndir={handleExcelIndir}
        loading={sorgulaMutation.isPending} 
        excelLoading={excelMutation.isPending}
        reportData={reportData}
      />

      <PoiRaporTable reportData={reportData} />
    </div>
  );
};

export default PoiRaporPage;
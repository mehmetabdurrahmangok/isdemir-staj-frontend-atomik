import React from "react";
import Button from "../atoms/Button";

const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel, confirmText = "Evet, Onaylıyorum", cancelText = "İptal" }) => {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.6)",
        backdropFilter: "blur(4px)",
        zIndex: 1060,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        className="card shadow-lg animate-fade-in p-4 text-center"
        style={{
          width: "400px",
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          border: "none"
        }}
      >
        <div 
          className="mb-3 d-flex justify-content-center align-items-center mx-auto" 
          style={{ width: "60px", height: "60px", backgroundColor: "#fef3c7", borderRadius: "50%" }}
        >
          <span style={{ fontSize: "1.8rem" }}>⚠️</span>
        </div>
        <h4 className="fw-bold text-dark mb-2" style={{ fontSize: "1.2rem" }}>{title}</h4>
        <p className="text-muted mb-4" style={{ fontSize: "0.9rem" }}>{message}</p>
        
        <div className="d-flex gap-2 justify-content-center">
          <Button variant="secondary" onClick={onCancel} className="w-50">
            {cancelText}
          </Button>
          <Button variant="success" onClick={onConfirm} className="w-50 fw-bold">
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;

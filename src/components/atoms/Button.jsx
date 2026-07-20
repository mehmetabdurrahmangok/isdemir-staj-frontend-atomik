import React from "react";

const Button = ({ children, onClick, type = "button", variant = "primary", disabled = false, className = "", style = {} }) => {
  // Variant'a göre class ataması
  const getVariantClass = () => {
    switch (variant) {
      case "secondary":
        return "btn btn-secondary-erp";
      case "danger":
        return "btn btn-sm btn-outline-danger py-0 px-2";
      case "info":
        return "btn btn-sm btn-outline-info py-0 px-2";
      case "primary-outline":
        return "btn btn-sm btn-outline-primary text-nowrap";
      default:
        return "btn"; // Varsayılan primary (Sisteme Kaydet vs.)
    }
  };

  return (
    <button
      type={type}
      className={`${getVariantClass()} ${className}`}
      onClick={onClick}
      disabled={disabled}
      style={style}
    >
      {children}
    </button>
  );
};

export default Button;

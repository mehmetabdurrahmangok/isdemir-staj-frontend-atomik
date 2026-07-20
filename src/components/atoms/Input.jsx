import React from "react";

const Input = ({ label, value, onChange, placeholder = "", type = "text", required = false, className = "form-control" }) => {
  return (
    <div className="mb-3 w-100">
      {label && <label className="form-label">{label}</label>}
      <input
        type={type}
        className={className}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
      />
    </div>
  );
};

export default Input;

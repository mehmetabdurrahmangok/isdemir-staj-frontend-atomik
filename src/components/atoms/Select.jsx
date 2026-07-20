import React from "react";

const Select = ({ label, value, onChange, options, required = false, className = "form-select", placeholder = "Seçiniz..." }) => {
  return (
    <div className="mb-3 w-100">
      {label && <label className="form-label">{label}</label>}
      <select className={className} value={value} onChange={onChange} required={required}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;

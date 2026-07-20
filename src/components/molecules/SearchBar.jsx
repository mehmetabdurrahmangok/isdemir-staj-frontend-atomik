import React from "react";
import Input from "../atoms/Input";
import Button from "../atoms/Button";

const SearchBar = ({ value, onChange, onSearch, placeholder = "Ara...", buttonText = "Detay Getir", isLoading = false }) => {
  return (
    <div className="d-flex gap-2 align-items-center mb-2" style={{ maxWidth: "400px" }}>
      <div style={{ flex: 1, marginBottom: "-1rem" }}>
        <Input 
          value={value} 
          onChange={onChange} 
          placeholder={placeholder} 
          className="form-control form-control-sm"
        />
      </div>
      {onSearch && (
        <Button 
          variant="primary-outline" 
          onClick={onSearch} 
          disabled={isLoading}
        >
          {isLoading ? "Sorgulanıyor..." : buttonText}
        </Button>
      )}
    </div>
  );
};

export default SearchBar;

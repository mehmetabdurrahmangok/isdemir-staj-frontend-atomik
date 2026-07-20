import React from "react";

const MetricCard = ({ title, value, subtitle }) => {
  return (
    <div className="metric-card">
      <span
        style={{
          fontSize: "0.72rem",
          color: "#606060",
          fontWeight: 500,
          textTransform: "uppercase",
          letterSpacing: "0.5px",
        }}
      >
        {title}
      </span>
      <h3
        className="m-0 mt-2 font-mono fw-bold"
        style={{
          fontSize: "1.8rem",
          color: "#707070",
        }}
      >
        {value}
      </h3>
      <span style={{ fontSize: "0.68rem", color: "#606060", fontWeight: 600 }}>
        {subtitle}
      </span>
    </div>
  );
};

export default MetricCard;

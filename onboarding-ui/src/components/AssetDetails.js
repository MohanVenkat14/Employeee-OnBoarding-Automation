import React from "react";
import "./styles.css";

const AssetDetails = ({ record }) => {
  if (!record) {
    return (
      <div className="details">
        <h3>Asset Details</h3>
        <p style={{ color: "#6b7280" }}>Select an asset</p>
      </div>
    );
  }

  return (
    <div className="details">
      <h3>Asset Details</h3>

      <p><b>Number:</b> {record.number}</p>
      <p><b>Asset Type:</b> {record.assetType}</p>
      <p><b>Assigned To:</b> {record.assignedTo}</p>
      <p><b>Request:</b> {record.request}</p>
      <p><b>Status:</b> {record.status}</p>
    </div>
  );
};

export default AssetDetails;
import React from "react";
import "./styles.css";

const OnboardingDetails = ({ record }) => {
  if (!record) {
    return (
      <div className="details">
        <h3>Employee Details</h3>
        <p style={{ color: "#6b7280" }}>Select a record</p>
      </div>
    );
  }

  return (
    <div className="details">
      <h3>Employee Details</h3>

      <p><b>Number:</b> {record.number}</p>
      <p><b>User ID:</b> {record.userId}</p>
      <p><b>First Name:</b> {record.firstName}</p>
      <p><b>Last Name:</b> {record.lastName}</p>
      <p><b>Department:</b> {record.department}</p>
      <p><b>Role:</b> {record.role}</p>
      <p><b>Email:</b> {record.email}</p>
      <p><b>Description:</b> {record.description}</p>
    </div>
  );
};

export default OnboardingDetails;
import React, { useEffect, useState } from "react";
import { getOnboardingRecords } from "../services/api";
import "./styles.css";

const OnboardingTable = ({ onSelect, selected }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await getOnboardingRecords();
      setData(res.data);
    } catch (error) {
      console.error("Error fetching onboarding data:", error);
    }
  };

  return (
    <div className="table-container">
      <h2>Onboarding Requests</h2>

      <table>
        <thead>
          <tr>
            <th>Number</th>
            <th>User ID</th>
            <th>First Name</th>
            <th>Last Name</th>
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((item, index) => (
              <tr
                key={index}
                onClick={() => onSelect(item)}
                className={
                  selected?.number === item.number ? "selected-row" : ""
                }
              >
                <td className="clickable">{item.number}</td>
                <td>{item.userId}</td>
                <td>{item.firstName}</td>
                <td>{item.lastName}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No data found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OnboardingTable;
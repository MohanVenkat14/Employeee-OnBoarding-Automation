import React, { useEffect, useState } from "react";
import { getAssets } from "../services/api";
import "./styles.css";

const AssetsTable = ({ onSelect, selected }) => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await getAssets();
    setData(res.data);
  };

  return (
    <div className="table-container">
      <h2>Assets</h2>

      <table>
        <thead>
          <tr>
            <th>Number</th>
            <th>Asset Type</th>
            <th>Assigned To</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item, index) => (
            <tr
              key={index}
              onClick={() => onSelect(item)}
              className={selected?.number === item.number ? "selected-row" : ""}
            >
              <td className="clickable">{item.number}</td>
              <td>{item.assetType}</td>
              <td>{item.assignedTo}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AssetsTable;
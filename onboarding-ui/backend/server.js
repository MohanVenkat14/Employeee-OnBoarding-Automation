const express = require("express");
const axios = require("axios");
const cors = require("cors");
const app = express();
app.use(cors());

// ⚠️ Move these to .env in real projects
const INSTANCE_URL = "https://dev182950.service-now.com";
const USERNAME = "admin";
const PASSWORD = "6WhfRFfFu9-@";

// Helper function → extract display_value safely
const getValue = (field) => {
  if (!field) return "";
  if (typeof field === "object") return field.display_value || "";
  return field;
};

app.get("/api/onboarding", async (req, res) => {
  try {
    const response = await axios.get(
      `${INSTANCE_URL}/api/now/table/u_new_employee_onboarding_request`,
      {
        auth: {
          username: USERNAME,
          password: PASSWORD,
        },
        params: {
          sysparm_display_value: true,
          sysparm_fields:
            "u_number,u_employee_user_id,u_employee_first_name,u_employee_last_name,u_employee_email,u_employee_department,u_employee_role,u_description",
          sysparm_limit: 20, // you can increase if needed
        },
      }
    );

    // ✅ Normalize data here (MAIN FIX)
    const cleanData = response.data.result.map((item) => ({
      number: getValue(item.u_number),
      userId: getValue(item.u_employee_user_id),
      firstName: getValue(item.u_employee_first_name),
      lastName: getValue(item.u_employee_last_name),
      email: getValue(item.u_employee_email),
      department: getValue(item.u_employee_department),
      role: getValue(item.u_employee_role),
      description: getValue(item.u_description),
    }));

    res.json(cleanData);
  } catch (error) {
    console.error("ServiceNow API Error:", error.message);
    res.status(500).json({
      error: "Failed to fetch onboarding records",
    });
  }
});

//assets added here
// Helper already exists → reuse getValue()

app.get("/api/assets", async (req, res) => {
  try {
    const response = await axios.get(
      `${INSTANCE_URL}/api/now/table/u_employee_asset`,
      {
        auth: {
          username: USERNAME,
          password: PASSWORD,
        },
        params: {
          sysparm_display_value: true,
          sysparm_fields:
            "u_number,u_asset_type,u_assigned_to_employee_name,u_request,u_status",
          sysparm_limit: 20,
        },
      }
    );

    // ✅ Normalize data
    const cleanData = response.data.result.map((item) => ({
      number: getValue(item.u_number),
      assetType: getValue(item.u_asset_type),
      assignedTo: getValue(item.u_assigned_to_employee_name),
      request: getValue(item.u_request),
      status: getValue(item.u_status),
    }));

    res.json(cleanData);
  } catch (error) {
    console.error("Asset API Error:", error.message);
    res.status(500).json({ error: "Failed to fetch assets" });
  }
});


// Health check (optional but useful)
app.get("/", (req, res) => {
  res.send("Backend running successfully 🚀");
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
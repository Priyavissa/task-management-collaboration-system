import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://127.0.0.1:8000/analytics/tasks", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((res) => {
        console.log(res.data);
        setData(res.data);
      })
      .catch((err) => {
        console.error("API Error:", err);
      });
  }, []);

  if (!data) return <p>Loading...</p>;

  // Pie chart data
  const pieData = [
    { name: "Completed", value: data.completed_tasks },
    { name: "Pending", value: data.pending_tasks },
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Analytics Dashboard</h2>

      {/* Summary */}
      <h3>Summary</h3>
      <p>Total: {data.total_tasks}</p>
      <p>Completed: {data.completed_tasks}</p>
      <p>Pending: {data.pending_tasks}</p>

      {/* Bar Chart */}
      <h3>Tasks per Project</h3>
      <BarChart width={600} height={300} data={data.tasks_per_project}>
        <XAxis dataKey="project_id" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="count" fill="blue" />
      </BarChart>

      {/* Pie Chart */}
      <h3>Status Distribution</h3>
      <PieChart width={400} height={300}>
        <Pie
          data={pieData}
          dataKey="value"
          outerRadius={100}
          label
        >
          <Cell fill="green" />
          <Cell fill="orange" />
        </Pie>
        <Tooltip />
      </PieChart>
    </div>
  );
}

export default Analytics;
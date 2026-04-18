import { useEffect, useState } from "react";
import API from "../services/api";

function AssignedTasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchAssigned = async () => {
      const res = await API.get("/tasks/assigned");
      setTasks(res.data);
    };
    fetchAssigned();
  }, []);

  return (
    <div>
      <h2>Assigned Tasks</h2>
      {tasks.map((t) => (
        <div key={t.id}>
          <h4>{t.title}</h4>
          <p>{t.description}</p>
          <p>Status: {t.status}</p>
        </div>
      ))}
    </div>
  );
}

export default AssignedTasks;
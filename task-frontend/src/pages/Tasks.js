import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

function Tasks() {
  const { projectId } = useParams();

  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [status, setStatus] = useState("Pending");
  const [dueDate, setDueDate] = useState("");
  const [assignedUser, setAssignedUser] = useState("");

  const getTasks = async () => {
    const res = await API.get(`/tasks/${projectId}`);
    console.log(res.data);
    setTasks(res.data);
  };

  const getUsers = async () => {
    const res = await API.get("/users/");
    setUsers(res.data);
  };

  useEffect(() => {
    getTasks();
    getUsers();
  }, [projectId]);

  // CREATE + ASSIGN
  const createTask = async () => {
    try {
      const res = await API.post("/tasks/", {
        project_id: parseInt(projectId),
        title,
        description: desc,
        status,
        due_date: dueDate,
      });

      const taskId = res.data.id;

      if (assignedUser !== "") {
        await API.post(
          `/tasks/${taskId}/assign?user_id=${assignedUser}`
        );
      }

      alert("Task created & assigned");

      await getTasks(); 

      setTitle("");
      setDesc("");
      setStatus("Pending");
      setDueDate("");
      setAssignedUser("");

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Task Board</h2>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <select
        value={assignedUser}
        onChange={(e) => setAssignedUser(e.target.value)}
      >
        <option value="">Assign User</option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>
            {u.email}
          </option>
        ))}
      </select>

      <button onClick={createTask}>Create Task</button>

      <hr />

      {tasks.map((t) => (
        <div key={t.id}>
          <h4>{t.title}</h4>
          <p>{t.description}</p>
          <p>Status: {t.status}</p>
          <p>Due: {t.due_date}</p>

          {/* IMPORTANT */}
          <p>
            Assigned To: {t.assigned_to ? String(t.assignes_to) : "Not Assigned"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default Tasks;
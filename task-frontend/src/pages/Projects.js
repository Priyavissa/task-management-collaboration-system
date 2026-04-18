import { useEffect, useState } from "react";
import API from "../services/api";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [editId, setEditId] = useState(null);

  // GET projects
  const getProjects = async () => {
    try {
      const res = await API.get("/projects");
      setProjects(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getProjects();
  }, []);

  // CREATE
  const createProject = async () => {
    try {
      await API.post("/projects", {
        project_name: name,
        description: desc,
      });

      alert("Project created");
      setName("");
      setDesc("");
      getProjects();
    } catch (err) {
      console.log(err);
    }
  };

  // UPDATE
  const updateProject = async () => {
    try {
      await API.put(`/projects/${editId}`, {
        project_name: name,
        description: desc,
      });

      alert("Project updated");
      setEditId(null);
      setName("");
      setDesc("");
      getProjects();
    } catch (err) {
      console.log(err);
    }
  };

  // DELETE
  const deleteProject = async (id) => {
    try {
      await API.delete(`/projects/${id}`);
      alert("Deleted");
      getProjects();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      <h2>Projects Dashboard</h2>

      {/* INPUTS */}
      <input
        placeholder="Project Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Description"
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
      />

      {/* CREATE / UPDATE */}
      {editId ? (
        <button onClick={updateProject}>Update Project</button>
      ) : (
        <button onClick={createProject}>Create Project</button>
      )}

      <hr />

      {/* LIST */}
      {projects.map((p) => (
        <div key={p.id}>
          <h4>{p.project_name}</h4>
          <p>{p.description}</p>

          {/* EDIT */}
          <button
            onClick={() => {
              setEditId(p.id);
              setName(p.project_name);
              setDesc(p.description);
            }}
          >
            Edit
          </button>

          {/* DELETE */}
          <button onClick={() => deleteProject(p.id)}>Delete</button>

          {/* OPEN TASKS */}
          <button
            onClick={() =>
              (window.location.href = `/tasks/${p.id}`)
            }
          >
            Open Tasks
          </button>
        </div>
      ))}
    </div>
  );
}

export default Projects;
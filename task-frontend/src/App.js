import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import AssignedTasks from "./pages/AssignedTasks";
import Analytics from "./pages/Analytics";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/tasks/:projectId" element={<Tasks/>} />
        <Route path="/assigned" element={<AssignedTasks />} />
        <Route path="/analytics" element={<Analytics />} />
        
    </Routes>
    </BrowserRouter>
  );
}

export default App;
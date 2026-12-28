import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import "../styles/Dashboard.css";
import "../styles/Projects.css";
import { Plus, Folder, Search, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Projects() {

    const [showForm, setShowForm] = useState(false);
    const [projectName, setProjectName] = useState("");
    const [description, setDescription] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const [projects, setProjects] = useState([]);
    const [search, setSearch] = useState("");
    const [listError, setListError] = useState("");

    const navigate = useNavigate();

    // Get all projects
    const fetchProjects = async () => {
        setListError("");

        try {
            const response = await axios.get(
                "http://localhost:8000/projects",
                {
                    withCredentials: true
                }
            );

            setProjects(response.data);

        } catch (err) {
            setListError("Failed to load projects");
        }
    };

    // Load projects when page opens
    useEffect(() => {
        fetchProjects();
    }, []);

    // Search projects
    const filteredProjects = projects.filter((project) =>
        project.name.toLowerCase().includes(search.toLowerCase())
    );

    // Create project
    const handleCreateProject = async () => {
        setError("");

        if (projectName.trim() === "") {
            setError("Please enter project name");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                "http://localhost:8000/projects",
                {
                    name: projectName,
                    description: description
                },
                {
                    withCredentials: true
                }
            );

            console.log(response.data);

            alert("Project created successfully");

            setProjectName("");
            setDescription("");
            setShowForm(false);

            fetchProjects();

        } catch (err) {
            setError(
                typeof err.response?.data?.detail === "string"
                    ? err.response.data.detail
                    : "Failed to create project"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <Navbar />

            <div className="dashboard-layout">
                <Sidebar />

                <div className="dashboard-content">

                    <div className="projects-header">
                        <h1>Projects</h1>

                        <button
                            className="create-project-btn"
                            onClick={() => setShowForm(true)}
                        >
                            <Plus size={20} />
                            Create Project
                        </button>
                    </div>

                    {/* Search Projects */}

                    <div className="project-search">
                        <Search size={20} />

                        <input
                            type="text"
                            placeholder="Search projects..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    {/* Display Projects */}

                    {listError && (
                        <p className="error-message">{listError}</p>
                    )}

                    <div className="projects-grid">

                        {!listError && filteredProjects.length === 0 && (
                            <p>No projects found</p>
                        )}

                        {filteredProjects.map((project) => (
                            <div
                                className="project-card"
                                key={project.project_id}
                            >
                                <div className="project-card-header">
                                    <Folder size={28} />
                                    <h3>{project.name}</h3>
                                </div>

                                <p>{project.description}</p>

                                <small>{project.project_id}</small>

                                <button
                                    className="view-project-btn"
                                    onClick={() =>
                                        navigate(`/projects/${project.project_id}`)
                                    }
                                >
                                    View Project
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        ))}

                    </div>

                    {/* Create Project Form */}

                    {showForm && (
                        <div className="project-modal">
                            <div className="project-form">
                                <h2>Create Project</h2>

                                <label>Project Name</label>

                                <input
                                    type="text"
                                    placeholder="Enter project name"
                                    value={projectName}
                                    onChange={(e) => setProjectName(e.target.value)}
                                />

                                <label>Description</label>

                                <textarea
                                    placeholder="Enter project description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />

                                {error && (
                                    <p className="error-message">{error}</p>
                                )}

                                <div className="form-buttons">

                                    <button
                                        onClick={() => setShowForm(false)}
                                        disabled={loading}
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={handleCreateProject}
                                        disabled={loading}
                                    >
                                        {loading ? "Creating..." : "Create Project"}
                                    </button>

                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>
        </div>
    );
}

export default Projects;
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import "../styles/Dashboard.css";

function Projects() {
    return (
        <div>
            <Navbar />
            <div className="dashboard-layout">
                <Sidebar />
                <div className="dashboard-content">
                    <h1>Projects</h1>
                </div>
            </div>
        </div>
    );
}

export default Projects;
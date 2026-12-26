import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import "../styles/Dashboard.css";

function AIAssistant() {
    return (
        <div>
            <Navbar />

            <div className="dashboard-layout">
                <Sidebar />

                <div className="dashboard-content">
                    <h1>AI Assistant</h1>
                </div>
            </div>
        </div>
    );
}

export default AIAssistant;
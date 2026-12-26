import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import "../styles/Dashboard.css";
import SummaryCards from "../components/dashboard/SummaryCards";
import RecentExecutions from "../components/dashboard/RecentExecutions";

function Dashboard() {
    return (
        <div>
            <Navbar />

            <div className="dashboard-layout">
                <Sidebar />

                <div className="dashboard-content">
                    <h1>Dashboard</h1>
                    <p>Welcome to AI Performance Studio</p>

                    <SummaryCards />
                    <RecentExecutions />
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
import "../../styles/SummaryCards.css";
import { Folder, FileCode, PlayCircle, FileText } from "lucide-react";

function SummaryCards() {
    return (
        <div className="summary-cards">

            <div className="summary-card">
                <Folder size={24} />
                <h3>Total Projects</h3>
                <h2>0</h2>
            </div>

            <div className="summary-card">
                <FileCode size={24} />
                <h3>Total Scripts</h3>
                <h2>0</h2>
            </div>

            <div className="summary-card">
                <PlayCircle size={24} />
                <h3>Total Executions</h3>
                <h2>0</h2>
            </div>

            <div className="summary-card">
                <FileText size={24} />
                <h3>Total Reports</h3>
                <h2>0</h2>
            </div>

        </div>
    );
}

export default SummaryCards;
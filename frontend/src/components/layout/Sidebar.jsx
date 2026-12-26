import {
    LayoutDashboard,
    Folder,
    PlayCircle,
    Bot,
    Users,
    Settings
} from "lucide-react";

import "../../styles/Sidebar.css";
import { NavLink } from "react-router-dom";

function Sidebar() {
    return (
        <aside className="sidebar">
            <ul>
                <li>
                    <NavLink to="/dashboard">
                        <LayoutDashboard size={20} /> Dashboard
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/projects">
                        <Folder size={20} /> Projects
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/executions">
                        <PlayCircle size={20} /> Executions
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/ai-assistant">
                        <Bot size={20} /> AI Assistant
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/user-management">
                        <Users size={20} /> User Management
                    </NavLink>
                </li>

                <li>
                    <NavLink to="/settings">
                        <Settings size={20} /> Settings
                    </NavLink>
                </li>
            </ul>
        </aside>
    );
}

export default Sidebar;
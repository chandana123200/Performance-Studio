import "../../styles/Navbar.css";
import { Bell, CircleUser } from "lucide-react";

function Navbar() {
    return (
        <nav className="navbar">
            <h2>AI Performance Studio</h2>
            <div className="navbar-right">
                <Bell size={22} />
                <CircleUser size={24} />
                <span>Admin</span>
            </div>
        </nav>
    );
}

export default Navbar;
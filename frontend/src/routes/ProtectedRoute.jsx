import { useState, useEffect } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";

function ProtectedRoute({ children, requiredRole }) {

    const [isAuthenticated, setIsAuthenticated] = useState(null);
    const [role, setRole] = useState("");

    useEffect(() => {
        axios.get("http://localhost:8000/me", {
            withCredentials: true
        })
            .then((response) => {
                setIsAuthenticated(true);
                setRole(response.data.role);
            })
            .catch(() => {
                setIsAuthenticated(false);
            });
    }, []);

    if (isAuthenticated === null) {
        return <p>Loading...</p>;
    }

    if (isAuthenticated === false) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && role !== requiredRole) {
        return <Navigate to="/dashboard" replace />;
    }

    return children;
}

export default ProtectedRoute;
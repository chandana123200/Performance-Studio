import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Projects from "../pages/Projects";
import ProjectDetails from "../pages/ProjectDetails";
import ExecutionHistory from "../pages/ExecutionHistory";
import AIAssistant from "../pages/AIAssistant";
import UserManagement from "../pages/UserManagement";
import Settings from "../pages/Settings";
import ProtectedRoute from "./ProtectedRoute";

function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/dashboard" element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                } />

                <Route path="/projects" element={
                    <ProtectedRoute>
                        <Projects />
                    </ProtectedRoute>
                } />

                <Route path="/projects/:projectId" element={
                    <ProtectedRoute>
                        <ProjectDetails />
                    </ProtectedRoute>
                } />

                <Route path="/executions" element={
                    <ProtectedRoute>
                        <ExecutionHistory />
                    </ProtectedRoute>
                } />

                <Route path="/ai-assistant" element={
                    <ProtectedRoute>
                        <AIAssistant />
                    </ProtectedRoute>
                } />

                <Route path="/user-management" element={
                    <ProtectedRoute requiredRole="admin">
                        <UserManagement />
                    </ProtectedRoute>
                } />

                <Route path="/settings" element={
                    <ProtectedRoute>
                        <Settings />
                    </ProtectedRoute>
                } />

            </Routes>
        </BrowserRouter>
    );
}

export default AppRoutes;
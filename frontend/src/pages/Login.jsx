import "../styles/Login.css";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [loginError, setLoginError] = useState("");

    const handleLogin = async (e) => {

        e.preventDefault();

        setEmailError("");
        setPasswordError("");
        setLoginError("");

        if (email.trim() === "") {
            setEmailError("Please enter your email");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setEmailError("Please enter a valid email");
            return;
        }

        if (password === "") {
            setPasswordError("Please enter your password");
            return;
        }

        try {

            const response = await axios.post(
                "http://localhost:8000/login",
                {
                    email: email.trim(),
                    password: password
                },
                {
                    withCredentials: true
                }
            );

            alert(response.data.message);

            navigate("/dashboard");

        } catch (error) {

            setLoginError(
                error.response?.data?.detail ||
                "Login failed. Please try again."
            );
        }
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <h1>AI Performance Studio</h1>

                <h2>Login</h2>

                <form
                    className="login-form"
                    onSubmit={handleLogin}
                    noValidate
                >

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    {emailError && (
                        <p className="error-message">
                            {emailError}
                        </p>
                    )}

                    <label>Password</label>

                    <div className="password-wrapper">

                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <span
                            className="password-icon"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff /> : <Eye />}
                        </span>

                    </div>

                    {passwordError && (
                        <p className="error-message">
                            {passwordError}
                        </p>
                    )}

                    {loginError && (
                        <p className="error-message">
                            {loginError}
                        </p>
                    )}

                    <button type="submit">
                        Login
                    </button>

                </form>

                <p className="login-register-link">
                    Don't have an account?
                    {" "}
                    <Link to="/register">Register</Link>
                </p>

            </div>

        </div>
    );
}

export default Login;
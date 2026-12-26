import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import "../styles/Register.css";

export default function Register() {

    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
            setError("Please fill all required fields.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Please enter a valid email.");
            return;
        }

        if (!passwordRegex.test(password)) {
            setError(
                "Password must contain uppercase, lowercase, number and special character (8-16 characters)."
            );
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            const response = await axios.post(
                "http://127.0.0.1:8000/register",
                {
                    full_name: fullName.trim(),
                    email: email.trim(),
                    password: password
                }
            );

            alert(response.data.message || "Registration successful!");

            navigate("/login");

        } catch (error) {
            const detail = error.response?.data?.detail;

            setError(
                typeof detail === "string"
                    ? detail
                    : "Registration failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-container">
            <div className="register-card">

                <h1>AI Performance Studio</h1>

                <h2>Create Account</h2>

                <form className="register-form"
                    onSubmit={handleSubmit}
                    noValidate>

                    <label htmlFor="fullName">Full Name</label>

                    <input
                        id="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                    />

                    <label htmlFor="email">Email Address</label>

                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label htmlFor="password">Password</label>

                    <div className="register-password-box">

                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            maxLength={16}
                        />

                        <button
                            type="button"
                            className="register-password-icon"
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <EyeOff /> : <Eye />}
                        </button>

                    </div>

                    <label htmlFor="confirmPassword">Confirm Password</label>

                    <div className="register-password-box">

                        <input
                            id="confirmPassword"
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />

                        <button
                            type="button"
                            className="register-password-icon"
                            aria-label={showConfirmPassword ? "Hide confirm password" : "Show confirm password"}
                            onClick={() =>
                                setShowConfirmPassword(!showConfirmPassword)
                            }
                        >
                            {showConfirmPassword ? <EyeOff /> : <Eye />}
                        </button>

                    </div>

                    {error && (
                        <p className="register-error" role="alert">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="register-button"
                        disabled={loading}
                    >
                        {loading ? "Registering..." : "Register"}
                    </button>

                </form>

                <p className="register-login-link">
                    Already have an account? <Link to="/login">Login</Link>
                </p>

            </div>
        </div>
    );
}
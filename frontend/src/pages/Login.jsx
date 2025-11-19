import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("http://localhost:5000/api/auth/login", {
                username,
                password
            });

            console.log("Response Data:", res.data);

            // Save data in localStorage
            localStorage.setItem("username", res.data.username);
            localStorage.setItem("token", res.data.token);

            console.log("Stored Username:", localStorage.getItem("username"));
            console.log("Stored Token:", localStorage.getItem("token"));

            alert("Login successful!");

            // Redirect to exams page
            navigate("/exams");

        } catch (err) {
            console.log("Login Error:", err);  // <-- Important for debugging

            const errorMessage =
                err.response?.data?.message ||
                "Something went wrong. Please try again.";

            alert(errorMessage);
        }
    };

    return (
        <div className="login-container">
            <div className="glass-effect">
                <h2>Login</h2>

                <form onSubmit={handleLogin}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">Login</button>

                    <a href="/auth/google">Sign In with Google</a>
                    <a href="#">Forgot password?</a>
                </form>

                <p>
                    New user?{" "}
                    <Link to="/register" className="register-link">
                        Register here
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;

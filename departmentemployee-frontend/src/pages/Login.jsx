import { useState } from "react";
import { loginUser } from "../services/authService";
import "./Login.css";

function Login({ onLogin, onRegister }) {

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await loginUser(form);

            setMessage(response.data.message);

            onLogin(form.email);

        } catch (error) {

            setMessage(
                error.response?.data?.message || "Login failed"
            );
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1>Welcome Back</h1>

                <p>Sign in to your account.</p>

                <form onSubmit={handleSubmit}>

                    <label>Email</label>

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Sign In
                    </button>

                </form>

                <p className="auth-message">{message}</p>

                <p>
                    Don't have an account?
                    <span onClick={onRegister}> Sign Up</span>
                </p>

            </div>

        </div>
    );
}

export default Login;
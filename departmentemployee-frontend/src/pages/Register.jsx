import { useState } from "react";
import { registerUser } from "../services/authService";
import "./Register.css";


function Register({ onLogin }) {

    const [form, setForm] = useState({
        email: "",
        password: "",
        confirmPassword: ""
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

        if (form.password !== form.confirmPassword) {
            setMessage("Passwords do not match");
            return;
        }

        try {
            const response = await registerUser(form);

            setMessage(response.data.message);

            setForm({
                email: "",
                password: "",
                confirmPassword: ""
            });

            setTimeout(() => {
                onLogin();
            }, 1000);

        } catch (error) {
            setMessage(
                error.response?.data?.message || "Registration failed"
            );
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1>Create Account</h1>
                <p>Register to manage departments and employees.</p>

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

                    <label>Confirm Password</label>
                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm password"
                        value={form.confirmPassword}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Create Account
                    </button>

                </form>

                <p className="auth-message">{message}</p>

                <p>
                    Already have an account?
                    <span onClick={onLogin}> Sign In</span>
                </p>

            </div>

        </div>
    );
}

export default Register;
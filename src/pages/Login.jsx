import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/authService";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [loginError, setLoginError] = useState("");
    const navigate = useNavigate();

    const validate = () => {
        let validationErrors = {};
        const emailRegex =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email.trim()) {
            validationErrors.email =
                "Email is required";
        }
        else if (!emailRegex.test(email)) {
            validationErrors.email =
                "Invalid email format";
        }
        if (!password.trim()) {
            validationErrors.password =
                "Password is required";
        }
        else if (password.length < 8) {
            validationErrors.password =
                "Password must be at least 8 characters";
        }
        setErrors(validationErrors);
        return Object.keys(validationErrors)
            .length === 0;
    };

   const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validate()) {
        return;
    }

    try {
        setLoading(true);
        setLoginError("");
        const response = await login(email, password);
        localStorage.setItem("token", response.token);
        navigate("/dashboard");

    } catch (error) {
        console.error(error);
        setLoginError("Invalid email or password");
    } finally {
        setLoading(false);
    }
};

    return (
        <div
            className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light" >
            <div
                className="card shadow-lg p-4"
                style={{
                    width: "450px",
                    borderRadius: "20px"
                }}
            >
                <div className="text-center mb-4">
                    <h2>
                        AI Career Assistant 🚀
                    </h2>
                    <p className="text-muted">
                        Build Skills. Get Hired.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">
                            Email Address
                        </label>
                        <input
                            type="email"
                            className={`form-control ${
                                errors.email
                                    ? "is-invalid"
                                    : ""
                            }`}
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                        />
                        <div className="invalid-feedback">
                            {errors.email}
                        </div>
                    </div>

                    <div className="mb-3">
                        <label className="form-label">
                            Password
                        </label>
                        <div className="input-group">
                            <input
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                className={`form-control ${
                                    errors.password
                                        ? "is-invalid"
                                        : ""
                                }`}
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                            />
                            <button
                                type="button"
                                className="btn btn-outline-secondary"
                                onClick={() =>
                                    setShowPassword(
                                        !showPassword
                                    )
                                }
                            >
                                {showPassword
                                    ? "Hide"
                                    : "Show"}
                            </button>
                        </div>

                        <div className="text-danger mt-1">
                            {errors.password}
                        </div>
                    </div>
                    {loginError && (
                        <div className="alert alert-danger">
                            {loginError}
                        </div>
                    )}
                    <button
                        className="btn btn-primary w-100"
                        type="submit"
                        disabled={loading}
                    >
                        {
                            loading
                                ? "Signing In..."
                                : "Sign In"
                        }
                    </button>
                </form>

                <div className="text-center mt-3">
                    <span>
                        New here?
                    </span>
                    {" "}
                    <Link to="/register">
                        Create Account
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Login;
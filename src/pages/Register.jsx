import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/authService";

function Register() {

    const [formData, setFormData] =
        useState({
            name: "",
            email: "",
            password: "",
            confirmPassword: ""
        });

    const [errors, setErrors] = useState({});
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [registerError, setRegisterError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const validate = () => {

        let validationErrors = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

        if (
            formData.name.trim().length < 3
        ) {

            validationErrors.name =
                "Name must be at least 3 characters";
        }

        if (
            !emailRegex.test(
                formData.email
            )
        ) {

            validationErrors.email =
                "Invalid email";
        }

        if (
            !passwordRegex.test(
                formData.password
            )
        ) {

            validationErrors.password =
                "Password must contain uppercase, lowercase and number";
        }

        if (
            formData.password !==
            formData.confirmPassword
        ) {

            validationErrors.confirmPassword =
                "Passwords do not match";
        }

        setErrors(validationErrors);

        return Object.keys(
            validationErrors
        ).length === 0;
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
        return;
    }
    try {
        setLoading(true);
        setRegisterError("");
        await register({
            name: formData.name,
            email: formData.email,
            password: formData.password
        });
        setSuccessMessage(
            "Registration successful 🎉 Redirecting to login..."
        );
        setTimeout(() => {
            navigate("/");
        }, 2000);
    } catch (error) {
        console.error(error);
        setRegisterError(
            "Registration failed. Please try again."
        );
    } finally {
        setLoading(false);
    }
};

    return (
        <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light">

            <div
                className="card shadow-lg p-4"
                style={{
                    width: "500px",
                    borderRadius: "20px"
                }}
            >

                <h2 className="text-center mb-4">
                    Create Account 🚀
                </h2>

                <form onSubmit={handleSubmit}>

                    <input
                        className="form-control mb-2"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                name:
                                    e.target.value
                            })
                        }
                    />

                    <div className="text-danger mb-2">
                        {errors.name}
                    </div>

                    <input
                        className="form-control mb-2"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                email:
                                    e.target.value
                            })
                        }
                    />

                    <div className="text-danger mb-2">
                        {errors.email}
                    </div>

                    <input
                        type="password"
                        className="form-control mb-2"
                        placeholder="Password"
                        value={formData.password}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                password:
                                    e.target.value
                            })
                        }
                    />

                    <div className="text-danger mb-2">
                        {errors.password}
                    </div>

                    <input
                        type="password"
                        className="form-control mb-2"
                        placeholder="Confirm Password"
                        value={
                            formData.confirmPassword
                        }
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                confirmPassword:
                                    e.target.value
                            })
                        }
                    />

                    <div className="text-danger mb-2">
                        {
                            errors.confirmPassword
                        }
                    </div>
                        {registerError && (
                            <div className="alert alert-danger ">
                                {registerError}
                            </div>
                        )}
                        {successMessage && (
                            <div className="alert alert-success ">
                                {successMessage}
                            </div>
                        )}
                    <button
                        className="btn btn-success w-100"
                        disabled={loading}
                    >
                        {
                            loading
                                ? "Creating Account..."
                                : "Register"
                        }
                    </button>

                </form>

                <div className="text-center mt-3">

                    <Link to="/">
                        Already have an account?
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default Register;
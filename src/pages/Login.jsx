/*import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {
    const navigate=useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const submit = async () => {
        try {

            const response = await loginUser({
                email,
                password
            });

            localStorage.setItem(
                "token",
                response.data.token
            );

            navigate("/dashboard");

            alert("Login Successful");

        } catch (error) {

            alert("Invalid Credentials");
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1 className="auth-title">
                    Login
                </h1>

                <input
                    type="email"
                    placeholder="Enter Email"
                    className="auth-input"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    className="auth-input"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <div className="forgot-password">
                    <Link to="/forgot-password">
                        Forgot Password?
                    </Link>
                </div>

                <button
                    className="auth-button"
                    onClick={submit}
                >
                    Login
                </button>

                <div className="register-link-container">
                    <p>
                        Don't have an account?{" "}
                        <Link
                            to="/register"
                            className="register-link"
                        >
                            Register
                        </Link>
                    </p>
                </div>

            </div>

        </div>
    );
}

export default Login;*/
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const submit = async () => {

        try {

            const response = await loginUser({
                email,
                password
            });

            localStorage.setItem(
                "token",
                response.data.token
            );

            localStorage.setItem("userId",response.data.userId);

            navigate("/dashboard");

        } catch {

            alert("Invalid Credentials");
        }
    };

    return (

        <div className="auth-page">

            <div className="auth-card">

                <div className="auth-logo">

                    🤖

                </div>

                <h1>AI ChatBot</h1>

                <p>
                    Welcome back! Login to continue.
                </p>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e)=>
                        setEmail(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e)=>
                        setPassword(e.target.value)
                    }
                />

                <div className="forgot-link">

                    <Link to="/forgot-password">

                        Forgot Password?

                    </Link>

                </div>

                <button onClick={submit}>

                    Login

                </button>

                <div className="bottom-link">

                    Don't have an account?

                    <Link to="/register">

                        Register

                    </Link>

                </div>

            </div>

        </div>

    );
}

export default Login;
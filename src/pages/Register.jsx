/*import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {

    const navigate=useNavigate();
    const [formData, setFormData] =
        useState({
            username: "",
            email: "",
            password: ""
        });

    const submit = async () => {

        try {

            await registerUser(formData);

            alert("Registration Successful");
            navigate("/");

        } catch (error) {

            alert("Registration Failed");
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1 className="auth-title">
                    Register
                </h1>

                <input
                    type="text"
                    placeholder="Enter Username"
                    className="auth-input"
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            username: e.target.value
                        })
                    }
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    className="auth-input"
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            email: e.target.value
                        })
                    }
                />

                <input
                    type="password"
                    placeholder="Enter Password"
                    className="auth-input"
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            password: e.target.value
                        })
                    }
                />

                <button
                    className="auth-button"
                    onClick={submit}
                >
                    Register
                </button>

                <div className="register-link-container">
                    <p>
                        Already have an account?{" "}
                        <Link
                            to="/"
                            className="register-link"
                        >
                            Login
                        </Link>
                    </p>
                </div>

            </div>

        </div>
    );
}

export default Register;*/

import { useState } from "react";
import { Link,useNavigate }
    from "react-router-dom";

import {
    registerUser
}
    from "../services/authService";

function Register(){

    const navigate =
        useNavigate();

    const [formData,
        setFormData] =
        useState({

            name:"",
            email:"",
            password:""

        });

    const submit =
        async ()=>{

            try{

                await registerUser(
                    formData
                );

                alert(
                    "Registration Successful"
                );

                navigate("/");

            }catch{

                alert(
                    "Registration Failed"
                );
            }
        };

    return(

        <div className="auth-page">

            <div className="auth-card">

                <div className="auth-logo">

                    🤖

                </div>

                <h1>

                    AI ChatBot

                </h1>

                <p>

                    Create Your Account

                </p>

                <input
                    type="text"
                    placeholder="Username"
                    onChange={(e)=>
                        setFormData({

                            ...formData,

                            name:
                            e.target.value

                        })}
                />

                <input
                    type="email"
                    placeholder="Email"
                    onChange={(e)=>
                        setFormData({

                            ...formData,

                            email:
                            e.target.value

                        })}
                />

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e)=>
                        setFormData({

                            ...formData,

                            password:
                            e.target.value

                        })}
                />

                <button
                    onClick={submit}
                >

                    Register

                </button>

                <div className="bottom-link">

                    Already have an account?

                    <Link to="/">

                        Login

                    </Link>

                </div>

            </div>

        </div>

    );
}

export default Register;
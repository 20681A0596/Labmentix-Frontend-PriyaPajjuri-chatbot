/*import DashboardLayout from "../layouts/DashboardLayout";
import { useState } from "react";

function Settings() {

    const [name, setName] =
        useState(
            localStorage.getItem("name") || ""
        );

    const [email, setEmail] =
        useState(
            localStorage.getItem("email") || ""
        );

    const saveSettings = () => {

        localStorage.setItem(
            "name",
            name
        );

        localStorage.setItem(
            "email",
            email
        );

        alert(
            "Settings Updated Successfully"
        );
    };

    return (

        <DashboardLayout>

            <div
                className="settings-page"
            >

                <div
                    className="settings-card"
                >

                    <h2>
                        Profile Settings
                    </h2>

                    <input
                        className="settings-input"
                        value={name}
                        placeholder="Username"
                        onChange={(e)=>
                            setName(
                                e.target.value
                            )
                        }
                    />

                    <input
                        className="settings-input"
                        value={email}
                        placeholder="Email"
                        onChange={(e)=>
                            setEmail(
                                e.target.value
                            )
                        }
                    />

                    <button
                        className=
                            "save-btn"

                        onClick={
                            saveSettings
                        }
                    >

                        Save Changes

                    </button>

                </div>

            </div>

        </DashboardLayout>

    );
}

export default Settings;*/
import { useState } from "react";
import {useNavigate} from "react-router-dom";

function Settings() {

    const [name, setName] =
        useState("Eshaa");

    const [email, setEmail] =
        useState("esha@gmail.com");

    const [darkMode, setDarkMode] =
        useState(false);

    const handleSave = () => {

        alert("Settings Saved Successfully");

        // API call here
    };

    const clearHistory = () => {

        const confirmDelete =
            window.confirm(
                "Clear all chat history?"
            );

        if (confirmDelete) {

            alert("History Cleared");

            // Call API
        }
    };


        const navigate = useNavigate();

        const logout = () => {

            localStorage.clear();

            navigate("/login");
        };

    return (

        <div className="settings-container">

            <div className="settings-card">

                <h2>
                    👤 Profile Settings
                </h2>

                <label>
                    Name
                </label>

                <input
                    type="text"
                    value={name}
                    onChange={(e)=>
                        setName(
                            e.target.value
                        )
                    }
                />

                <label>
                    Email
                </label>

                <input
                    type="email"
                    value={email}
                    onChange={(e)=>
                        setEmail(
                            e.target.value
                        )
                    }
                />

                <label>
                    Theme
                </label>

                <div className="theme-container">

                    <label>

                        <input
                            type="radio"
                            checked={!darkMode}
                            onChange={() =>
                                setDarkMode(false)
                            }
                        />

                        Light

                    </label>

                    <label>

                        <input
                            type="radio"
                            checked={darkMode}
                            onChange={() =>
                                setDarkMode(true)
                            }
                        />

                        Dark

                    </label>

                </div>

                <button
                    className="history-btn"
                    onClick={clearHistory}
                >
                    🗑 Clear History
                </button>

                <button
                    className="password-btn"
                >
                    🔒 Change Password
                </button>

                <button
                    className="save-btn"
                    onClick={handleSave}
                >
                    Save Changes
                </button>

                <button
                    className="logout-btn"
                    onClick={logout}
                >
                    🚪 Logout
                </button>

            </div>

        </div>

    );
}

export default Settings;
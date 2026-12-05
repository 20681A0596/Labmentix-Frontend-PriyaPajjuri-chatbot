/*function Navbar() {

    return (
        <nav className="navbar">

            <h1>
                AI ChatBot
            </h1>

        </nav>
    );
}

export default Navbar;*/

import ThemeToggle from "./ThemeToggle";

function Navbar() {

    const username =
        localStorage.getItem("email");

    return (
        <div className="navbar">


            <h2>🤖 AI ChatBot</h2>

            <div className="navbar-right">

                <ThemeToggle />

                <div className="profile">

                    👤 {username}

                </div>

            </div>

        </div>
    );
}

export default Navbar;
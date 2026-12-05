import { Link } from "react-router-dom";

function Home() {

    return (
        <div className="home-container">

            <h1 className="home-title">
                AI ChatBot
            </h1>

            <p className="home-description">
                Chat with AI in real-time.
            </p>

            <div className="home-buttons">

                <Link
                    to="/login"
                    className="home-btn"
                >
                    Login
                </Link>

                <Link
                    to="/register"
                    className="home-btn"
                >
                    Register
                </Link>

            </div>

        </div>
    );
}

export default Home;
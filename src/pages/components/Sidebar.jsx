/*import {
    Link
} from "react-router-dom";

function Sidebar() {

    return (
        <div className="sidebar">

            <ul>

                <li>
                    <Link to="/dashboard">
                        Chat
                    </Link>
                </li>

                <li>
                    <Link to="/history">
                        History
                    </Link>
                </li>

                <li>
                    <Link to="/settings">
                        Settings
                    </Link>
                </li>

            </ul>

        </div>
    );
}

export default Sidebar;*/
import { Link } from "react-router-dom";
import {useNavigate} from "react-router-dom";

import NewChatButton from "./NewChatButton";

import RecentChats from "./RecentChats";

function Sidebar() {

    return (
        <div className="sidebar">

            <div className="logo">

                🤖 AI ChatBot

            </div>

            <NewChatButton />

            <ul>

                <li>
                    <Link to="/dashboard">
                        Chat
                    </Link>
                </li>

                <li>
                    <Link to="/history">
                        History
                    </Link>
                </li>

                <li>
                    <Link to="/settings">
                        Settings
                    </Link>
                </li>
                <li>
                    <Link to="/feedback">
                       Feedback
                    </Link>
                </li>
                <li>
                    <Link to="/admin">
                        Admin
                    </Link>
                </li>

            </ul>

            <RecentChats />

        </div>
    );
}

export default Sidebar;
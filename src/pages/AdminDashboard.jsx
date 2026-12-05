import DashboardLayout from "../layouts/DashboardLayout";
import { useEffect, useState } from "react";
import API from "../utils/api";
import {
    getDashboardStats,
    getAllUsers
} from "../services/adminService";

import feedback from "./Feedback.jsx";


function AdminDashboard() {

    useEffect(() => {

        loadFeedbackCount();

    }, []);

    const loadFeedbackCount = async () => {
        try
        {
            const response =
                await API.get(
                    "http://localhost:8080/api/feedback/count"
                );

            setFeedbackCount(response.data);

        }catch(error)
        {
            console.error("Error loading feedback count:",error);
        }



    };

    const [stats, setStats] =
        useState({
            totalUsers: 0,
            totalSessions: 0,
            totalMessages: 0,
            totalFeedbacks: 0
        });

    const [users, setUsers] =
        useState([]);

    useEffect(() => {

        loadDashboard();

    }, []);

    const loadDashboard =
        async () => {

            try {

                const statsResponse =
                    await getDashboardStats();

                setStats(
                    statsResponse.data
                );

                const usersResponse =
                    await getAllUsers();

                setUsers(
                    usersResponse.data
                );

            } catch (error) {

                console.log(error);
            }
        };

    return (

        <DashboardLayout>

            <div
                className="admin-container"
            >

                <h1>
                    Admin Dashboard
                </h1>

                {/* Cards */}

                <div
                    className="stats-grid"
                >

                    <div className="stats-card">

                        <h3>
                            Total Users
                        </h3>

                        <p>
                            {stats.totalUsers}
                        </p>

                    </div>

                    <div className="stats-card">

                        <h3>
                            Total Chats
                        </h3>

                        <p>
                            {stats.totalSessions}
                        </p>

                    </div>

                    <div className="stats-card">

                        <h3>
                            Total Messages
                        </h3>

                        <p>
                            {stats.totalMessages}
                        </p>

                    </div>

                    <div className="stats-card">

                        <h3>
                            Total Feedback
                        </h3>

                        <p>
                            {stats.totalFeedbacks}
                        </p>

                    </div>

                </div>





                {/* Users Table */}

                <div className="users-card">

                    <h2>
                        Recent Users
                    </h2>

                    <table>

                        <thead>

                        <tr>

                            <th>Name</th>

                            <th>Email</th>

                            <th>Role</th>

                        </tr>

                        </thead>

                        <tbody>

                        {

                            users.map(
                                (user) => (

                                    <tr
                                        key={
                                            user.id
                                        }
                                    >

                                        <td>
                                            {
                                                user.name
                                            }
                                        </td>

                                        <td>
                                            {
                                                user.email
                                            }
                                        </td>

                                        <td>
                                            {
                                                user.role
                                            }
                                        </td>

                                    </tr>

                                ))

                        }

                        </tbody>

                    </table>

                </div>

            </div>

        </DashboardLayout>

    );
}

export default AdminDashboard;
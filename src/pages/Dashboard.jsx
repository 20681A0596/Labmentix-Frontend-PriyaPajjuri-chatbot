


import DashboardLayout from "../layouts/DashboardLayout.jsx";
import ChatArea from "../components/ChatArea.jsx"

function Dashboard(){

    return(


            <div
                className=
                    "main-content">


                <DashboardLayout>
                <ChatArea/>
                </DashboardLayout>

            </div>


    );
}

export default Dashboard;
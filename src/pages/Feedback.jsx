import DashboardLayout from "../layouts/DashboardLayout";
import RatingModal from "../components/RatingModal";
import { useState } from "react";

function Feedback() {

    const [showModal,
        setShowModal] =
        useState(true);

    return (

        <DashboardLayout>

            <div
                className="feedback-page"
            >

                <h2>
                    Feedback Center
                </h2>

                <button
                    className="open-rating-btn"
                    onClick={() =>
                        setShowModal(true)
                    }
                >

                    Rate AI Response

                </button>

            </div>

            {

                showModal && (

                    <RatingModal
                        onClose={() =>
                            setShowModal(false)
                        }
                    />

                )

            }

        </DashboardLayout>

    );
}

export default Feedback;
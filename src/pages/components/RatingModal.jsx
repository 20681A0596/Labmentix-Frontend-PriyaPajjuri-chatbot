import { useState } from "react";

function RatingModal({ onClose }) {

    const [rating, setRating] =
        useState(0);

    const [comment, setComment] =
        useState("");
   /* const submitFeedback =
        async () => {

            try {

                await API.post(
                    "/feedback/submit",
                    {
                        userId:
                            localStorage.getItem(
                                "userId"
                            ),

                        rating,

                        comment
                    }
                );

                alert(
                    "Thank you for your feedback!"
                );

                onClose();

            } catch(error) {

                console.error(error);
            }
        };*/

    const submitFeedback = () =>
    {


        const feedback = {

            rating,

            comment
        };

        console.log(
            "Feedback Submitted:",
            feedback
        );

        alert(
            "Thank you for your feedback!"
        );

        onClose();
    };

    return (

        <div
            className="modal-overlay"
        >

            <div
                className="rating-modal"
            >

                <h2>
                    Rate this Response
                </h2>

                <div
                    className="stars"
                >

                    {

                        [1,2,3,4,5].map(
                            (star) => (

                                <span
                                    key={star}
                                    onClick={()=>
                                        setRating(star)
                                    }
                                    className={
                                        star <= rating
                                            ? "star active-star"
                                            : "star"
                                    }
                                >

                                    ⭐

                                </span>

                            ))

                    }

                </div>

                <textarea

                    className="feedback-text"

                    placeholder="Share your feedback..."

                    value={comment}

                    onChange={(e)=>
                        setComment(
                            e.target.value
                        )
                    }

                />

                <div
                    className="modal-actions"
                >

                    <button
                        className="cancel-btn"
                        onClick={onClose}
                    >

                        Cancel

                    </button>

                    <button
                        className="submit-btn"
                        onClick={submitFeedback}
                    >

                        Submit

                    </button>

                </div>

            </div>

        </div>

    );
}

export default RatingModal;
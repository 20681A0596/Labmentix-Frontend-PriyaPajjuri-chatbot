function ForgotPassword() {

    return (
        <div className="auth-container">

            <div className="auth-card">

                <h1 className="auth-title">
                    Forgot Password
                </h1>

                <input
                    type="email"
                    placeholder="Enter Email"
                    className="auth-input"
                />

                <button className="auth-button">
                    Send Reset Link
                </button>

            </div>

        </div>
    );
}

export default ForgotPassword;
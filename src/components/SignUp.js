
const SignUp = () => {
    return (
        <>
        
            <div className="signup">
                <div className="signup__container">
                    <h1 className="signup__title">Create Account</h1>
                    <form className="signup__form">
                        <div className="signup__field">
                            <label>Full Name</label>
                            <input type="text" placeholder="Enter your full name" />
                        </div>

                        <div className="signup__field">
                            <label>Username</label>
                            <input type="text" placeholder="Choose a username" />
                        </div>

                        <div className="signup__field">
                            <label>Instagram or TikTok Handle</label>
                            <input type="text" placeholder="@yourhandle" />
                        </div>

                        <div className="signup__field">
                            <label>Account Details (for payment)</label>
                            <input type="text" placeholder="Bank or wallet details" />
                        </div>

                        <div className="signup__field">
                            <label>Gender</label>
                            <select>
                                <option value="female">Female</option>
                            </select>
                        </div>

                        <div className="signup__field">
                            <label>Upload Verification Image</label>
                            <input type="file" accept="image/*" />
                        </div>

                        <button type="submit" className="signup__btn">Sign Up</button>
                        <button type="button" className="btn-secondary">Login</button>
                    </form>
                </div>
            </div>

        </>

    );
};

export default SignUp;

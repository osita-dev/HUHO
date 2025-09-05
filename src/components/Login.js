// Login.js
export default function Login() {
  return (
    <div className="overlay--login">
      <div className="modal--login">
        <h2 className="modal-title">Welcome Back</h2>
        <form className="form--login">
          <div className="form-group">
            <label>Username or Email</label>
            <input type="text" placeholder="Enter your username or email" />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" />
          </div>

          <button type="submit" className="btn-primary">Log In</button>
          <button type="button" className="btn-secondary">Sign Up</button>
        </form>
      </div>
    </div>
  );
}

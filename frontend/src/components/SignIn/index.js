import { Component } from "react";
import { Navigate } from "react-router-dom";
import { withNavigation } from "../withNavigation";
import "./index.css";

class SignIn extends Component {
  state = { username: "", password: "", active: false, redirect: false };

  onChangeInput = (e) => {
    this.setState({
      [e.target.name]: e.target.value,
      active: true
    });
  };



  onSubmitForm = (e) => {
    e.preventDefault();
    const { username, password } = this.state;

    if (!username || !password) {
      alert("Please fill in all fields.");
      return;
    }

    localStorage.setItem("loggedIn", "yes");
    this.props.navigate("/config"); // 👈 no reload now
  };
  render() {
    const { username, password, active, redirect } = this.state;

    if (redirect) return <Navigate to="/config" replace />;

    return (
      <div className="auth-page">
        <div className="auth-left"></div>

        <div className="auth-right">
          <div className="form-box">
            <h2>Stackguard</h2>
            <h2>Welcome to Stackguard</h2>
            <p className="subtitle">
              Secure your codebase with advanced secret scanning & security best practices
            </p>

            <form onSubmit={this.onSubmitForm}>
              <input
                type="text"
                name="username"
                value={username}
                placeholder="Enter username"
                onChange={this.onChangeInput}
                className={active ? "active-input" : ""}
              />

              <input
                type="password"
                name="password"
                value={password}
                placeholder="Enter password"
                onChange={this.onChangeInput}
                className={active ? "active-input" : ""}
              />

              <button type="submit" className={`btn ${active ? "active-btn" : ""}`}>
                Sign In
              </button>
              
            </form>

            <p className="signin-text">
              By continuing, you agree to our <span>terms of service</span> and{" "}
              <span>Privacy policy</span>
            </p>
          </div>
        </div>
      </div>
    );
  }
}

export default withNavigation(SignIn);

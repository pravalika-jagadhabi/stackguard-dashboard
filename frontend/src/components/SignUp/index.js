import { Component } from "react";
import "./index.css";
import { withNavigation } from "../withNavigation";

class SignUp extends Component {
  state = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    activeFields: {
      firstName: false,
      lastName: false,
      email: false,
      password: false,
      confirmPassword: false
    }
  };

  onChangeInput = (e) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      [name]: value,
      activeFields: {
        ...prevState.activeFields,
        [name]: value.trim() !== ""
      }
    }));
  };

handleSignIn = () => {
    this.props.navigate("/signin");
  };

  onSubmitForm = (e) => {
    e.preventDefault();
    const { password, confirmPassword } = this.state;

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Account created successfully! Please sign in.");
    this.props.navigate("/signin");
  };

  render() {
    const { firstName, lastName, email, password, confirmPassword } = this.state;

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
              <div className="name-row">
                <input
                  type="text"
                  name="firstName"
                  value={firstName}
                  placeholder="Enter first name"
                  onChange={this.onChangeInput}
                  className={this.state.activeFields.firstName ? "active-input" : ""}
                />

                <input
                  type="text"
                  name="lastName"
                  value={lastName}
                  placeholder="Enter last name"
                  onChange={this.onChangeInput}
                  className={this.state.activeFields.lastName ? "active-input" : ""}
                />
              </div>

              <input
                type="email"
                name="email"
                value={email}
                placeholder="Enter email ID"
                onChange={this.onChangeInput}
                className={this.state.activeFields.email ? "active-input" : ""}
              />

              <input
                type="password"
                name="password"
                value={password}
                placeholder="Enter password"
                onChange={this.onChangeInput}
                className={this.state.activeFields.password ? "active-input" : ""}
              />

              <input
                type="password"
                name="confirmPassword"
                value={confirmPassword}
                placeholder="Confirm password"
                onChange={this.onChangeInput}
                className={this.state.activeFields.confirmPassword ? "active-input" : ""}
              />

              <button
                type="submit"
                className={`btn ${
                  Object.values(this.state.activeFields).some(Boolean) ? "active-btn" : ""
                }`}
              >
                Create Account
              </button>
            </form>

            <p className="signin-text">
              Already have an account?
              <span
                onClick={this.handleSignIn}
                style={{ cursor: "pointer", color: "purple" }}
              >
                {" "}Sign in
              </span>
            </p>
          </div>
        </div>
      </div>
    );
  }
}

export default withNavigation(SignUp);

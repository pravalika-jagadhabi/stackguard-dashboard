import { Component } from "react";
import { Navigate } from "react-router-dom";
import { withNavigation } from "../withNavigation/index";
import "./index.css";

class Config extends Component {
  state = { key: "", active: false, redirect: false };

  onChangeInput = (e) => {
    this.setState({ key: e.target.value, active: true });
  };

onSubmitForm = (e) => {
  e.preventDefault();
  const { key } = this.state;

  if (key.length < 100 || key.length > 1000) {
    alert("Key must be between 100 and 1000 characters");
    return;
  }

  localStorage.setItem("publicKey", key);

  // 🔥 Navigate programmatically using HOC navigate
  this.props.navigate("/dashboard");
};


  render() {
    const { key, redirect } = this.state;
    if (redirect) return <Navigate to="/dashboard" replace />;

    return (
      <div className="auth-page">
        <div className="auth-left"></div>

        <div className="auth-right">
          <div className="form-box">
            <h2>Verify your public key</h2>
            <p className="subtitle">
              To get started provide your public key for verification
            </p>

            <form onSubmit={this.onSubmitForm}>
              <textarea
                placeholder="Enter your public key"
                rows="6"
                value={key}
                onChange={this.onChangeInput}
              ></textarea>

              <button className="btn">Verify</button>
            </form>
          </div>
        </div>
      </div>
    );
  }
}

export default withNavigation(Config)

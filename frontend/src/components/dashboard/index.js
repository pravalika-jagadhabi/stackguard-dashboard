import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("publicKey");
    navigate("/signin");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Dashboard Page</h1>
      <button
        style={{
          padding: "10px 20px",
          background: "#6A5ACD",
          color: "white",
          borderRadius: "8px",
          border: "none",
          cursor: "pointer"
        }}
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;


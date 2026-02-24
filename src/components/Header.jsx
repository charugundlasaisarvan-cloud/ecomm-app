import { Link, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { DateContext } from "../App.jsx";

function Header() {
  const [userName, setUserName] = useState("");
  const navigate = useNavigate();
  const { currentDate, currentTime } = useContext(DateContext);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setUserName(user.username);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");
    setUserName("");
    navigate("/");
  };

  return (
    <header>
      <h1>KL University Shop</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
        {!userName && <Link to="/login">Login</Link>}
      </nav>
      <div id="date-time">{currentDate} | {currentTime}</div>
      {userName ? (
        <div id="user-display">
          Welcome {userName} | <button onClick={handleLogout} style={{ cursor: "pointer", padding: "5px 10px" }}>Logout</button>
        </div>
      ) : (
        <div id="user-display">Welcome Guest</div>
      )}
    </header>
  );
}

export default Header;
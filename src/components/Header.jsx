import { Link, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

function Header(){
    const [userName, setUserName] = useState("");
    const navigate = useNavigate();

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

    return(
        <>
        <header>
            <h1>🏬kl university Shop</h1>
        <nav>
            <Link to="/">Home</Link> {"     "}
            <Link to="/products">Products</Link> {"      "}
            <Link to="/cart">Cart</Link>
            {!userName && <Link to="/login">Login</Link>}
         </nav>
         {userName ? (
            <div id="user-display">
                Welcome {userName} | <button onClick={handleLogout} style={{ cursor: "pointer", padding: "5px 10px" }}>Logout</button>
            </div>
         ) : (
            <div id="user-display">Welcome Guest</div>
         )}
         </header>
        </>
    )
}

export default Header
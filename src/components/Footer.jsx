import { useContext } from "react";
import { DateContext } from "../App.jsx";

function Footer() {
  const { currentDate, currentTime } = useContext(DateContext);

  return (
    <footer>
      <p>KL University Shop. All rights reserved.</p>
      <small>{currentDate} | {currentTime}</small>
    </footer>
  );
}

export default Footer;
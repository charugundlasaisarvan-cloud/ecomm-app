import { useContext } from "react";
import { DateContext } from "./App.jsx";
import Page2 from "./Page2.jsx";

function Page1() {
  const { currentDate } = useContext(DateContext);

  return (
    <div>
      <h1>The current Date is: {currentDate}</h1>
      <Page2 />
    </div>
  );
}

export default Page1;

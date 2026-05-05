import { useContext } from "react";
import { MyContext } from "./context/MyContext";

function GrandChild() {
  const data = useContext(MyContext);

  return (
    <div>
      <h3>GrandChild Component</h3>
      <p>{data}</p>
    </div>
  );
}

export default GrandChild;
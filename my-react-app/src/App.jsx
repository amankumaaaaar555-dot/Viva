import Counter from "./Counter";
import Child from "./Child";
import { MyContext } from "./context/MyContext";

function App() {
  const data = "Hello Aman 👋";

  return (
    <MyContext.Provider value={data}>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Set 2 Combined Project</h1>

        {/* Counter Application */}
        <Counter />

        {/* Context API Example */}
        <Child />
      </div>
    </MyContext.Provider>
  );
}

export default App;
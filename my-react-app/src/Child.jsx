import GrandChild from "./GrandChild";

function Child() {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Child Component</h2>
      <GrandChild />
    </div>
  );
}

export default Child;
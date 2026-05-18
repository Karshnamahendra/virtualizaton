import VirtualizedList from "./VirtualizedList";

function App() {
  return (
    <div>
      <h1>Virtualized List </h1>

      <VirtualizedList numberOfItems={100000} />
    </div>
  );
}

export default App;
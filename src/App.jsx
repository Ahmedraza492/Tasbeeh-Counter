
import { useState } from "react";
import "./App.css"

function App() {
  const [count, setCount] = useState(0)


  function increment() {
    setCount( count + 1);
   }

   function decrement() {
    count < 1 ? setCount(0) : setCount(count - 1);
   }

   function reset() {
    setCount(0)
   }


  return (
    <>
    <div className="main">
    <h1>Tasbeeh Counter</h1>
     <div className="container">
      <button className="Buttons" onClick={increment}>+</button>
      <p>{count}</p>
      <button className="Buttons" onClick={decrement}>-</button>
       <button className="Buttons" onClick={reset}>🗘</button>
     </div>
     </div>
    </>
  );
}

export default App

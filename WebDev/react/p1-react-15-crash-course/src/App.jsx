// import Greeting from "./Greeting";
// import PriceTag from "./PriceTag";
// import withBorder from "./withBorder";

// const BorderedGreeting = withBorder(Greeting);
// const BorderedPrice = withBorder(PriceTag);

// function App() {
//   return (
//     <>
//       <div
//         style={{
//           padding: "20px",
//         }}
//       >
//         <BorderedGreeting name="Ada" />
//         <BorderedPrice amount={42} />
//       </div>
//     </>
//   );
// }

// export default App;

//  =================================================================================

import { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);

  // Effect 1: runs after EVERY render
  useEffect(() => {
    console.log("Screen was drawn. Count is:", count);
  });

  // Effect 2: runs ONLY ONCE, when the page first loads
  useEffect(() => {
    document.title = "useEffect Demo"; // change the browser tab title
  }, []);

  // Effect 3: runs when `count` changes
  useEffect(() => {
    if (count === 0) return; // skip the very first run
    alert(`You reached ${count}!`);
  }, [
    count,
  ]);

  return (
    <div
      style={{
        padding: "20px",
      }}
    >
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Add 1</button>
    </div>
  );
}

export default App;

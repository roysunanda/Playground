// import Greeting from "./Greeting";
// import PriceTag from "./PriceTag";
// import withBorder from "./withBorder";

// import { useState } from "react";
// import Post from "./components/Post";
// import { useEffect } from "react";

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

//  ================================ useEffect  ===========================================

// import { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   // Effect 1: runs after EVERY render
//   useEffect(() => {
//     console.log("Screen was drawn. Count is:", count);
//   });

//   // Effect 2: runs ONLY ONCE, when the page first loads
//   useEffect(() => {
//     document.title = "useEffect Demo"; // change the browser tab title
//   }, []);

//   // Effect 3: runs when `count` changes
//   useEffect(() => {
//     if (count === 0) return; // skip the very first run
//     alert(`You reached ${count}!`);
//   }, [
//     count,
//   ]);

//   return (
//     <div
//       style={{
//         padding: "20px",
//       }}
//     >
//       <h1>Count: {count}</h1>
//       <button onClick={() => setCount(count + 1)}>Add 1</button>
//     </div>
//   );
// }

// export default App;

// ################################## useEffect with cleanup ###################################

// const App = () => {
//   return (
//     <>
//       <h1>hello world</h1>
//       <Post />
//     </>
//   );
// };

// export default App;

// ################################## useMemo #########################################

// function DelayedMessage() {
//   const [message, setMessage] = useState("Loading...");

//   useEffect(() => {
//     const timeoutId = setTimeout(() => {
//       setMessage("Hello, Im SANDY!");
//     }, 5000);

//     return () => {
//       clearTimeout(timeoutId);
//     };
//   });

//   return <p>{message}</p>;
// }

// const App = () => {
//   return (
//     <>
//       <h1>hello world</h1>
//       <DelayedMessage />
//     </>
//   );
// };

// export default App;

// ################################ useContext ############################################

import { createContext } from "react";
import { useContext } from "react";
// import { ThemeContext } from "./ThemeContext";
// import Greeting from "./Greeting";
import { useState } from "react";
// import { ThemeContext } from "./ThemeContext";
// import Card from "./Card";

// Create the board. "light" is the fallback if no Provider is found above.
const ThemeContext = createContext("light");

function Greeting() {
  // Read the current value from the shared board.
  // No props needed!
  const theme = useContext(ThemeContext);

  return <p>Hello! The current theme is: {theme}</p>;
}

function Card() {
  // Notice: Card receives NO theme prop and passes NO theme prop.
  // Greeting still gets the theme on its own.
  return (
    <div
      style={{
        border: "1px solid #999",
        padding: "12px",
        marginTop: "12px",
      }}
    >
      <h3>My Card</h3>
      <Greeting />
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState("light");

  function toggleTheme() {
    setTheme(theme === "light" ? "dark" : "light");
  }

  // .Provider puts `theme` on the board for everything inside it.
  return (
    <ThemeContext.Provider value={theme}>
      <div
        style={{
          padding: "20px",
          minHeight: "100vh",
          backgroundColor: theme === "dark" ? "#222" : "#fff",
          color: theme === "dark" ? "#fff" : "#000",
        }}
      >
        <h1>{theme === "dark" ? "🌙 Dark Mode" : "☀️ Light Mode"}</h1>
        <button onClick={toggleTheme}>Toggle theme</button>
        <Card />
      </div>
    </ThemeContext.Provider>
  );
}

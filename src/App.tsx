import Counter from "./components/Ex01.tsx";
import RandomNumber from "./components/Ex02.tsx";
import ThemeToggle from "./components/Ex03.tsx";
import Ex04 from "./components/Ex04.tsx";
import Ex05 from "./components/Ex05.tsx";
import Ex06 from "./components/Ex06.tsx";
import Ex07 from "./components/Ex07.tsx";

function App() {
  return (
    <>
      <Counter />
      <hr style={{ margin: "40px 0", border: "1px solid #ccc" }} />
      <RandomNumber />
      <hr style={{ margin: "40px 0", border: "1px solid #ccc" }} />
      <ThemeToggle />
      <hr style={{ margin: "40px 0", border: "1px solid #ccc" }} />
      <Ex04 />
      <hr style={{ margin: "40px 0", border: "1px solid #ccc" }} />
      <Ex05 />
      <hr style={{ margin: "40px 0", border: "1px solid #ccc" }} />
      <Ex06 />
      <hr style={{ margin: "40px 0", border: "1px solid #ccc" }} />
      <Ex07 />
    </>
  );
}

export default App;

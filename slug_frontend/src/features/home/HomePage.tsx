import { useState } from "react";
import { NavLink } from "react-router";

export default function HomePage() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src="/vite.svg" className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src="/react.svg" className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>count is {count}</button>
        <p>
          Edit <code>src/features/home/HomePage.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">Click on the Vite and React logos to learn more</p>
      <p>
        Also, <NavLink to="/example">check out the example page</NavLink>
      </p>
      <p>
        Or try the <NavLink to="/pokemon">Pokédex (RTK Query demo)</NavLink>
      </p>
    </>
  );
}

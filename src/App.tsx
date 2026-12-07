import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  // 이름
  // 취미
  // 기술스택
  return (
    <main className="p-8">
      <div>
        <h2 className="text-3xl font-bold text-stone-900">강민성</h2>
        <p className="mt-3 text-stone-500">취미 : 축구</p>
        <span className="mt-3 bg-amber-500  rounded-full px-3 pt-1 shadow-2xl">
          NEW
        </span>
        <div>
          <ul>
            <li>기술 스택: JavaScript, Python, Vite, React</li>
          </ul>
        </div>
      </div>
    </main>
  );
}

export default App;

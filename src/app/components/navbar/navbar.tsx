import React from "react";
import { useElogio } from "../context";
import "./navbar.css";

export default function Navbar() {
  const { atualizarElogio } = useElogio();
  return (
    <header>
      <nav className="navbar">
        <button onClick={() => atualizarElogio()}>Aleatório</button>
      </nav>
    </header>
  );
}

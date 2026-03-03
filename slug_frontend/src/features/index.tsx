import { Route, Routes } from "react-router";
import Example from "./example";
import HomePage from "./home/HomePage";
import PokemonPage from "./pokemon";

export default function Features() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/example/*" element={<Example />} />
      <Route path="/pokemon" element={<PokemonPage />} />
    </Routes>
  );
}

import { lazy } from "react";
import { Route, Routes } from "react-router";

const PokemonPage = lazy(() => import("./PokemonPage"));

export default function Pokemon() {
  return (
    <Routes>
      <Route path="/" element={<PokemonPage />} />
    </Routes>
  );
}

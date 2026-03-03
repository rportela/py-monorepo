import { lazy } from "react";
import { Route, Routes } from "react-router";

const HomePage = lazy(() => import("./HomePage"));

export default function Home() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
    </Routes>
  );
}

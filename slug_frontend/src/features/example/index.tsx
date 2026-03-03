import { lazy } from "react";
import { Route, Routes } from "react-router";

const ExamplePage = lazy(() => import("./ExamplePage"));

export default function Example() {
  return (
    <Routes>
      <Route path="/" element={<ExamplePage />} />
    </Routes>
  );
}

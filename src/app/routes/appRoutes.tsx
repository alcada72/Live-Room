import HomePage from "@/app/views/home";
import { Route, Routes } from "react-router";
import AppLayout from "../layouts/appLayout";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />

      </Route>
    </Routes>
  );
}
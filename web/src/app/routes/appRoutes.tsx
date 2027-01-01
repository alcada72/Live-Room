import HomePage from "@/app/views/home";
import { Route, Routes } from "react-router";
import AppLayout from "../layouts/appLayout";
import AuthLayout from "../layouts/authLayout";
import SignInPage from "../views/auth/signin.page";
import CallPage from "../views/call.page";
import NotFoundPage from "../views/notfound.page";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/call" element={<CallPage />} />
      </Route>
      <Route path="/auth" element={<AuthLayout />}>
        <Route index element={<SignInPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <section className="w-full flex min-h-screen ">
      <article>
        <Outlet />
      </article>
    </section>
  );
}
import { Aside } from "@/components/layouts/aside";
import { Outlet } from "react-router";

export default function AppLayout() {
  return (
    <section className="w-full flex min-h-screen ">
      <Aside />
      <article>
        <Outlet />
      </article>
    </section>
  );
}
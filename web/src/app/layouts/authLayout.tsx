import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <section className="w-full min-h-dvh flex  bg-gray-200">
      <article className="flex-1 bg-background rounded-lg shadow-lg p-4 ">
        <Outlet />
      </article>
    </section>
  );
}

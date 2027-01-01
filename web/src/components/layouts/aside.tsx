
import SideBarItems from "@/constants/nav-items";
import { NavLink } from "react-router";

export function Aside() {
  return (
    <aside className="hidden md:flex flex-col items-center bg-sidebar p-2 text-sidebar-foreground w-14">

      <header className="p-2">
        <img
          src="/favicon.svg"
          alt="Logo da aplicação"
          className="size-5 object-cover"
        />
      </header>

      <nav className="mt-6 flex h-full flex-col gap-2">
        {SideBarItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              aria-label={item.label}
              title={item.label}
              className={({ isActive, isPending }) =>
                [
                  "block rounded-full p-2 text-sidebar-primary transition-colors",
                  isActive && "bg-sidebar-primary/10",
                  isPending && "animate-pulse",
                ]
                  .filter(Boolean)
                  .join(" ")
              }
            >
              {({ isActive }) => (
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.3 : 1.9}
                  aria-hidden="true"
                />
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="mb-6 w-full">
        <div className="bg-slate-300 border-2 hover:scale-105 transition-all cursor-pointer border-primary rounded-full size-10 overflow-hidden">
          <img className="w-full h-full object-cover"
            src="https://img.magnific.com/free-vector/user-circles-set_78370-4704.jpg"
            alt="avatar do usuario" />
        </div>
      </div>

    </aside>
  );
}

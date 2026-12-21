export function Aside() {
  return (
    <aside className="bg-sidebar text-sidebar-foreground">
      <div className="p-4">
        <h1 className="text-primary font-bold text-xl">
          Live Room
        </h1>

        <nav className="mt-6 space-y-2">
          <a className="block rounded-lg bg-sidebar-primary text-sidebar-primary-foreground p-3">
            Dashboard
          </a>

          <a className="block rounded-lg p-3 hover:bg-sidebar-accent">
            Utilizadores
          </a>

          <a className="block rounded-lg p-3 hover:bg-sidebar-accent">
            Definições
          </a>
        </nav>
      </div>
    </aside>
  );
}
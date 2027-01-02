import { config } from "@/constants/config";
import { ArrowUpRight } from "lucide-react";
import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <main className="grid min-h-dvh bg-background lg:grid-cols-2">
      <aside className="relative hidden min-h-dvh flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex xl:p-14">
        {/* Brand */}
        <div>
          <span className="text-2xl text-background font-bold tracking-tight">
            {config.appName}
            <span className="text-primary-foreground/60">.</span>
          </span>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-md py-12">
          <h2 className="text-4xl font-semibold leading-tight tracking-tight xl:text-5xl">
            Bem-vindo à {config.appName}.
          </h2>

          <p className="mt-5 max-w-sm text-base leading-7 text-primary-foreground/80">
            O seu espaço para se conectar, compartilhar e interagir com a
            comunidade. Faça login para acessar recursos exclusivos e aproveitar
            ao máximo a experiência do {config.appName}.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full border border-white/20">
              <ArrowUpRight size={18} />
            </div>

            <span className="text-sm text-primary-foreground/80">
              Entre e continue de onde parou.
            </span>
          </div>
        </div>

        <footer>
          <p className="text-xs text-primary-foreground/60">
            © {new Date().getFullYear()} {config.appName}. Todos os direitos
            reservados.
          </p>
        </footer>
      </aside>

      <section className="flex min-h-dvh flex-col items-center justify-center px-5 py-10 sm:px-10">
        <div className="w-full max-w-sm">
          {/* Mobile Brand */}
          <div className="mb-12 lg:hidden">
            <span className="text-2xl font-bold tracking-tight text-foreground">
              {config.appName}
              <span className="text-primary">.</span>
            </span>
          </div>

          <Outlet />
        </div>

        <footer className="mt-auto pt-10 lg:hidden">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {config.appName}. Todos os direitos
            reservados.
          </p>
        </footer>
      </section>
    </main>
  );
}

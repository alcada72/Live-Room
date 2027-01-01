import { NavLink } from "react-router";

export default function HomePage() {
  return (
    <div>
      <h1 className="text-3xl text-primary font-bold underline">
        Pagina Inicial
      </h1>

      <NavLink to="/call">Go to Call Page</NavLink>
    </div>
  );
}

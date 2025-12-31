import { Outlet, Link } from "react-router-dom";

export default function Layout() {
  return (
    <div className="container">
      <header>
        <h1>Mini Task Manager</h1>
        <nav>
          <Link to="/">Home</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

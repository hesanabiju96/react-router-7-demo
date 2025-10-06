import { NavLink } from "react-router";

export default function Home() {
  return (
    <div className="home-page">
      <header>
        <nav>
          <NavLink to="/">Home</NavLink> |{" "}
          <NavLink to="/about">About</NavLink> |{" "}
          <NavLink to="/contact">Contact</NavLink> |{" "}
          <NavLink to="/dashboard">Dashboard</NavLink>
        </nav>
      </header>
      <section className="home-body">
        <h2> Welcome to Home Page</h2>
        <p>
          This is the main content of the home page. Explore the navigation links
          above.
        </p>
      </section>
      <footer className="home-footer">
        <hr />
        <p>&copy; {new Date().getFullYear()} React Router v7 Demo</p>
      </footer>
    </div>
  );
}
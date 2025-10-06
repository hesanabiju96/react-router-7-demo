import { Outlet, NavLink } from "react-router";

export default function Dashboard() {
  return (
    <div className="dashboard-page">
      <h2>Dashboard Overview</h2>
      <p>
        Welcome to your dashboard! Here you can view your stats, manage settings, and monitor your account activity.
      </p>
      <nav>
        <NavLink to="/dashboard/stats">Stats</NavLink> |{" "}
        <NavLink to="/dashboard/settings">Settings</NavLink>
      </nav>
      <Outlet />
    </div>
  );
}

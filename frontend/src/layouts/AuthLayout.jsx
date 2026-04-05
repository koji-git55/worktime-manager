import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="auth-wrapper">
      <div className="auth-card-wrapper">
        <Outlet />
      </div>
    </div>
  );
}
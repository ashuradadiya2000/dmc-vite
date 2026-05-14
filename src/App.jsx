import { lazy } from "react";
import { useSelector } from "react-redux";
import { authStorage } from "./helper/auth";
const CmsRoutes = lazy(() => import("./routes/cms"));
const PublicRoutes = lazy(() => import("./routes/public"));
const SuperAdmin = lazy(() => import("./routes/super_admin"));
const AdminRoutes = lazy(() => import("./routes/admin"));
const CmsSubUser = lazy(() => import("./routes/cms_sub_user"));
const AdminDemoRoutes = lazy(() => import("./demo-account/routes/admin"));

function App() {
  const { user } = useSelector((state) => state);
  const islogged = authStorage.authToken && user.islogged;

  if (user.role === "cms" && islogged) {
    return <CmsRoutes />;
  }
  if (user.role === "cms_sub_user" && islogged) {
    return <CmsSubUser />;
  }
  if (user.role === "super_admin" && islogged) {
    return <SuperAdmin />;
  }
  if (["admin", "sub_admin", "manager", "client", "sub_assign_user", "team_leader", "executive", "staff", "contributor", "accounts", "sales"].includes(user.role) && islogged) {
    return <AdminRoutes />;
  }
  if (user.demo) {
    return <AdminDemoRoutes />;
  } else {
    return <PublicRoutes />;
  }
}

export default App;

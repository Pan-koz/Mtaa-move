import { Outlet } from "react-router-dom";
import { Empty } from "../../components/shared/states";
import { useAuth } from "../../context/AuthContext";

/** Pathless layout route: SACCO pages only render when the admin is linked to a SACCO. */
export default function SaccoOnly() {
  const { user } = useAuth();
  if (!user?.saccoId) {
    return <Empty title="Your account isn't linked to a SACCO yet" body="Ask a system administrator to assign you to a SACCO, then log in again." />;
  }
  return <Outlet />;
}

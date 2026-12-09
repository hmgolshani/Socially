import { Navigate, Outlet } from "react-router";
import { useSession } from "@/hooks/auth/useSession.ts";

const GuestRoute = () => {
  const { data: session } = useSession();

  if (session?.data?.user) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default GuestRoute;

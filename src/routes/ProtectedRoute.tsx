import { Navigate, Outlet } from "react-router";
import { useSession } from "@/hooks/auth/useSession.ts";

const ProtectedRoute = () => {
  const { data: session } = useSession();

  if (!session?.data?.user) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export default ProtectedRoute;

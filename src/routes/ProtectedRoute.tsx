import { useSession } from "@/hooks/auth/useSession.ts";

import { Navigate, Outlet } from "react-router";

const ProtectedRoute = () => {
  const { data: session, isPending, isError } = useSession();

  if (isPending) return null

  if (isError) return <p>Unable to check session</p>;

  if (!session?.data?.user) return <Navigate to="/login" replace />;

  return <Outlet />;
};

export default ProtectedRoute;

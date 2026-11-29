import { Navigate, Outlet } from "react-router";
import { useSession } from "@/hooks/auth/useSession.ts";


const GuestRoute = () => {
  const { data: session, isPending, isError } = useSession();

  if (isPending) return null;

  if (isError) return <p>Unable to check session</p>;

  if (session?.data?.user) return <Navigate to="/" replace />;
  return <Outlet />;
};

export default GuestRoute;
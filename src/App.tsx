import { Route, Routes } from "react-router";
import LoginPage from "@/pages/LoginPage.tsx";
import RegisterPage from "@/pages/RegisterPage.tsx";
import NotificationPage from "@/pages/NotificationPage.tsx";
import HomePage from "@/pages/HomePage.tsx";
import ProfilePage from "@/pages/ProfilePage.tsx";
import NotFoundPage from "@/pages/NotFoundPage.tsx";
import Layout from "@/components/layouts/Layout.tsx";
import ProtectedRoute from "@/routes/ProtectedRoute.tsx";
import GuestRoute from "@/routes/GuestRoute.tsx";
import GlobalLoader from "@/components/layouts/GlobalLoader.tsx";
import { useSession } from "@/hooks/auth/useSession.ts";

const App = () => {
  const { data, isPending, isError, isPaused, refetch } = useSession();

  if (isPending || (isError && data === undefined)) {
    return (
      <GlobalLoader
        isError={isError}
        isPaused={isPaused}
        onRetry={() => refetch()}
      />
    );
  }

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="profile/:username" element={<ProfilePage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="profile" element={<ProfilePage />} />
          <Route path="notifications" element={<NotificationPage />} />
        </Route>
      </Route>
      <Route element={<GuestRoute />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default App;

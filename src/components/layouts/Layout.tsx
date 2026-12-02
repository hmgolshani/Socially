import { Outlet, useLocation } from "react-router";
import Header from "@/components/layouts/Header.tsx";
import SideProfileCard from "@/components/cards/SideProfileCard.tsx";
import SideSignInCard from "@/components/cards/SideSignInCard.tsx";
import RecommendedUserCard from "@/components/cards/recommendedCard/RecommendedUserCard.tsx";
import { cn } from "cn";
import { BackToTop } from "@/components/ui/back-to-top.tsx";
import { useSession } from "@/hooks/auth/useSession.ts";
import SideProfileCardSkeleton from "@/components/skeletons/SideProfileCardSkeleton.tsx";

const Layout = () => {
  const { data: session, isPending } = useSession();
  const isAuthenticated = !!session?.data?.user;

  const currentUser = {
    name: "Seyed Ali Mousavi",
    username: "samb.1376",
    followers: 0,
    following: 0,
  };
  // Delete later

  const { pathname } = useLocation();
  const isNotificationsPage = pathname === "/notifications";
  const showRecommendedUsers = isAuthenticated && !isNotificationsPage;

  return (
    <div>
      <Header />

      <div className="mx-auto grid max-w-[1256px] grid-cols-1 gap-3 px-4 py-4 md:grid-cols-[1fr] lg:grid-cols-[220px_minmax(0,1fr)] xl:grid-cols-[294px_550px_356px]">
        <aside className="hidden lg:block">
          <div className="sticky top-20">
            {isPending ? (
              <SideProfileCardSkeleton />
            ) : isAuthenticated ? (
              <SideProfileCard user={currentUser} />
            ) : (
              <SideSignInCard />
            )}{" "}
          </div>
        </aside>

        <main className={cn("min-w-0", isNotificationsPage && "xl:col-span-2")}>
          <Outlet />
        </main>

        {showRecommendedUsers && (
          <aside className="hidden xl:block">
            <div className="sticky top-20">
              {showRecommendedUsers && <RecommendedUserCard />}
            </div>
          </aside>
        )}
      </div>
      <BackToTop threshold={400} className="right-6 bottom-6 cursor-pointer" />
    </div>
  );
};

export default Layout;

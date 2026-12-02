import { Outlet, useLocation } from "react-router";
import Header from "@/components/layouts/Header.tsx";
import SideProfileCard from "@/components/cards/SideProfileCard.tsx";
import SideSignInCard from "@/components/cards/SideSignInCard.tsx";
import RecommendedUserCard from "@/components/cards/recommendedCard/RecommendedUserCard.tsx";
import { cn } from "cn";
import { BackToTop } from "@/components/ui/back-to-top.tsx";
import { useSession } from "@/hooks/auth/useSession.ts";
import SideProfileCardSkeleton from "@/components/skeletons/SideProfileCardSkeleton.tsx";
import { useUser } from "@/hooks/users/useUser.ts";
import { getUsername } from "@/lib/user.ts";
const Layout = () => {
  const { data: session, isPending } = useSession();
  const isAuthenticated = !!session?.data?.user;
  const userId = session?.data?.user.id;
  const userQuery = useUser(userId);
  const currentUser = userQuery.data?.data;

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
            ) : !isAuthenticated ? (
              <SideSignInCard />
            ) : currentUser ? (
              <SideProfileCard
                key={currentUser.id}
                user={{
                  id: currentUser.id,
                  name: currentUser.name,
                  username: getUsername(currentUser.email),
                  image: currentUser.image,
                  followers: currentUser._count.followers,
                  following: currentUser._count.followings,
                  location: currentUser.location,
                  website: currentUser.website,
                }}
              />
            ) : userQuery.isPaused ? (
              <p className="text-sm text-content-secondary">You are offline.</p>
            ) : userQuery.isPending ? (
              <SideProfileCardSkeleton />
            ) : (
              <p className="text-sm text-content-secondary">
                Could not load profile.
              </p>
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

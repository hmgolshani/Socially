import { Outlet, useLocation } from "react-router";
import Header from "@/components/layouts/header/Header.tsx";
import SideProfileCard from "@/components/cards/SideProfileCard.tsx";
import SideSignInCard from "@/components/cards/SideSignInCard.tsx";
import RecommendedUserCard from "@/components/cards/RecommendedUserCard.tsx";
import { cn } from "@/lib/utils.ts";
import { BackToTop } from "@/components/shared/BackToTop.tsx";
import { useSession } from "@/hooks/auth/useSession.ts";
import SideProfileCardSkeleton from "@/components/skeletons/SideProfileCardSkeleton.tsx";
import { useUser } from "@/hooks/users/useUser.ts";
import { getUsername } from "@/lib/user.ts";

const Layout = () => {
  const { data: session, isPending } = useSession();
  const sessionUser = session?.data?.user;
  const userQuery = useUser(sessionUser?.id);
  const profileUser = userQuery.data?.data;
  const isAuthenticated = !!sessionUser;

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
            ) : sessionUser ? (
              <SideProfileCard
                isLoading={userQuery.isPending && !profileUser}
                user={{
                  id: sessionUser.id,
                  name: profileUser?.name ?? sessionUser.name,
                  username: getUsername(profileUser?.email ?? sessionUser.email,),
                  image: profileUser?.image ?? sessionUser.image,
                  followers: profileUser?._count.followers,
                  following: profileUser?._count.followings,
                  location: profileUser?.location,
                  website: profileUser?.website,
                }}
              />
            ) : (
              <SideSignInCard />
            )}{" "}
          </div>
        </aside>

        <main
          className={cn(
            "min-w-0 pb-20 lg:pb-0",
            isNotificationsPage && "xl:col-span-2",
          )}
        >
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
      <BackToTop
        threshold={400}
        className="right-6 bottom-20 cursor-pointer lg:bottom-6"
      />
    </div>
  );
};

export default Layout;

import { useQuery } from "@tanstack/react-query";
import { getFollowers, getFollowings } from "@/api/users.api.ts";

export type FollowListType = "followers" | "following";

export const useFollowList = (
  userId: string,
  type: FollowListType,
  open: boolean,
) => {
  return useQuery({
    queryKey: ["users", userId, type],

    queryFn: async ({ signal }) => {
      if (type === "followers") {
        const response = await getFollowers(userId, signal);

        return response.data.map((item) => item.follower);
      }

      const response = await getFollowings(userId, signal);

      return response.data.map((item) => item.following);
    },

    enabled: Boolean(userId) && open,
  });
};
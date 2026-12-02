import { Link } from "react-router";
import type { ReactNode } from "react";

type UserLinkProps = {
  username: string;
  className?: string;
  children: ReactNode;
};

const UserLink = ({ username, className, children }: UserLinkProps) => {
  return (
    <Link to={`/profile/${username}`} className={className}>
      {children}
    </Link>
  );
};

export default UserLink;

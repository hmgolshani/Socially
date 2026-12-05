import { Link } from "react-router";
import UserLink from "@/components/shared/UserLink.tsx";
import { getHashtagPath } from "@/lib/hashtag.ts";

const TOKEN_REGEX =
  /(https?:\/\/\S+|www\.\S+|(?<![\w.])@[\w.-]+|(?<![\p{L}\p{N}_&])#[\p{L}\p{N}_]+)/gu;
const TRAILING_PUNCTUATION = /[.,!?:;)\]]+$/;

const linkClassName = "break-all text-brand-main hover:underline";

type LinkifiedTextProps = {
  text: string;
};

const LinkifiedText = ({ text }: LinkifiedTextProps) => {
  const parts = text.split(TOKEN_REGEX);

  return parts.map((part, index) => {
    if (index % 2 === 0) return part;

    const trailing = part.match(TRAILING_PUNCTUATION)?.[0] ?? "";
    const token = trailing ? part.slice(0, -trailing.length) : part;

    if (token.startsWith("@")) {
      const username = token.slice(1);
      if (!username) return part;

      return (
        <span key={index}>
          <UserLink username={username} className={linkClassName}>
            {token}
          </UserLink>
          {trailing}
        </span>
      );
    }

    if (token.startsWith("#")) {
      return (
        <span key={index}>
          <Link
            to={getHashtagPath(token.slice(1))}
            dir="auto"
            className={linkClassName}
          >
            {token}
          </Link>
          {trailing}
        </span>
      );
    }

    const href = token.startsWith("www.") ? `https://${token}` : token;

    return (
      <span key={index}>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClassName}
        >
          {token}
        </a>
        {trailing}
      </span>
    );
  });
};

export default LinkifiedText;

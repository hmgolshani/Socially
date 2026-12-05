import { MIN_CONTENT_LENGTH } from "@/lib/constants.ts";
import { cn } from "@/lib/utils.ts";

type CharacterCountProps = {
  length: number;
  max: number;
  className?: string;
};

const CharacterCount = ({ length, max, className }: CharacterCountProps) => {
  const isTooShort = length > 0 && length < MIN_CONTENT_LENGTH;
  const isTooLong = length > max;

  let text = `${length} characters`;
  if (isTooShort) text += ` · min ${MIN_CONTENT_LENGTH}`;
  if (isTooLong) text += ` · max ${max}`;

  return (
    <span
      className={cn(
        "text-xs whitespace-nowrap text-content-secondary tabular-nums",
        (isTooShort || isTooLong) && "text-content-red",
        className,
      )}
    >
      {text}
    </span>
  );
};

export default CharacterCount;

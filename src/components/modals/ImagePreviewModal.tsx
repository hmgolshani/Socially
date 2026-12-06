import { useRef, useState } from "react";
import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

type ImagePreviewModalProps = {
  src?: string;
  alt: string;
  className?: string;
  onDoubleClick?: () => void;
};

const DOUBLE_CLICK_DELAY = 250;

const ImagePreviewModal = ({
  src,
  alt,
  className,
  onDoubleClick,
}: ImagePreviewModalProps) => {
  const [open, setOpen] = useState(false);
  const clickTimeout = useRef<number>(undefined);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!onDoubleClick) {
      setOpen(true);
      return;
    }

    window.clearTimeout(clickTimeout.current);

    if (e.detail > 1) {
      onDoubleClick();
      return;
    }

    clickTimeout.current = window.setTimeout(
      () => setOpen(true),
      DOUBLE_CLICK_DELAY,
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <button
        type="button"
        aria-label="View image"
        onClick={handleClick}
        className="block cursor-zoom-in rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <img src={src} alt={alt} loading="lazy" className={className} />
      </button>

      <DialogContent
        showCloseButton={false}
        className="w-fit max-w-none gap-0 bg-transparent p-0 ring-0 sm:max-w-none data-open:animate-none data-closed:animate-none"
      >
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <img
          src={src}
          alt={alt}
          className="max-h-[85vh] max-w-[calc(100vw-2rem)] rounded-xl border border-layout-border object-contain sm:max-w-[calc(100vw-4rem)]"
        />
        <DialogClose
          render={
            <Button
              variant="secondary"
              size="icon-sm"
              aria-label="Close"
              className="absolute top-2 right-2 rounded-full"
            />
          }
        >
          <XIcon />
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
};

export default ImagePreviewModal;

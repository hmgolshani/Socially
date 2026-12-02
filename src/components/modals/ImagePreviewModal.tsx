import { XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type ImagePreviewModalProps = {
  src?: string;
  alt: string;
  className?: string;
};

const ImagePreviewModal = ({ src, alt, className }: ImagePreviewModalProps) => {
  return (
    <Dialog>
      <DialogTrigger
        render={<button type="button" aria-label="View image" />}
        className="block cursor-zoom-in rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        <img src={src} alt={alt} loading="lazy" className={className} />
      </DialogTrigger>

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

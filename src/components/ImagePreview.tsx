import { useEffect, useRef, useState } from "react";

interface ImagePreviewProps {
  /** A newly selected file, or the URL of an already uploaded image. */
  source: File | string;
  alt: string;
}

// Give this component a `key` per source so the error state resets.
const ImagePreview = ({ source, alt }: ImagePreviewProps) => {
  const imageRef = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    if (typeof source === "string") {
      image.src = source;
      return;
    }

    const url = URL.createObjectURL(source);
    image.src = url;
    return () => URL.revokeObjectURL(url);
  }, [source]);

  if (failed) {
    return (
      <p className="text-sm text-muted-foreground">
        Image preview is not available.
      </p>
    );
  }

  return (
    <img
      ref={imageRef}
      alt={alt}
      className="max-h-72 max-w-full rounded-md border border-border object-contain"
      onError={() => setFailed(true)}
    />
  );
};

export default ImagePreview;

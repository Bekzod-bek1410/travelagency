import { useState, useEffect } from "react";

export function useImagePreloader(imageUrls: string[]) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let isCancelled = false;
    let loadedCount = 0;
    const imgArray: HTMLImageElement[] = [];

    if (imageUrls.length === 0) {
      setLoaded(true);
      return;
    }

    imageUrls.forEach((url, i) => {
      const img = new Image();
      img.src = url;
      img.onload = () => {
        if (isCancelled) return;
        loadedCount++;
        imgArray[i] = img;
        if (loadedCount === imageUrls.length) {
          setImages(imgArray);
          setLoaded(true);
        }
      };
      // Assume success for brevity or handle errors gracefully
      img.onerror = () => {
        if (isCancelled) return;
        loadedCount++;
        if (loadedCount === imageUrls.length) {
          setImages(imgArray);
          setLoaded(true);
        }
      }
    });

    return () => {
      isCancelled = true;
    };
  }, [imageUrls]);

  return { images, loaded };
}

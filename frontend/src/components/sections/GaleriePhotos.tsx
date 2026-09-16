import type { PhotoGalerie } from "@/types";
import { t } from "@/types";

export function GaleriePhotos({ photos, locale }: { photos: PhotoGalerie[]; locale: string }) {
  if (photos.length === 0) return null;

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {photos.map((photo) => (
        <figure key={photo.id} className="overflow-hidden rounded-md">
          <img
            src={photo.url}
            alt={t(photo.legende, locale)}
            width={480}
            height={320}
            loading="lazy"
            className="h-40 w-full object-cover transition duration-300 hover:scale-105"
          />
          {photo.legende && <figcaption className="mt-1 text-xs text-slate-500">{t(photo.legende, locale)}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

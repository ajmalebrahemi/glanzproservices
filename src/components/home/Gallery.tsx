"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { galleryImages } from "@/content/gallery";
import { buttonClasses } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { stepIndex } from "@/lib/gallery-nav";

export function Gallery() {
  const [index, setIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const image = index === null ? null : galleryImages[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }
    if (index === null) {
      if (dialog.open) {
        dialog.close();
      }
      return;
    }
    if (!dialog.open) {
      dialog.showModal();
    }
  }, [index]);

  function onDialogKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (index === null) {
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      setIndex(stepIndex(index, 1, galleryImages.length));
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      setIndex(stepIndex(index, -1, galleryImages.length));
    }
  }

  return (
    <section aria-labelledby="galerie-heading" className="border-b border-line">
      <Container className="py-16 sm:py-20">
        <h2
          id="galerie-heading"
          className="font-display text-3xl font-medium tracking-tight text-navy-950 sm:text-4xl"
        >
          Beispielbilder
        </h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
          Die Fotos sind lizenzierte Beispielbilder von Pexels. Sie zeigen keine
          Aufträge von GlanzProServices.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((item, itemIndex) => (
            <li key={item.src} className="min-w-0">
              <button
                type="button"
                className="relative block aspect-[4/3] w-full overflow-hidden"
                aria-haspopup="dialog"
                aria-label={`Bild vergrößern: ${item.alt}`}
                onClick={() => setIndex(itemIndex)}
              >
                <Image
                  src={item.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      </Container>

      <dialog
        ref={dialogRef}
        aria-labelledby="lightbox-caption"
        onClose={() => setIndex(null)}
        onKeyDown={onDialogKeyDown}
        className="w-[min(100%-2rem,64rem)] bg-paper p-4 backdrop:bg-navy-950/80"
      >
        {image ? (
          <figure>
            <div className="relative h-[70vh] bg-navy-950">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
            <figcaption id="lightbox-caption" className="mt-3 text-sm text-muted">
              {image.alt}
            </figcaption>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                className={buttonClasses("secondary", "px-4")}
                onClick={() =>
                  setIndex(stepIndex(index ?? 0, -1, galleryImages.length))
                }
              >
                Zurück
              </button>
              <button
                type="button"
                className={buttonClasses("secondary", "px-4")}
                onClick={() =>
                  setIndex(stepIndex(index ?? 0, 1, galleryImages.length))
                }
              >
                Weiter
              </button>
              <button
                type="button"
                className={buttonClasses("navy", "px-4")}
                onClick={() => setIndex(null)}
              >
                Schließen
              </button>
            </div>
          </figure>
        ) : null}
      </dialog>
    </section>
  );
}

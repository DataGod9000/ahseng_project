"use client";

import { Images } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { photo } from "@/data/venues";
import { cn } from "@/lib/utils";

export function Gallery({ photos, name }: { photos: string[]; name: string }) {
  const [open, setOpen] = useState(false);
  const alt = (i: number) => `Illustrative photo ${i + 1} of ${photos.length} for ${name}`;

  return (
    <div className="relative">
      {/* Swipe strip on small screens, mosaic from md. */}
      <div
        className="flex snap-x snap-mandatory gap-2 overflow-x-auto rounded-(--radius-media) [scrollbar-width:none] md:grid md:h-[30rem] md:grid-cols-[2fr_1fr] md:grid-rows-2 md:overflow-hidden"
        tabIndex={0}
        role="group"
        aria-label={`Photos of ${name}`}
      >
        {photos.map((file, i) => (
          <div
            key={file}
            className={cn(
              "relative aspect-[4/3] w-[88%] shrink-0 snap-start bg-sand md:aspect-auto md:w-auto",
              i === 0 && "md:row-span-2",
            )}
          >
            <Image
              src={photo(file)}
              alt={alt(i)}
              fill
              priority={i === 0}
              sizes={i === 0 ? "(min-width: 768px) 780px, 90vw" : "(min-width: 768px) 390px, 90vw"}
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <Button
        variant="light"
        size="small"
        onClick={() => setOpen(true)}
        className="absolute right-3 bottom-3"
      >
        <Images aria-hidden className="size-4" /> View all {photos.length}
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} title={name} variant="viewer">
        <div className="space-y-3">
          {open &&
            photos.map((file, i) => (
              <div key={file} className="relative aspect-[3/2] bg-sand">
                <Image
                  src={photo(file)}
                  alt={alt(i)}
                  fill
                  sizes="1100px"
                  className="object-cover"
                />
              </div>
            ))}
        </div>
      </Dialog>
    </div>
  );
}

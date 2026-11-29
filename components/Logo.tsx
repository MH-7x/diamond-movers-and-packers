import Image from "next/image";
import { imageExists } from "@/lib/images";
import { site } from "@/lib/site-config";

const FILE = "diamond-movers-and-packers-logo.webp";

/** Shows a text wordmark until the client's logo file is added. */
export function Logo() {
  return (
    <a href="/" className="inline-flex min-h-12 items-center gap-3">
      {imageExists(FILE) ? (
        <Image src={`/images/${FILE}`} alt={site.name} width={144} height={48} loading="eager" />
      ) : (
        <>
          <span aria-hidden="true" className="ml-1 size-5 shrink-0 rotate-45 bg-primary" />
          <span className="font-heading text-lg leading-tight font-semibold">
            Diamond
            <span className="block text-xs">Movers and Packers</span>
          </span>
        </>
      )}
    </a>
  );
}

"use client";
import { useState } from "react";
import Loader from "./Loader";
import Image from "next/image";

type CertificateCardProps = {
  src: string;
  alt: string;
  priority?: boolean;
};

const CertificateCard = ({
  src,
  alt,
  priority = false,
}: CertificateCardProps) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div>
      {!loaded ? <Loader className="h-64 w-full" /> : null}
      <Image
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        width={800}
        height={1200}
        priority={priority}
        className={`my-4 md:border-4 border-2 dark:border-dark-1 border-black ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
};

export default CertificateCard;

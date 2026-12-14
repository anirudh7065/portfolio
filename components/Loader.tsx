import Image from "next/image";
import { cn } from "@/lib/utils";

const Loader = ({ className = "h-screen w-full" }: { className?: string }) => {
  return (
    <div className={cn("flex justify-center items-center", className)}>
      <Image
        src="/loading-circle.svg"
        alt="Loading..."
        width={50}
        height={50}
      />
    </div>
  );
};

export default Loader;

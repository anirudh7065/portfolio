import Image from "next/image";

type LangLogoProps = {
  url: string;
  classname?: string;
  spanClassName?: string;
};

const LangLogo = ({ url, classname, spanClassName }: LangLogoProps) => {
  const alt = url.split("/")[2] || "Tech icon";

  return (
    <span className={spanClassName}>
      <Image
        className={classname ? classname : "w-10 h-10"}
        src={url}
        width={30}
        height={30}
        alt={alt}
      />
    </span>
  );
};

export default LangLogo;

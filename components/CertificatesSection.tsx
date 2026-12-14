import CertificateCarousel from "@/components/CertificateCarousel";
import { fetchData } from "@/lib/fetchdata";

type Certificate = {
  id: number;
  src: string;
  alt: string;
};

const CertificatesSection = async ({
  headingLevel = "h1",
}: {
  headingLevel?: "h1" | "h2";
}) => {
  const Heading = headingLevel;
  const certificates = await fetchData<Certificate[]>("/api/certificates");

  return (
    <section className="flex flex-col items-center md:mx-0 mx-3 pb-10 w-[99vw] overflow-auto scrollbar-none">
      <Heading className="text-4xl text-center dark:text-[#FFF15C] font-bold my-4">
        Certificates
      </Heading>
      <CertificateCarousel certificates={certificates} />
    </section>
  );
};

export default CertificatesSection;

import type { Metadata } from "next";
import CertificatesSection from "@/components/CertificatesSection";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Certificates",
  description: "Certificates earned by Abhishek Valsan",
};

const Certificate = () => {
  return (
    <main>
      <CertificatesSection />
    </main>
  );
};

export default Certificate;

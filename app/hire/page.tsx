import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HireMe } from "@/components/sections/HireMe";
import { SITE } from "@/constants/site";

export const metadata: Metadata = {
  title: "Hire Me",
  description: `Tell ${SITE.name} about your project — timeline, budget, and scope — and get a reply within 24–48 hours.`,
  alternates: { canonical: `${SITE.url}/hire` },
};

export default function HirePage() {
  return (
    <>
      <Header />
      <main className="pt-14 sm:pt-16">
        <HireMe />
      </main>
      <Footer />
    </>
  );
}

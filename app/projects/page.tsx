import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import ProjectGallery from "@/components/ProjectGallery";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Work | Riverlight Development, Saskatoon",
  description:
    "Custom homes, renovations, legal suites, investment properties and restorations built by Riverlight Development in Saskatoon.",
};

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main id="top">
        <PageHero
          eyebrow="Our Work"
          title={<>Built by <em>Riverlight</em></>}
          subtitle="Custom homes, renovations, legal suites, investment properties and restorations across Saskatoon and Saskatchewan."
          image="/assets/images/project-2.jpg"
          actions={[
            { label: "Book a Free Estimate", href: "/book" },
            { label: "ROI Appointment", href: "/book?type=roi", variant: "outline" },
          ]}
        />

        <ProjectGallery eyebrow="Project Gallery" heading="Real work, built to last" />

        <CtaBand
          eyebrow="Start Your Project"
          title="Have a build or renovation in mind?"
          text="Tell us what you are planning. We will walk the site with you and put together a clear written quote."
          image="/assets/images/hero.jpg"
          actions={[
            { label: "Book a Free Estimate", href: "/book" },
            { label: `Call ${CONTACT.nas.phone}`, href: `tel:${CONTACT.nas.tel}`, variant: "outline" },
          ]}
        />
      </main>
      <Footer />
    </>
  );
}

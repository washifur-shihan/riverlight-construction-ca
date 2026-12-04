import type { Metadata } from "next";
import BookingSection from "@/components/BookingSection";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Book a Free Estimate or ROI Appointment | Riverlight Development, Saskatoon",
  description:
    "Book your free estimate or investment ROI appointment with Riverlight Development. Call 306-881-8217 or 306-881-1693.",
};

export default function BookPage() {
  return (
    <>
      <Header />
      <main id="top">
        <PageHero
          eyebrow="Get Started"
          title={<>Book your estimate <em>or ROI consultation.</em></>}
          subtitle="Choose a Free Estimate for your home or renovation, or an Investment ROI Appointment to discuss multi-family and income properties."
          image="/assets/images/hero.jpg"
        />
        <BookingSection showMap />
      </main>
      <Footer />
    </>
  );
}

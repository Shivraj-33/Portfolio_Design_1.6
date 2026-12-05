import { PageBanner } from '../components/PageBanner';
import { ContactSection } from '../components/ContactSection';

export function Contact() {
  return (
    <>
      <PageBanner
        kicker="Institutional & Scholarly Correspondence"
        title="Contact & Connections"
        subtitle="Connect regarding Ph.D. research guidance, academic advisory, institutional collaborations, or speaking engagements."
        meta="Pune, Maharashtra · Academic Office"
      />

      <section className="bg-[#F4F6F9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <ContactSection />
        </div>
      </section>
    </>
  );
}

import { PageBanner } from '../components/PageBanner';
import { EventGallery } from '../components/EventGallery';

export function Gallery() {
  return (
    <>
      <PageBanner
        kicker="Visual Editorial Archive"
        title="Academic Activities & Events Gallery"
        subtitle="Curated presentation plates representing academic symposia, doctoral seminars, book releases, and institutional governance."
        meta="Conferences · Seminars · Publications · Governance"
      />

      <section className="bg-[#F4F6F9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <EventGallery showFilters />
        </div>
      </section>
    </>
  );
}

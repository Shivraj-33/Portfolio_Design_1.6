import { PageBanner } from '../components/PageBanner';
import { PublicationList } from '../components/PublicationList';
import { publicationsCatalog } from '../data/publications';

export function Publications() {
  const bookCount = publicationsCatalog.filter((p) => p.category === 'Book').length;

  return (
    <>
      <PageBanner
        kicker="Bibliographic Archive"
        title="Publications & Authored Volumes"
        subtitle="Comprehensive catalog of published commerce and management textbooks alongside peer-reviewed journal articles and conference proceedings."
        meta={`${bookCount} Published Books · ${publicationsCatalog.length} Featured Entries`}
      />

      <section className="bg-[#F4F6F9] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <PublicationList isPreview={false} />
        </div>
      </section>
    </>
  );
}

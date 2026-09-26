import { acceptedItems } from './donationCollectionData.js';

export default function DonationCollectionGive() {
  return (
    <section id="what-you-can-give" className="scroll-mt-36 bg-cream py-16 md:py-20">
      <div className="container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#E5A01A]">
            What you can give
          </p>
          <h2 className="text-3xl font-extrabold text-navy md:text-4xl">
            Items We May Accept
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/80">
            Please confirm acceptance with our team before preparing items for collection.
          </p>
        </div>

        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {acceptedItems.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.value}
                className="rounded-2xl border border-teal/10 bg-white p-5 shadow-sm"
              >
                <Icon className="h-6 w-6 text-coral" aria-hidden="true" />
                <h3 className="mt-3 text-base font-extrabold text-teal">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">{item.description}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="#request-pickup" className="btn btn-primary">
            Request a Donation Pickup
          </a>
          <a href="#how-we-help" className="btn btn-secondary">
            See how our team helps
          </a>
        </div>
      </div>
    </section>
  );
}

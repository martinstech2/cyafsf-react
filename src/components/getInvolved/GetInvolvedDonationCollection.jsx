import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function GetInvolvedDonationCollection() {
  return (
    <section className="bg-cream py-12 md:py-16">
      <div className="container flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold text-navy md:text-3xl">
            Donation collection & community delivery
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ink/80">
            Give essentials that support learning, daily needs and family wellbeing. Learn how we collect donations and deliver them to people across our programs.
          </p>
        </div>
        <Link to="/donation-collection" className="btn btn-primary shrink-0">
          Explore donations
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}

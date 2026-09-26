import { ArrowRight } from 'lucide-react';
import { journeySteps } from './donationCollectionData.js';

export default function DonationCollectionJourney() {
  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="container">
        <h2 className="text-3xl font-extrabold text-navy md:text-4xl">
          Your Donation&apos;s Journey
        </h2>

        <ol
          aria-label="Your donation's journey"
          className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5"
        >
          {journeySteps.map((step, index) => {
            const Icon = step.icon;
            const isLast = index === journeySteps.length - 1;
            return (
              <li key={step.label} className="relative flex flex-col items-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-navy text-white">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <p className="mt-3 max-w-[11rem] text-sm font-extrabold leading-snug text-navy">
                  {step.label}
                </p>
                {!isLast && (
                  <ArrowRight
                    className="mt-3 h-5 w-5 text-gold lg:absolute lg:right-0 lg:top-5 lg:mt-0 lg:translate-x-1/2"
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>

        <p className="mx-auto mt-12 max-w-3xl text-center text-base leading-relaxed text-ink/80">
          Collection and delivery help make donated resources more accessible to families experiencing financial hardship, limited transportation or other barriers to receiving support.
        </p>
      </div>
    </section>
  );
}

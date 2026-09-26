import { ArrowRight } from 'lucide-react';

export default function DonationCollectionHero() {
  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#062831] py-10 text-white md:min-h-[460px] lg:py-14">
      <div className="absolute inset-y-0 right-0 z-0 h-full w-full lg:w-1/2">
        <img
          src="/donationcollection/donation-collection-hero.jpg"
          alt="Two people holding a donation box filled with clothing and essentials"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-y-0 left-0 hidden w-16 bg-gradient-to-r from-[#062831] to-transparent lg:block" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#062831] via-[#062831]/70 to-transparent lg:hidden" />
      </div>

      <div className="absolute inset-y-0 left-0 z-0 hidden w-full bg-[#062831] lg:block lg:w-1/2" />

      <div className="container relative z-10 mx-auto px-4 md:px-8 lg:px-12">
        <div className="max-w-xl lg:max-w-2xl">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl lg:text-5xl">
            Donation collection.
            <br />
            <span className="text-[#E5A01A]">Community delivery.</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm font-normal leading-relaxed text-slate-300 md:text-base">
            Donated essentials can help children participate in learning, support young people in their daily lives and ease the pressures faced by families. If you have items to give, CYAFSF can help connect your contribution with those who need it.
          </p>

          <a href="#request-pickup" className="btn btn-primary mt-8">
            Request a Donation Pickup
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

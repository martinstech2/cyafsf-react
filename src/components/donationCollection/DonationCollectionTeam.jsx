import { teamHelp } from './donationCollectionData.js';

export default function DonationCollectionTeam() {
  return (
    <section id="how-we-help" className="scroll-mt-36 bg-white py-16 md:py-20">
      <div className="container">
        <div className="rounded-[28px] bg-teal-light px-6 py-12 md:px-10">
          <h2 className="text-center text-3xl font-extrabold text-navy md:text-4xl">
            How Our Team Helps
          </h2>

          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {teamHelp.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.text} className="flex items-start gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="pt-2 text-sm leading-relaxed text-ink md:text-base">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

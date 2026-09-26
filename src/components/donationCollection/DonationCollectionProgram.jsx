export default function DonationCollectionProgram() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="container grid items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-[#E5A01A]">
            Our program
          </p>
          <h2 className="text-3xl font-extrabold text-navy md:text-4xl">
            Connecting your gifts with children, youth and families
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/80">
            Our Donation Collection & Community Delivery Program connects contributions from individuals, businesses and community partners with identified needs across our charitable programs. By coordinating collection and delivery, we help useful donations reach the people they are intended to support.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <img
            src="/donationcollection/program-gifts-children.jpg"
            alt="A child smiling while holding a donated gift among wrapped presents"
            className="aspect-[4/3] w-full rounded-3xl object-cover object-center"
          />
          <img
            src="/donationcollection/program-volunteers-sorting.jpg"
            alt="Volunteers sorting donated food, clothing, and supplies at a community collection point"
            className="aspect-[4/3] w-full rounded-3xl object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}

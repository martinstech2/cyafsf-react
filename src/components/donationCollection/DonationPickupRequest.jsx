import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { acceptedItems } from './donationCollectionData.js';
import { sendFormEmail, uniqueFormRef } from '../../lib/formSubmit.js';

const emptyForm = {
  fullName: '',
  organization: '',
  email: '',
  phone: '',
  address: '',
  donationType: '',
  quantity: '',
  description: '',
};

const fieldOrder = [
  'fullName',
  'email',
  'phone',
  'address',
  'donationType',
  'quantity',
  'description',
];

function inputClass(hasError) {
  return `w-full rounded-full border bg-white px-4 py-3 text-sm text-ink outline-none transition ${
    hasError
      ? 'border-coral'
      : 'border-slate-200 focus:border-teal focus:ring-2 focus:ring-teal/20'
  }`;
}

export default function DonationPickupRequest() {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!formData.email.trim()) nextErrors.email = 'Please enter your email address.';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim() || digits.length < 7) {
      nextErrors.phone = 'Please enter a phone number we can call.';
    }
    if (formData.address.trim().length < 5) {
      nextErrors.address = 'Please enter the pickup address.';
    }
    if (!acceptedItems.some((item) => item.value === formData.donationType)) {
      nextErrors.donationType = 'Please select the type of donation.';
    }
    if (!formData.quantity.trim()) {
      nextErrors.quantity = 'Please enter an approximate quantity.';
    }
    if (formData.description.trim().length < 10) {
      nextErrors.description = 'Please describe the items you wish to donate.';
    }
    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalid = fieldOrder.find((name) => nextErrors[name]);
      if (firstInvalid) document.getElementById(firstInvalid)?.focus();
      return;
    }

    setIsSubmitting(true);

    const donationLabel =
      acceptedItems.find((item) => item.value === formData.donationType)?.title ??
      formData.donationType;

    try {
      await sendFormEmail({
        subject: uniqueFormRef(
          `CYAFSF Donation Pickup — ${formData.fullName.trim()} — ${donationLabel}`,
        ),
        replyTo: formData.email.trim(),
        fields: {
          form: 'Donation Pickup Request',
          fullName: formData.fullName.trim(),
          organization: formData.organization.trim() || 'Not provided',
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          address: formData.address.trim(),
          donationType: donationLabel,
          quantity: formData.quantity.trim(),
          description: formData.description.trim(),
        },
      });
      setFormData(emptyForm);
      setErrors({});
      setSubmitted(true);
    } catch {
      setErrors({
        form: 'We could not send your request. Please try again or email us directly.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="request-pickup" className="scroll-mt-36 bg-[#FAF6EE] py-16 md:py-20">
      <div className="container grid items-start gap-8 lg:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold leading-tight text-navy md:text-4xl">
            Have Items to Donate? We May Be Able to Collect Them
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/80">
            If you have suitable items to donate but cannot bring them to a collection location, CYAFSF may be able to arrange a pickup.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink/80">
            Collection is subject to approval, service location, team availability, the quantity and condition of items, and current program needs.
          </p>

          <div className="mt-8 rounded-3xl bg-white p-5 shadow-sm md:p-6">
            <h3 className="text-xl font-extrabold text-teal">Items We May Accept</h3>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {acceptedItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.value}
                    className="flex min-h-[7.5rem] flex-col items-center justify-center rounded-2xl bg-cream px-3 py-4 text-center"
                  >
                    <Icon className="h-6 w-6 text-coral" aria-hidden="true" />
                    <span className="mt-2 text-xs font-extrabold leading-snug text-navy">
                      {item.title}
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              Please confirm acceptance with our team before preparing items for collection.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-[#F2E5D5] bg-white p-6 shadow-sm md:p-8">
          <h2 className="text-3xl font-extrabold text-teal">Request a Donation Pickup</h2>
          <p className="mt-3 text-sm leading-relaxed text-ink/70">
            Complete our Donation Pickup Request Form with your contact details, pickup location and a brief description of the items you wish to donate. Our team will review your request and contact you to discuss whether collection can be arranged.
          </p>

          {submitted ? (
            <div role="status" className="mt-8 rounded-2xl border border-teal/20 bg-teal-light p-5">
              <h3 className="text-lg font-extrabold text-navy">Your request has been sent</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/80">
                Our team will review your request and contact you to discuss whether collection can be arranged. Submitting a request does not confirm a pickup. Collection arrangements will be confirmed directly by our team.
              </p>
              <button
                type="button"
                className="btn btn-secondary mt-5"
                onClick={() => setSubmitted(false)}
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
              {Object.values(errors).some(Boolean) && (
                <p role="alert" className="text-sm font-bold text-coral">
                  Please complete the required fields before sending your request.
                </p>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className="mb-1.5 block text-sm font-bold text-navy">
                    Full Name <span className="text-coral">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={formData.fullName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    className={inputClass(errors.fullName)}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1 text-xs font-medium text-coral">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="organization" className="mb-1.5 block text-sm font-bold text-navy">
                    Organization Name (if applicable)
                  </label>
                  <input
                    id="organization"
                    name="organization"
                    type="text"
                    autoComplete="organization"
                    value={formData.organization}
                    onChange={handleChange}
                    className={inputClass(false)}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-navy">
                    Email Address <span className="text-coral">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    className={inputClass(errors.email)}
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1 text-xs font-medium text-coral">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-sm font-bold text-navy">
                    Phone Number <span className="text-coral">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    className={inputClass(errors.phone)}
                  />
                  {errors.phone && (
                    <p id="phone-error" className="mt-1 text-xs font-medium text-coral">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="address" className="mb-1.5 block text-sm font-bold text-navy">
                  Pickup Address <span className="text-coral">*</span>
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  value={formData.address}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.address)}
                  aria-describedby={errors.address ? 'address-error' : undefined}
                  className={inputClass(errors.address)}
                />
                {errors.address && (
                  <p id="address-error" className="mt-1 text-xs font-medium text-coral">
                    {errors.address}
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="donationType" className="mb-1.5 block text-sm font-bold text-navy">
                    Type of Donation <span className="text-coral">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="donationType"
                      name="donationType"
                      value={formData.donationType}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.donationType)}
                      aria-describedby={errors.donationType ? 'donationType-error' : undefined}
                      className={`${inputClass(errors.donationType)} appearance-none pr-10`}
                    >
                      <option value="">Select an option</option>
                      {acceptedItems.map((item) => (
                        <option key={item.value} value={item.value}>
                          {item.description}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
                  </div>
                  {errors.donationType && (
                    <p id="donationType-error" className="mt-1 text-xs font-medium text-coral">
                      {errors.donationType}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="quantity" className="mb-1.5 block text-sm font-bold text-navy">
                    Approximate Quantity <span className="text-coral">*</span>
                  </label>
                  <input
                    id="quantity"
                    name="quantity"
                    type="text"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="For example, 2 boxes"
                    aria-invalid={Boolean(errors.quantity)}
                    aria-describedby={errors.quantity ? 'quantity-error' : undefined}
                    className={inputClass(errors.quantity)}
                  />
                  {errors.quantity && (
                    <p id="quantity-error" className="mt-1 text-xs font-medium text-coral">
                      {errors.quantity}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="description" className="mb-1.5 block text-sm font-bold text-navy">
                  Description of Items <span className="text-coral">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows="5"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the items, their condition, and any best-before dates."
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'description-error' : undefined}
                  className={`w-full resize-none rounded-2xl border bg-white p-4 text-sm text-ink outline-none transition ${
                    errors.description
                      ? 'border-coral'
                      : 'border-slate-200 focus:border-teal focus:ring-2 focus:ring-teal/20'
                  }`}
                />
                {errors.description && (
                  <p id="description-error" className="mt-1 text-xs font-medium text-coral">
                    {errors.description}
                  </p>
                )}
              </div>

              <p className="text-sm leading-relaxed text-ink/70">
                Submitting a request does not confirm a pickup. Collection arrangements will be confirmed directly by our team.
              </p>

              {errors.form && (
                <p className="text-sm font-medium text-coral" role="alert">
                  {errors.form}
                </p>
              )}

              <button type="submit" className="btn btn-primary disabled:cursor-wait disabled:opacity-70" disabled={isSubmitting}>
                {isSubmitting ? 'Sending request...' : 'Request a Donation Pickup'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

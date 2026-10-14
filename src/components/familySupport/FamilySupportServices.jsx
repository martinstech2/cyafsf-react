// src/components/familySupport/FamilySupportServices.jsx

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  MessageCircle,
  Users,
  Compass,
  GraduationCap,
  Phone,
  CalendarHeart,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import SectionTitle from '../shared/SectionTitle.jsx';

const services = [
  {
    icon: MessageCircle,
    title: 'Family Counselling',
    description:
      'Professional counselling to help families improve communication, resolve conflicts, and strengthen relationships.',
    iconBg: 'bg-teal',
  },
  {
    icon: Users,
    title: 'Parent Support Groups',
    description:
      'Connect with other parents, share experiences, and learn strategies in a supportive environment.',
    iconBg: 'bg-[#5A7A5E]',
  },
  {
    icon: Compass,
    title: 'Resource Navigation',
    description:
      'Personalized support to help families find and access community resources, services, and programs.',
    iconBg: 'bg-gold',
  },
  {
    icon: GraduationCap,
    title: 'Parent Education Workshops',
    description:
      'Workshops on parenting skills, child development, mental wellness, and educational support.',
    iconBg: 'bg-navy',
  },
  {
    icon: Phone,
    title: 'Crisis Support',
    description:
      'Immediate support and guidance for families facing urgent challenges or difficult situations.',
    iconBg: 'bg-coral',
  },
  {
    icon: CalendarHeart,
    title: 'Family Activities & Events',
    description:
      'Community events and activities that bring families together and build connections.',
    iconBg: 'bg-teal',
  },
];

const whoWeHelpItems = [
  'Families experiencing stress or conflict',
  'Single parents seeking support',
  'Families navigating mental health challenges',
  'Newcomer and immigrant families',
  'Families facing financial or housing instability',
  'Children and youth in need of guidance and support',
];

const whoWeHelpImages = {
  left: {
    src: '/images/06_Family_Support_Housing_Protest_Approved.webp',
    alt: 'Family members on brownstone steps holding a Cancel Rent sign',
  },
  right: {
    src: '/images/05_Family_Support_Who_We_Help_Right.webp',
    alt: 'Mother and daughter speaking with a support counsellor',
  },
};

export default function FamilySupportServices() {
  return (
    <>
      <section className="py-16 md:py-20 bg-cream">
        <div className="container">
          <SectionTitle
            title="How We Support "
            highlight="Families"
            subtitle="Our family support services are designed to meet families where they are and help them move forward with confidence and hope."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
              >
                <div
                  className={`w-14 h-14 ${service.iconBg} rounded-full flex items-center justify-center mx-auto mb-5`}
                >
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-navy mb-3">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#E8EEF2]">
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-[1fr_1.15fr_1fr] gap-4 md:gap-6 lg:gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 rounded-2xl overflow-hidden shadow-sm"
            >
              <img
                src={whoWeHelpImages.left.src}
                alt={whoWeHelpImages.left.alt}
                className="w-full aspect-square object-cover object-[60%_center]"
                loading="lazy"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="col-span-2 lg:col-span-1 order-1 lg:order-2 mb-4 lg:mb-0"
            >
              <SectionTitle
                title="Who We "
                highlight="Help"
                subtitle="We support families of all shapes and backgrounds, including:"
                centered={false}
                className="mb-6"
              />

              <ul className="space-y-3 mb-8">
                {whoWeHelpItems.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                    <span className="text-ink text-sm md:text-base">{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to="/our-programs"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-coral hover:bg-coral-dark text-white font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-200 text-sm md:text-base"
              >
                Learn More About Our Programs
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="order-3 rounded-2xl overflow-hidden shadow-sm"
            >
              <img
                src={whoWeHelpImages.right.src}
                alt={whoWeHelpImages.right.alt}
                className="w-full aspect-square object-cover object-center"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

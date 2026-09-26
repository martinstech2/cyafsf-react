import {
  Apple,
  Backpack,
  CalendarDays,
  CheckCircle,
  ClipboardCheck,
  Droplets,
  Gift,
  Heart,
  HeartHandshake,
  Layers,
  Package,
  Palette,
  Shirt,
  ShoppingBag,
  Truck,
  Users,
} from 'lucide-react';

export const acceptedItems = [
  {
    value: 'school-supplies',
    title: 'School supplies',
    description: 'School supplies, backpacks and educational materials.',
    icon: Backpack,
  },
  {
    value: 'clothing',
    title: 'Clothing',
    description: 'New or gently used clothing, including winter essentials.',
    icon: Shirt,
  },
  {
    value: 'hygiene',
    title: 'Hygiene products',
    description: 'Unopened hygiene and personal-care products.',
    icon: Droplets,
  },
  {
    value: 'food',
    title: 'Non-perishable food',
    description: 'Non-perishable food within its labelled best-before or expiry date.',
    icon: Apple,
  },
  {
    value: 'care-packages',
    title: 'Care packages',
    description: 'Family care packages and approved household essentials.',
    icon: Gift,
  },
  {
    value: 'program-materials',
    title: 'Program materials',
    description: "Materials for children's activities, youth programs and family workshops.",
    icon: Palette,
  },
  {
    value: 'other',
    title: 'Other approved items',
    description: 'Other items approved by our team.',
    icon: CheckCircle,
  },
];

export const teamHelp = [
  {
    text: 'Collecting approved donations from individuals, businesses and community collection points.',
    icon: Package,
  },
  {
    text: 'Transporting donated goods to CYAFSF offices, storage facilities and program locations.',
    icon: Truck,
  },
  {
    text: 'Delivering approved essentials to eligible children, youth and families.',
    icon: HeartHandshake,
  },
  {
    text: 'Supporting school-supply drives, seasonal clothing collections and family care-package initiatives.',
    icon: Backpack,
  },
  {
    text: 'Transporting food supplies, hygiene products, educational resources and household essentials.',
    icon: ShoppingBag,
  },
  {
    text: 'Delivering materials for youth activities, family workshops and community outreach events.',
    icon: CalendarDays,
  },
  {
    text: 'Coordinating pickup and delivery arrangements with donors, staff, volunteers and community partners.',
    icon: Users,
  },
  {
    text: 'Maintaining collection and delivery records and handling donated items safely and respectfully.',
    icon: ClipboardCheck,
  },
];

export const journeySteps = [
  { label: 'You Give', icon: Heart },
  { label: 'We Collect', icon: Package },
  { label: 'We Sort and Match', icon: Layers },
  { label: 'We Deliver', icon: Truck },
  { label: 'Children, Youth and Families Benefit', icon: HeartHandshake },
];

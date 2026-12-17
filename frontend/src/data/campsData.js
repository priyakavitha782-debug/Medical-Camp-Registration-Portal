import generalHealthImg from '../assets/camps/general-health.jpg';
import eyeCheckupImg from '../assets/camps/eye-checkup.jpg';
import dentalCareImg from '../assets/camps/dental-care.jpg';
import diabetesAwarenessImg from '../assets/camps/diabetes-awareness.jpg';
import bloodDonationImg from '../assets/camps/blood-donation.jpg';
import womensHealthImg from '../assets/camps/womens-health.jpg';

/**
 * Sample Medical Camp Data (Level 2 Demonstration Only)
 *
 * Note: These entries are demonstration data to showcase camp listings,
 * card layouts, and detail views. They are not real scheduled medical events.
 * Add new camp objects to this array to display additional camps automatically.
 */
export const CAMPS_DATA = [
  {
    id: 'general-health-checkup',
    name: 'General Health Checkup Camp',
    date: 'Sample Date: January 10, 2027',
    location: 'Sample Venue: City Community Health Hall',
    category: 'Primary Care',
    timing: '9:00 AM – 3:00 PM',
    shortDescription:
      'Routine physical examinations, blood pressure monitoring, BMI checks, and general physician consultations for all age groups.',
    fullDescription:
      'This sample general health camp demonstrates how community-wide primary care outreach is presented. Visitors receive basic vital checks, preventive wellness advice, and guidance on follow-up care.',
    services: [
      'Blood pressure & pulse screening',
      'Height, weight & BMI assessment',
      'General physician consultation',
      'Basic preventive health counseling',
    ],
    image: generalHealthImg,
    imageAlt: 'Doctor checking blood pressure of a smiling patient at a General Health Checkup Camp',
  },
  {
    id: 'free-eye-checkup',
    name: 'Free Eye Checkup Camp',
    date: 'Sample Date: January 17, 2027',
    location: 'Sample Venue: Greenview Civic Auditorium',
    category: 'Vision Care',
    timing: '9:30 AM – 2:30 PM',
    shortDescription:
      'Comprehensive vision screening, eye pressure checks, and early cataract awareness led by qualified optometrists.',
    fullDescription:
      'This sample vision care camp illustrates how specialized eye outreach camps are listed. Participants can undergo quick visual acuity tests and receive guidance on corrective eyewear or specialist referrals.',
    services: [
      'Visual acuity & refraction testing',
      'Early cataract & glaucoma screening',
      'Pediatric & senior vision checks',
      'Eye hygiene & screen-care tips',
    ],
    image: eyeCheckupImg,
    imageAlt: 'Optometrist examining a patient using an eye screening device at a Free Eye Checkup Camp',
  },
  {
    id: 'dental-care-camp',
    name: 'Dental Care Camp',
    date: 'Sample Date: January 24, 2027',
    location: 'Sample Venue: Oakridge Public School Grounds',
    category: 'Oral Health',
    timing: '10:00 AM – 3:00 PM',
    shortDescription:
      'Oral hygiene check-ups, cavity screening, gum health evaluations, and preventive dental care education for families.',
    fullDescription:
      'This sample dental care camp showcases how community oral health drives are displayed. Dental professionals provide non-invasive check-ups and teach effective brushing and preventive habits.',
    services: [
      'Oral cavity & gum examination',
      'Tooth sensitivity & plaque check',
      'Children’s dental hygiene guidance',
      'Preventive oral care awareness',
    ],
    image: dentalCareImg,
    imageAlt: 'Dentist consulting with a relaxed patient at a Dental Care Camp',
  },
  {
    id: 'diabetes-awareness-camp',
    name: 'Diabetes Awareness Camp',
    date: 'Sample Date: January 31, 2027',
    location: 'Sample Venue: Central Neighborhood Clinic',
    category: 'Chronic Care',
    timing: '8:30 AM – 1:30 PM',
    shortDescription:
      'Blood glucose screening, lifestyle counseling, and practical nutrition guidance to support early diabetes detection.',
    fullDescription:
      'This sample diabetes awareness camp demonstrates how chronic condition outreach is organized. Participants learn about blood sugar monitoring, balanced meal planning, and daily physical activity.',
    services: [
      'Random & fasting blood glucose check',
      'Nutrition & balanced diet guidance',
      'Blood sugar monitoring education',
      'Foot & lifestyle care awareness',
    ],
    image: diabetesAwarenessImg,
    imageAlt: 'Nurse demonstrating a blood glucose meter and nutrition chart at a Diabetes Awareness Camp',
  },
  {
    id: 'blood-donation-camp',
    name: 'Blood Donation Camp',
    date: 'Sample Date: February 07, 2027',
    location: 'Sample Venue: Metro Youth & Red Cross Center',
    category: 'Community Drive',
    timing: '9:00 AM – 4:00 PM',
    shortDescription:
      'Safe, medically supervised voluntary blood donation drive with pre-donation hemoglobin screening and donor refreshments.',
    fullDescription:
      'This sample blood donation camp illustrates how voluntary donor drives are presented. Trained phlebotomists conduct quick eligibility checks to ensure a comfortable, safe donation experience.',
    services: [
      'Pre-donation hemoglobin & vital check',
      'Sterile, supervised blood collection',
      'Post-donation rest & refreshments',
      'Donor wellness & hydration guidance',
    ],
    image: bloodDonationImg,
    imageAlt: 'Medical phlebotomist assisting a smiling blood donor at a Blood Donation Camp',
  },
  {
    id: 'womens-health-camp',
    name: "Women's Health Camp",
    date: 'Sample Date: February 14, 2027',
    location: 'Sample Venue: Sunrise Women & Family Center',
    category: "Women's Wellness",
    timing: '9:30 AM – 3:00 PM',
    shortDescription:
      'Dedicated wellness consultations, anemia screening, maternal nutrition advice, and preventive health check-ups for women.',
    fullDescription:
      "This sample women's health camp demonstrates how focused wellness outreach is structured. Female physicians and nurses provide a welcoming space for preventive screenings and health education.",
    services: [
      'Hemoglobin & anemia screening',
      'General & maternal wellness consultation',
      'Bone & nutritional health guidance',
      'Preventive screening awareness',
    ],
    image: womensHealthImg,
    imageAlt: "Female doctor speaking warmly with a woman patient at a Women's Health Camp",
  },
];

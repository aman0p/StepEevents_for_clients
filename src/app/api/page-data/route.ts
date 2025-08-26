import { NextResponse } from 'next/server'
import {
  avatar,
  brand,
  innovation,
  onlinePresence,
  creativeMind,
  WebResultTag,
  faq,
} from '@/app/types/menu'

const avatarList: avatar[] = [
  {
    image: '/images/home/avatar_1.jpg',
    title: 'Sarah Johnson',
  },
  {
    image: '/images/home/avatar_2.jpg',
    title: 'Olivia Miller',
  },
  {
    image: '/images/home/avatar_3.jpg',
    title: 'Sophia Roberts',
  },
  {
    image: '/images/home/avatar_4.jpg',
    title: 'Isabella Clark',
  },
]

const brandList: brand[] = [
  {
    image: '/images/home/brand/district.svg',
    darkImg: '/images/home/brand/district-dark.svg',
    title: 'District',
  },
  {
    image: '/images/home/brand/comic-con.svg',
    darkImg: '/images/home/brand/comic-con.svg',
    title: 'Comic-con',
  },
  {
    image: '/images/home/brand/ministry_of_Culture_India.svg',
    darkImg: '/images/home/brand/ministry_of_Culture_India_dark.svg',
    title: 'Ministry-of-Culture',
  },
  {
    image: '/images/home/brand/BookMyShow.svg',
    darkImg: '/images/home/brand/BookMyShow_dark.svg',
    title: 'BookMyShow',
  },
  {
    image: '/images/home/brand/dreamcast.svg',
    darkImg: '/images/home/brand/dreamcast.svg',
    title: 'dreamcast',
  },
  {
    image: '/images/home/brand/tata-ipl.svg',
    darkImg: '/images/home/brand/tata-ipl.svg',
    title: 'Tata IPL',
  },
]

const innovationList: innovation[] = [
  {
    image: '/images/home/innovation/brand.svg',
    title: 'Ticketing',
    bg_color: 'bg-purple/20',
    txt_color: 'text-purple',
  },
  {
    image: '/images/home/innovation/digitalmarketing.svg',
    title: 'Registration',
    bg_color: 'bg-blue/20',
    txt_color: 'text-blue',
  },
  {
    image: '/images/home/innovation/uiux.svg',
    title: 'Gate Management',
    bg_color: 'bg-orange/20',
    txt_color: 'text-orange',
  },
  {
    image: '/images/home/innovation/analitics.svg',
    title: 'Cashless',
    bg_color: 'bg-green/20',
    txt_color: 'text-green',
  },
  {
    image: '/images/home/innovation/webdevp.svg',
    title: 'Food & Beverages',
    bg_color: 'bg-pink/20',
    txt_color: 'text-pink',
  },
]

const onlinePresenceList: onlinePresence[] = [
  {
    image: '/images/home/onlinePresence/online_img_1.jpg',
    title: 'FlowBank',
    tag: ['UX Research', 'Interface Design'],
    link: '',
  },
  {
    image: '/images/home/onlinePresence/online_img_2.jpg',
    title: 'Academy.co',
    tag: ['Product Design', 'Interaction Design'],
    link: '',
  },
  {
    image: '/images/home/onlinePresence/online_img_3.jpg',
    title: 'Genome',
    tag: ['Brand identity design', 'UX Research'],
    link: '',
  },
  {
    image: '/images/home/onlinePresence/online_img_4.jpg',
    title: 'Hotto',
    tag: ['Visual Storytelling', 'Web & Mobile Design'],
    link: '',
  },
  {
    image: '/images/home/onlinePresence/online_img_4.jpg',
    title: 'Hotto',
    tag: ['Visual Storytelling', 'Web & Mobile Design'],
    link: '',
  },
  {
    image: '/images/home/onlinePresence/online_img_4.jpg',
    title: 'Hotto',
    tag: ['Visual Storytelling', 'Web & Mobile Design'],
    link: '',
  },
]

const creativeMindList: creativeMind[] = [
  {
    image: '/images/home/creative/creative_img_1.png',
    name: 'Naman Bhardwaj',
    position: 'Co-Founder',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
  {
    image: '/images/home/creative/creative_img_2.png',
    name: 'Bushra Hena',
    position: 'Co-Founder',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
  {
    image: '/images/home/creative/creative_img_3.png',
    name: 'Titiksha Jha',
    position: 'Lead Coordinator',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
  {
    image: '/images/home/creative/creative_img_4.png',
    name: 'Aryan Nijhawan',
    position: 'Lead Coordinator',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
   {
    image: '/images/home/creative/creative_img_4.png',
    name: 'RohanPreet ',
    position: 'Lead Coordinator',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
   {
    image: '/images/home/creative/creative_img_4.png',
    name: 'Ekagar Dhawan ',
    position: 'Lead Coordinator',
    twitterLink: 'https://x.com/',
    linkedinLink: 'https://in.linkedin.com/',
  },
  
]

const WebResultTagList: WebResultTag[] = [
  {
    image: '/images/home/result/creativity.svg',
    name: 'Reliability',
    bg_color: 'bg-purple/20',
    txt_color: 'text-purple',
  },
  {
    image: '/images/home/result/innovation.svg',
    name: 'Skills',
    bg_color: 'bg-blue/20',
    txt_color: 'text-blue',
  },
  {
    image: '/images/home/result/strategy.svg',
    name: 'Strategy',
    bg_color: 'bg-orange/20',
    txt_color: 'text-orange',
  },
]



const faqList: faq[] = [
  {
    faq_que: 'what services does Step Events offer?',
    faq_ans:
      'Step Events offers end-to-end event management solutions including corporate events, college festivals, brand activations, exhibitions, weddings, social gatherings, manpower support, and volunteer management. We specialize in connecting brands, students, and communities to create impactful experiences.',
  },
  {
    faq_que: 'how to book a meeting?',
    faq_ans:
      'Booking a meeting with Step Events is simple. You can:' + '\n' +
      ' • Reach out through our official email or social media handles.' + '\n' +
      ' • Fill out the inquiry form on our website (if available).' + '\n' +
      ' • Or directly DM our coordinators for quick responses. Once we receive your request, our team will schedule a call/meeting at your convenience.',
  },
  {
    faq_que: 'What deliverables does Step Events offer to Client?',
    faq_ans:
      'Step Events ensures:' + '\n' +
      '•	Customized event planning & execution.' + '\n' +
      '•	Manpower support.' + '\n' +
      '•	Brand visibility through student & volunteer communities.' + '\n' +
      '•	Smooth coordination and on-ground execution with clear reporting.',
  },
  {
    faq_que: 'What deliverables does Step Events offer to Volunteers?',
    faq_ans:
      'For volunteers, Step Events provides:' + '\n' +
      '• Hands-on experience in event management & coordination.' + '\n' +
      '• Remuneration' + '\n' +
      '• Networking opportunities with brands and professionals.' + '\n' +
      '• Certificates & recognition for contributions.' + '\n' +
      '• Exposure to large-scale events, boosting skills and resumes.' + '\n' +
      '• Fun, engaging, and learning-driven work culture.',
  },
  {
    faq_que: 'How is pricing structured at Step Events?',
    faq_ans:
      `Pricing is tailored depending on the scale, nature, and requirements of the event. We follow a flexible model where:
	•	Small-scale/campus/community events are priced affordably.
	•	Corporate and large-scale events have customized packages.
	•	Collaboration-based events often come with shared costs and benefits.
We ensure transparent pricing, aligning with client budgets and deliverables.`,
  },
 
]




export const GET = async () => {
  return NextResponse.json({
    avatarList,
    brandList,
    innovationList,
    onlinePresenceList,
    creativeMindList,
    WebResultTagList,
    faqList,
  });
};

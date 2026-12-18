// app/contact/page.jsx
import ContactComponent from '../../components/ContactComponent';

export const metadata = {
  title: 'Contact Us',
  description:
    'Contact the MyDelhi Metro team about routes, platforms, fares or this website. We are an independent guide, not DMRC – for metro complaints call the DMRC helpline 155370.',
  keywords:
    'Delhi Metro contact, DMRC helpline, Metro customer care, Metro feedback, Metro complaints, Metro support, Delhi Metro phone number, Metro email, Metro office address, Metro customer service, Metro lost and found, Metro suggestions',
  openGraph: {
    title: 'Contact MyDelhi Metro',
    description:
      'Contact the MyDelhi Metro team about routes, platforms, fares or this website. We are an independent guide, not DMRC – for metro complaints call the DMRC helpline 155370.',
    type: 'website',
    url: 'https://mydelhimetro.in/contact',
    siteName: 'MyDelhi Metro',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact MyDelhi Metro',
    description:
      'Contact the MyDelhi Metro team about routes, platforms, fares or this website. We are an independent guide, not DMRC – for metro complaints call the DMRC helpline 155370.',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/contact',
  },
};

export default function Page() {
  return <ContactComponent />;
}
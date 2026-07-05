// app/contact/page.jsx
import ContactComponent from '../../components/ContactComponent';

export const metadata = {
  title: 'Contact Delhi Metro - Customer Care & Support | DMRC',
  description:
    'Get in touch with Delhi Metro customer care. Find helpline numbers, email support, office address, and send feedback or complaints online.',
  keywords:
    'Delhi Metro contact, DMRC helpline, Metro customer care, Metro feedback, Metro complaints, Metro support, Delhi Metro phone number, Metro email, Metro office address, Metro customer service, Metro lost and found, Metro suggestions',
  openGraph: {
    title: 'Contact Delhi Metro - Customer Care & Support | DMRC',
    description:
      'Get in touch with Delhi Metro customer care. Find helpline numbers, email support, office address, and send feedback or complaints online.',
    type: 'website',
    url: 'https://mydelhimetro.in/contact',
    siteName: 'Delhi Metro Guide',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Delhi Metro - Customer Care & Support | DMRC',
    description:
      'Get in touch with Delhi Metro customer care. Find helpline numbers, email support, office address, and send feedback or complaints online.',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/contact',
  },
};

export default function Page() {
  return <ContactComponent />;
}
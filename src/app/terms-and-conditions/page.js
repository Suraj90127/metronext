// app/terms-and-conditions/page.jsx
import TermsAndConditionsComponent from '../../components/TermsAndConditionsComponent';

export const metadata = {
  title: 'Terms & Conditions - Delhi Metro Guide | Legal Agreement',
  description:
    'Read the Terms and Conditions for Delhi Metro Guide. Learn about service usage, user responsibilities, intellectual property, and legal disclaimers for our Delhi Metro navigation platform.',
  keywords:
    'Delhi Metro terms, DMRC terms, Metro service terms, Metro user agreement, Delhi Metro legal, Metro platform terms, Metro terms of service, Delhi Metro disclaimer, Metro guide terms, Delhi Metro T&C',
  openGraph: {
    title: 'Terms & Conditions - Delhi Metro Guide | Legal Agreement',
    description:
      'Read the Terms and Conditions for Delhi Metro Guide. Learn about service usage, user responsibilities, intellectual property, and legal disclaimers for our Delhi Metro navigation platform.',
    type: 'article',
    url: 'https://mydelhimetro.in/terms-and-conditions',
    siteName: 'Delhi Metro Guide',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms & Conditions - Delhi Metro Guide | Legal Agreement',
    description:
      'Read the Terms and Conditions for Delhi Metro Guide. Learn about service usage, user responsibilities, intellectual property, and legal disclaimers for our Delhi Metro navigation platform.',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/terms-and-conditions',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function Page() {
  return <TermsAndConditionsComponent />;
}
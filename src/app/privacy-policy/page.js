// app/privacy-policy/page.jsx
import PrivacyPolicyComponent from '../../components/PrivacyPolicyComponent';

export const metadata = {
  title: 'Privacy Policy - Delhi Metro Data Protection & Privacy | DMRC',
  description:
    'Read the privacy policy for Delhi Metro Route Finder. Learn how we collect, use, and protect your personal data in compliance with Google AdSense policies.',
  keywords:
    'Delhi Metro privacy policy, DMRC privacy policy, Metro data protection, Metro user privacy, Metro cookie policy, Metro terms of service, Metro data security, Metro user information, Metro privacy rights, Metro GDPR compliance',
  openGraph: {
    title: 'Privacy Policy - Delhi Metro Data Protection & Privacy | DMRC',
    description:
      'Read the privacy policy for Delhi Metro Route Finder. Learn how we collect, use, and protect your personal data in compliance with Google AdSense policies.',
    type: 'article',
    url: 'https://mydelhimetro.in/privacy-policy',
    siteName: 'Delhi Metro Guide',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy - Delhi Metro Data Protection & Privacy | DMRC',
    description:
      'Read the privacy policy for Delhi Metro Route Finder. Learn how we collect, use, and protect your personal data in compliance with Google AdSense policies.',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/privacy-policy',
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
  return <PrivacyPolicyComponent />;
}
// app/disclaimer/page.jsx
import DisclaimerComponent from '../../components/DisclaimerComponent';

export const metadata = {
  title: 'Disclaimer - Delhi Metro Guide | Independent Information Platform',
  description:
    'Read the disclaimer for Delhi Metro Guide. Understand that this is an independent information platform, not affiliated with DMRC. Learn about service limitations and user responsibilities.',
  keywords:
    'Delhi Metro disclaimer, DMRC disclaimer, Metro guide disclaimer, independent metro platform, Delhi Metro information, DMRC independent guide, Metro service disclaimer, Delhi Metro user notice',
  openGraph: {
    title: 'Disclaimer - Delhi Metro Guide | Independent Information Platform',
    description:
      'Read the disclaimer for Delhi Metro Guide. Understand that this is an independent information platform, not affiliated with DMRC. Learn about service limitations and user responsibilities.',
    type: 'article',
    url: 'https://mydelhimetro.in/disclaimer',
    siteName: 'Delhi Metro Guide',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Disclaimer - Delhi Metro Guide | Independent Information Platform',
    description:
      'Read the disclaimer for Delhi Metro Guide. Understand that this is an independent information platform, not affiliated with DMRC. Learn about service limitations and user responsibilities.',
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/disclaimer',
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
  return <DisclaimerComponent />;
}
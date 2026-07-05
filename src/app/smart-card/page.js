// app/delhi-metro-smart-card/page.jsx
import SmartCardComponent from '../../components/SmartCardComponent';

export const metadata = {
  title: 'Delhi Metro Smart Card - Benefits, Recharge & Application | DMRC',
  description:
    'Get Delhi Metro Smart Card for 10% fare discount, fast entry, and easy recharge. Learn about benefits, card types, recharge options, and how to apply online.',
  keywords:
    'Delhi Metro smart card, Metro card recharge, Metro card online, Metro card benefits, Metro card application, Metro card balance, Metro card registration, Metro card discount, Metro card recharge online, DMRC smart card, Metro travel card, Metro card purchase, Delhi Metro card price, Smart card validity, Metro card security deposit',
  openGraph: {
    title: 'Delhi Metro Smart Card - Benefits, Recharge & Application | DMRC',
    description:
      'Get Delhi Metro Smart Card for 10% fare discount, fast entry, and easy recharge. Learn about benefits, card types, recharge options, and how to apply online.',
    type: 'article',
    url: 'https://mydelhimetro.in/delhi-metro-smart-card',
    siteName: 'Delhi Metro Guide',
    images: [
      {
        url: 'https://mydelhimetro.in/images/smart-card-og.jpg',
        width: 1200,
        height: 630,
        alt: 'Delhi Metro Smart Card',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Delhi Metro Smart Card - Benefits, Recharge & Application | DMRC',
    description:
      'Get Delhi Metro Smart Card for 10% fare discount, fast entry, and easy recharge. Learn about benefits, card types, recharge options, and how to apply online.',
    images: ['https://mydelhimetro.in/images/smart-card-og.jpg'],
  },
  alternates: {
    canonical: 'https://mydelhimetro.in/delhi-metro-smart-card',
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
  return <SmartCardComponent />;
}
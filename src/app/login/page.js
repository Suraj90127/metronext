import React from 'react';
import LoginPage from '../../components/LoginPage';

export const metadata = {
  title: 'Login | Delhi Metro Route Planner',
  description: 'Sign in to access saved routes, favourites and a more personalised Delhi Metro experience.',
  robots: { index: false, follow: true },
};

export default function Page() {
  return <LoginPage />;
}

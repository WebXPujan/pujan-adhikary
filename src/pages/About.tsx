
import React from 'react';
import { NavBarDemo } from '@/components/NavBarDemo';
import TunnelTimeline from '../components/TunnelTimeline';
import SocialPresence from '@/components/SocialPresence';
import Footer from '@/components/Footer';

const AboutPage = () => {
  return (
    <>
      <NavBarDemo />
      <TunnelTimeline />
      <SocialPresence />
      <Footer />
    </>
  );
};

export default AboutPage;

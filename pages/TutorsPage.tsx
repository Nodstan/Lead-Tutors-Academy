import React from 'react';
import FeaturedTutors from '../components/FeaturedTutors';
import SocialProof from '../components/SocialProof';
import SubjectDirectory from '../components/SubjectDirectory';
import TutorsHero from '../components/TutorsHero';

const TutorsPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      <TutorsHero />
      <FeaturedTutors />
      <SocialProof />
      <SubjectDirectory />
    </div>
  );
};

export default TutorsPage;

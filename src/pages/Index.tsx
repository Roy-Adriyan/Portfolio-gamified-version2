import { Helmet } from 'react-helmet-async';
import GameWorld from '@/components/GameWorld';
import { personalInfo } from '@/data/resumeData';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>RetroQuest | {personalInfo.name} - {personalInfo.title}</title>
        <meta 
          name="description" 
          content={`Explore ${personalInfo.name}'s interactive pixel-art portfolio. Navigate through a gamified world to discover skills, projects, and achievements.`} 
        />
        <meta name="keywords" content="portfolio, developer, pixel art, retro, gamified, interactive resume" />
        <meta property="og:title" content={`RetroQuest | ${personalInfo.name}`} />
        <meta property="og:description" content="An interactive pixel-art portfolio experience" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://retroquest.dev" />
      </Helmet>
      
      <main className="min-h-screen">
        <GameWorld />
      </main>
    </>
  );
};

export default Index;

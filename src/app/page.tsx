import {
  HeroSection,
  AboutSection,
  SkillsSection,
  ProjectsSection,
  ExperienceSection,
  ContactSection,
  Footer,
  Navigation,
} from "@/components/portfolio";
import {
  defaultProfile,
  defaultSkills,
  defaultProjects,
  defaultExperiences,
  defaultEducation,
  defaultSocialLinks,
} from "@/types/portfolio";

// This is a server component that provides default data
// The portfolio can be updated via Google Sheets integration
export default function PortfolioPage() {
  // Use default data (can be replaced with data from Google Sheets)
  const profile = defaultProfile;
  const skills = defaultSkills;
  const projects = defaultProjects;
  const experiences = defaultExperiences;
  const education = defaultEducation;
  const socialLinks = defaultSocialLinks;

  return (
    <main className="min-h-screen flex flex-col">
      <Navigation />
      
      <div className="flex-1">
        <HeroSection profile={profile} socialLinks={socialLinks} />
        <AboutSection profile={profile} />
        <SkillsSection skills={skills} />
        <ProjectsSection projects={projects} />
        <ExperienceSection experiences={experiences} />
        <ContactSection profile={profile} socialLinks={socialLinks} />
      </div>
      
      <Footer profile={profile} socialLinks={socialLinks} />
    </main>
  );
}

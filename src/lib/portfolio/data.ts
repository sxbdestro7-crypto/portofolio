// Portfolio Data Utilities
// Handles fetching and caching portfolio data from Google Sheets or fallback to defaults

import { db } from "@/lib/db";
import {
  type Profile,
  type Skill,
  type Project,
  type Experience,
  type Education,
  type SocialLink,
  type PortfolioData,
  type GoogleSheetConfig,
  defaultProfile,
  defaultSkills,
  defaultProjects,
  defaultExperiences,
  defaultEducation,
  defaultSocialLinks,
  DEFAULT_GOOGLE_SHEET_ID,
} from "@/types/portfolio";

// Cache duration in milliseconds (1 hour)
const CACHE_DURATION = 60 * 60 * 1000;

/**
 * Parse Google Sheets CSV response into array of objects
 */
function parseCSV(csvText: string): Record<string, string>[] {
  const lines = csvText.trim().split("\n");
  if (lines.length < 2) return [];

  const headers = lines[0].split(",").map((h) => h.trim().replace(/"/g, ""));
  const result: Record<string, string>[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(",").map((v) => v.trim().replace(/"/g, ""));
    const obj: Record<string, string> = {};
    headers.forEach((header, index) => {
      obj[header] = values[index] || "";
    });
    result.push(obj);
  }

  return result;
}

/**
 * Fetch data from a published Google Sheet
 */
async function fetchFromGoogleSheet(
  sheetId: string,
  range: string
): Promise<Record<string, string>[]> {
  try {
    // Use the public CSV export URL (no API key needed for published sheets)
    const url = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&range=${encodeURIComponent(range)}`;
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Failed to fetch from Google Sheet: ${response.status}`);
    }

    const csvText = await response.text();
    return parseCSV(csvText);
  } catch (error) {
    console.error("Error fetching from Google Sheet:", error);
    return [];
  }
}

/**
 * Parse skills from sheet data
 */
function parseSkillsFromSheet(data: Record<string, string>[]): Skill[] {
  return data.map((row, index) => ({
    id: row.id || `skill-${index}`,
    name: row.name || "",
    category: row.category || "Other",
    level: parseInt(row.level) || 50,
    icon: row.icon,
    order: parseInt(row.order) || index,
  }));
}

/**
 * Parse projects from sheet data
 */
function parseProjectsFromSheet(data: Record<string, string>[]): Project[] {
  return data.map((row, index) => ({
    id: row.id || `project-${index}`,
    title: row.title || "",
    description: row.description || "",
    longDesc: row.longDesc || row.long_description,
    image: row.image,
    demoUrl: row.demoUrl || row.demo_url,
    githubUrl: row.githubUrl || row.github_url,
    technologies: row.technologies ? row.technologies.split(",").map((t) => t.trim()) : [],
    featured: row.featured === "true" || row.featured === "1",
    order: parseInt(row.order) || index,
  }));
}

/**
 * Parse experiences from sheet data
 */
function parseExperiencesFromSheet(data: Record<string, string>[]): Experience[] {
  return data.map((row, index) => ({
    id: row.id || `exp-${index}`,
    company: row.company || "",
    position: row.position || "",
    location: row.location,
    startDate: row.startDate || row.start_date || "",
    endDate: row.endDate || row.end_date || null,
    description: row.description || "",
    achievements: row.achievements ? row.achievements.split("|").map((a) => a.trim()) : [],
    order: parseInt(row.order) || index,
  }));
}

/**
 * Parse education from sheet data
 */
function parseEducationFromSheet(data: Record<string, string>[]): Education[] {
  return data.map((row, index) => ({
    id: row.id || `edu-${index}`,
    institution: row.institution || "",
    degree: row.degree || "",
    field: row.field,
    startDate: row.startDate || row.start_date || "",
    endDate: row.endDate || row.end_date || null,
    description: row.description,
    order: parseInt(row.order) || index,
  }));
}

/**
 * Parse social links from sheet data
 */
function parseSocialLinksFromSheet(data: Record<string, string>[]): SocialLink[] {
  return data.map((row, index) => ({
    id: row.id || `social-${index}`,
    platform: row.platform || "",
    url: row.url || "",
    icon: row.icon,
    order: parseInt(row.order) || index,
  }));
}

/**
 * Get cached data from database
 */
async function getCachedData(section: string): Promise<string | null> {
  try {
    const cached = await db.portfolioCache.findUnique({
      where: { section },
    });

    if (cached && Date.now() - cached.updatedAt.getTime() < CACHE_DURATION) {
      return cached.data;
    }

    return null;
  } catch (error) {
    console.error("Error getting cached data:", error);
    return null;
  }
}

/**
 * Save data to cache
 */
async function setCachedData(section: string, data: string): Promise<void> {
  try {
    await db.portfolioCache.upsert({
      where: { section },
      update: { data },
      create: { section, data },
    });
  } catch (error) {
    console.error("Error setting cached data:", error);
  }
}

/**
 * Fetch portfolio data with Google Sheets integration
 */
export async function fetchPortfolioData(
  config?: Partial<GoogleSheetConfig>
): Promise<PortfolioData> {
  const sheetId = config?.sheetId || DEFAULT_GOOGLE_SHEET_ID;

  // If no Google Sheet configured, return default data
  if (!sheetId) {
    return {
      profile: defaultProfile,
      skills: defaultSkills,
      projects: defaultProjects,
      experiences: defaultExperiences,
      education: defaultEducation,
      socialLinks: defaultSocialLinks,
    };
  }

  // Try to get from cache first
  const cachedProfile = await getCachedData("profile");
  const cachedSkills = await getCachedData("skills");
  const cachedProjects = await getCachedData("projects");
  const cachedExperiences = await getCachedData("experiences");
  const cachedEducation = await getCachedData("education");
  const cachedSocialLinks = await getCachedData("socialLinks");

  // If all cached, return cached data
  if (
    cachedProfile &&
    cachedSkills &&
    cachedProjects &&
    cachedExperiences &&
    cachedEducation &&
    cachedSocialLinks
  ) {
    return {
      profile: JSON.parse(cachedProfile),
      skills: JSON.parse(cachedSkills),
      projects: JSON.parse(cachedProjects),
      experiences: JSON.parse(cachedExperiences),
      education: JSON.parse(cachedEducation),
      socialLinks: JSON.parse(cachedSocialLinks),
    };
  }

  // Fetch fresh data from Google Sheets
  try {
    const ranges = config?.ranges || {};

    // Fetch all data in parallel
    const [profileData, skillsData, projectsData, experiencesData, educationData, socialLinksData] =
      await Promise.all([
        ranges.profile ? fetchFromGoogleSheet(sheetId, ranges.profile) : Promise.resolve([]),
        ranges.skills ? fetchFromGoogleSheet(sheetId, ranges.skills) : Promise.resolve([]),
        ranges.projects ? fetchFromGoogleSheet(sheetId, ranges.projects) : Promise.resolve([]),
        ranges.experiences
          ? fetchFromGoogleSheet(sheetId, ranges.experiences)
          : Promise.resolve([]),
        ranges.education ? fetchFromGoogleSheet(sheetId, ranges.education) : Promise.resolve([]),
        ranges.socialLinks
          ? fetchFromGoogleSheet(sheetId, ranges.socialLinks)
          : Promise.resolve([]),
      ]);

    // Parse and merge with defaults
    const profile: Profile =
      profileData.length > 0
        ? {
            name: profileData[0].name || defaultProfile.name,
            age: parseInt(profileData[0].age) || defaultProfile.age,
            title: profileData[0].title || defaultProfile.title,
            tagline: profileData[0].tagline || defaultProfile.tagline,
            bio: profileData[0].bio || defaultProfile.bio,
            email: profileData[0].email || defaultProfile.email,
            phone: profileData[0].phone || defaultProfile.phone,
            location: profileData[0].location || defaultProfile.location,
            website: profileData[0].website || defaultProfile.website,
            avatar: profileData[0].avatar,
            resume: profileData[0].resume,
          }
        : defaultProfile;

    const skills = skillsData.length > 0 ? parseSkillsFromSheet(skillsData) : defaultSkills;
    const projects =
      projectsData.length > 0 ? parseProjectsFromSheet(projectsData) : defaultProjects;
    const experiences =
      experiencesData.length > 0
        ? parseExperiencesFromSheet(experiencesData)
        : defaultExperiences;
    const education =
      educationData.length > 0 ? parseEducationFromSheet(educationData) : defaultEducation;
    const socialLinks =
      socialLinksData.length > 0 ? parseSocialLinksFromSheet(socialLinksData) : defaultSocialLinks;

    // Cache the data
    await Promise.all([
      setCachedData("profile", JSON.stringify(profile)),
      setCachedData("skills", JSON.stringify(skills)),
      setCachedData("projects", JSON.stringify(projects)),
      setCachedData("experiences", JSON.stringify(experiences)),
      setCachedData("education", JSON.stringify(education)),
      setCachedData("socialLinks", JSON.stringify(socialLinks)),
    ]);

    return { profile, skills, projects, experiences, education, socialLinks };
  } catch (error) {
    console.error("Error fetching portfolio data:", error);
    // Return defaults on error
    return {
      profile: defaultProfile,
      skills: defaultSkills,
      projects: defaultProjects,
      experiences: defaultExperiences,
      education: defaultEducation,
      socialLinks: defaultSocialLinks,
    };
  }
}

/**
 * Get profile data
 */
export async function getProfile(): Promise<Profile> {
  const { profile } = await fetchPortfolioData();
  return profile;
}

/**
 * Get skills data
 */
export async function getSkills(): Promise<Skill[]> {
  const { skills } = await fetchPortfolioData();
  return skills.sort((a, b) => a.order - b.order);
}

/**
 * Get projects data
 */
export async function getProjects(): Promise<Project[]> {
  const { projects } = await fetchPortfolioData();
  return projects.sort((a, b) => a.order - b.order);
}

/**
 * Get featured projects
 */
export async function getFeaturedProjects(): Promise<Project[]> {
  const projects = await getProjects();
  return projects.filter((p) => p.featured);
}

/**
 * Get experiences data
 */
export async function getExperiences(): Promise<Experience[]> {
  const { experiences } = await fetchPortfolioData();
  return experiences.sort((a, b) => a.order - b.order);
}

/**
 * Get education data
 */
export async function getEducation(): Promise<Education[]> {
  const { education } = await fetchPortfolioData();
  return education.sort((a, b) => a.order - b.order);
}

/**
 * Get social links data
 */
export async function getSocialLinks(): Promise<SocialLink[]> {
  const { socialLinks } = await fetchPortfolioData();
  return socialLinks.sort((a, b) => a.order - b.order);
}

/**
 * Clear cache
 */
export async function clearPortfolioCache(): Promise<void> {
  try {
    await db.portfolioCache.deleteMany({});
  } catch (error) {
    console.error("Error clearing cache:", error);
  }
}

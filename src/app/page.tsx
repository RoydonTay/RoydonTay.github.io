import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import About from "../components/About.jsx";
import ArticlesSection from "../components/ArticlesSection.jsx";
import ExperienceSection from "../components/ExperienceSection.jsx";
import ProjectsSection from "../components/ProjectsSection.jsx";
import SkillsSection from "../components/SkillsSection.jsx";
import Footer from "../components/Footer.jsx";
import { getPublishedPosts } from "../lib/notion";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

export default async function HomePage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <ArticlesSection posts={posts} />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
      </main>
      <Footer />
    </>
  );
}

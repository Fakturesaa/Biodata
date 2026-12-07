import "./App.css";
import ProfileCard from "./components/ProfileCard";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectGallery from "./components/ProjectGallery";
import ContactSection from "./components/ContactSection";

function App() {
    return (
        <>
            <ProfileCard />
            <AboutSection />
            <SkillsSection />
            <ProjectGallery />
            <ContactSection />
        </>
    );
}

export default App;

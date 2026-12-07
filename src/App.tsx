import { useEffect, useState } from "react";
import "./App.css";
import ProfileCard from "./components/ProfileCard";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ProjectGallery from "./components/ProjectGallery";
import ContactSection from "./components/ContactSection";

function App() {
    const [theme, setTheme] = useState<"dark" | "light">(() => {
        try {
            return window.localStorage.getItem("portfolio-theme") === "light"
                ? "light"
                : "dark";
        } catch {
            return "dark";
        }
    });

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        try {
            window.localStorage.setItem("portfolio-theme", theme);
        } catch {
            // The selected theme still works for this page view if storage is unavailable.
        }
    }, [theme]);

    function toggleTheme() {
        setTheme((currentTheme) => currentTheme === "dark" ? "light" : "dark");
    }

    return (
        <>
            <ProfileCard theme={theme} onToggleTheme={toggleTheme} />
            <AboutSection />
            <SkillsSection />
            <ProjectGallery />
            <ContactSection />
        </>
    );
}

export default App;

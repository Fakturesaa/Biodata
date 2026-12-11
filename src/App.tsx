import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { flushSync } from "react-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "./App.css";
import ProfileCard from "./components/ProfileCard";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import HobbiesSection from "./components/HobbiesSection";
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

    useEffect(() => {
        const lenis = new Lenis({
            autoRaf: true,
            anchors: true,
            lerp: 0.09,
            prevent: (element) => element.closest(".project-modal") !== null,
        });

        return () => lenis.destroy();
    }, []);

    useEffect(() => {
        const revealElements = document.querySelectorAll<HTMLElement>("[data-reveal]");
        const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (!("IntersectionObserver" in window) || prefersReducedMotion) {
            revealElements.forEach((element) => element.classList.add("is-visible"));
            return;
        }

        document.documentElement.classList.add("motion-ready");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -8% 0px" },
        );

        revealElements.forEach((element) => observer.observe(element));

        return () => {
            observer.disconnect();
            document.documentElement.classList.remove("motion-ready");
        };
    }, []);

    function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
        const nextTheme = theme === "dark" ? "light" : "dark";
        const buttonBounds = event.currentTarget.getBoundingClientRect();
        const root = document.documentElement;
        const transitionDocument = document as Document & {
            startViewTransition?: (update: () => void) => unknown;
        };

        root.style.setProperty("--theme-transition-x", `${buttonBounds.left + buttonBounds.width / 2}px`);
        root.style.setProperty("--theme-transition-y", `${buttonBounds.top + buttonBounds.height / 2}px`);

        if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
            || !transitionDocument.startViewTransition
        ) {
            setTheme(nextTheme);
            return;
        }

        transitionDocument.startViewTransition(() => {
            flushSync(() => setTheme(nextTheme));
            root.dataset.theme = nextTheme;
        });
    }

    return (
        <>
            <ProfileCard theme={theme} onToggleTheme={toggleTheme} />
            <AboutSection />
            <SkillsSection />
            <HobbiesSection />
            <ProjectGallery />
            <ContactSection />
        </>
    );
}

export default App;

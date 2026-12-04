import "./App.css";
import ProfileCard from "./components/ProfileCard";
import BiodataCard from "./components/BiodataCard";
import HobbyCard from "./components/HobbyCard";
import ProjectCard from "./components/ProjectCard";

function App() {
    return (
        <main className="container">
            <ProfileCard/>
            <div className="content-grid">
                <BiodataCard/>
                <HobbyCard/>
            </div>

            <ProjectCard/>

            <footer>
                &copy; 2026 Anif Fakturesa Ravael. All rights reserved.
            </footer>
        </main>
    );
}

export default App;
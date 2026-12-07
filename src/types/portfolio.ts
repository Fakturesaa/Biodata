export type SkillGroup = {
    title: string;
    skills: string[];
};

export type Project = {
    title: string;
    category: string;
    year: number;
    description: string;
    technologies: string[];
    demoUrl: string;
    githubUrl: string;
};

export type PortfolioData = {
    profile: {
        name: string;
        role: string;
        location: string;
        introduction: string;
    };

    text: {
        navAbout: string;
        navSkills: string;
        navProjects: string;
        navContact: string;
        aboutTitle: string;
        skillsTitle: string;
        projectsTitle: string;
        contactTitle: string;
        allTechnologies: string;
        closeProject: string;
        viewDemo: string;
        viewCode: string;
        githubLabel: string;
        instagramLabel: string;
    };

    about: string[];
    skillGroups: SkillGroup[];
    projects: Project[];
    contact: {
        email: string;
        github: string;
        instagram: string;
    };


};
export interface Project{
    title: string;
    description: string;
    technologies: string[];
    projectLink: string;
    demoLink: string;
    image: string;
}
export interface Blog{
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    slug: string;
}export interface Certificate{
    title: string;
    // description: string;
    link: string;
    image: string;
}
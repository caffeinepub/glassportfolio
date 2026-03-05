import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BlogPost {
    title: string;
    readingTime: bigint;
    date: string;
    slug: string;
    excerpt: string;
    category: string;
}
export interface ContactMessage {
    id: bigint;
    subject: string;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export type Time = bigint;
export interface Skill {
    name: string;
    proficiency: bigint;
    category: string;
}
export interface Experience {
    endDate?: string;
    role: string;
    description: string;
    company: string;
    technologies: Array<string>;
    startDate: string;
}
export interface Project {
    title: string;
    featured: boolean;
    description: string;
    githubUrl: string;
    liveUrl: string;
    techStack: Array<string>;
}
export interface Testimonial {
    role: string;
    quote: string;
    author: string;
    company: string;
    rating: bigint;
    avatar: string;
}
export interface backendInterface {
    deleteContactMessage(id: bigint): Promise<void>;
    getBlogPosts(): Promise<Array<BlogPost>>;
    getContactMessages(): Promise<Array<ContactMessage>>;
    getExperiences(): Promise<Array<Experience>>;
    getProjects(): Promise<Array<Project>>;
    getSkills(): Promise<Array<Skill>>;
    getTestimonials(): Promise<Array<Testimonial>>;
    submitContactMessage(name: string, email: string, subject: string, message: string): Promise<void>;
}

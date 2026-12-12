import { cdn } from "@/lib/cdn";

export const FOUNDERS = [
    {
        id: 5,
        name: "Michael Amero",
        designation: "Director & Shareholder",
        image: "/team/michael-amero.webp",
    },
    {
        id: 1,
        name: "Satish Kumar Saride",
        designation: "Co-Founder & CEO",
        image: cdn("media/satish.webp"),
        link: "https://www.linkedin.com/in/saridesatishkumar/"
    },
    {
        id: 2,
        name: "Sekhar Javvadi",
        designation: "Co-Founder & CTO",
        image: cdn("media/sekhar.webp"),
        link: "https://www.linkedin.com/in/sekhar-javvadi/"
    },
    {
        id: 3,
        name: "Hemanth Kumar",
        designation: "Co-Founder",
        image: cdn("media/hemanth.webp"),
        link: "https://www.linkedin.com/in/hemanth-kumar-veeranala-967ba318a/"
    },
    {
        id: 4,
        name: "Naveen Kumar",
        designation: "Co-Founder & Head of Product Design",
        image: cdn("media/naveen.webp"),
        link: "https://www.linkedin.com/in/naveen-kumar-atava-318ba318a/"
    },
];

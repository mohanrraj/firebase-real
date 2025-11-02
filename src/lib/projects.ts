import { PlaceHolderImages } from "./placeholder-images";

export interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: (typeof PlaceHolderImages)[number];
  logo: (typeof PlaceHolderImages)[number];
  amenities: string[];
  gallery: {
    poster: (typeof PlaceHolderImages)[number];
    layout: (typeof PlaceHolderImages)[number];
    site: (typeof PlaceHolderImages)[number];
  };
}

const findImage = (id: string) => PlaceHolderImages.find(img => img.id === id)!;

export const projects: Project[] = [
  {
    id: 1,
    title: "The Sapphire Residences",
    description: "Luxury living in the heart of the city.",
    longDescription: "The Sapphire Residences offer an unparalleled living experience with breathtaking city views, state-of-the-art amenities, and exquisite design. Each residence is a masterpiece of modern architecture, providing a sanctuary of comfort and elegance. Located in the bustling urban center, you are just steps away from fine dining, premium shopping, and cultural landmarks.",
    image: findImage("project-1"),
    logo: findImage("project-logo-default"),
    amenities: ["Infinity Pool", "24/7 Security", "Fitness Center", "Rooftop Garden", "Smart Home System", "Concierge Service"],
    gallery: {
      poster: findImage("gallery-poster"),
      layout: findImage("gallery-layout"),
      site: findImage("gallery-site"),
    },
  },
  // To keep it concise, we'll generate the rest of the projects programmatically for this example.
  // In a real app, these would be unique.
  ...Array.from({ length: 9 }, (_, i) => {
    const projectNum = i + 2;
    return {
      id: projectNum,
      title: findImage(`project-${projectNum}`).description,
      description: `A new standard in modern ${projectNum % 2 === 0 ? 'urban' : 'suburban'} living.`,
      longDescription: `Experience the future of living at ${findImage(`project-${projectNum}`).description}. This development combines cutting-edge design with sustainable practices to create a harmonious environment. With spacious layouts, premium finishes, and a vibrant community atmosphere, it's more than a home—it's a lifestyle.`,
      image: findImage(`project-${projectNum}`),
      logo: findImage("project-logo-default"),
      amenities: ["Community Hall", "Children's Play Area", "Gymnasium", "Landscaped Gardens", "Power Backup", "Visitor Parking"],
      gallery: {
        poster: findImage("gallery-poster"),
        layout: findImage("gallery-layout"),
        site: findImage("gallery-site"),
      },
    };
  }),
];

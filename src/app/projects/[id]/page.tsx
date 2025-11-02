import { projects, type Project } from '@/lib/projects';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, ArrowLeft, Home, MessageCircle } from 'lucide-react';
import LocationMap from '@/components/location-map';

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id.toString() === params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-8 md:py-16">
        <header className="mb-8 md:mb-12 text-center">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary mb-2">
            {project.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            {project.description}
          </p>
        </header>

        <Card className="mb-8 md:mb-12 overflow-hidden shadow-lg">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <Image
                  src={project.image.imageUrl}
                  alt={project.title}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                  data-ai-hint={project.image.imageHint}
                />
              </div>
              <div className="lg:col-span-2 p-6 md:p-10 flex flex-col justify-center bg-card">
                 <Image
                    src={project.logo.imageUrl}
                    alt={`${project.title} logo`}
                    width={150}
                    height={75}
                    className="mb-6"
                    data-ai-hint={project.logo.imageHint}
                  />
                <p className="text-base text-foreground leading-relaxed">
                  {project.longDescription}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-8 md:mb-12">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-primary">Amenities & Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid grid-cols-2 gap-4">
                {project.amenities.map((amenity, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent" />
                    <span className="text-foreground">{amenity}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
          
          <Card className="shadow-lg">
             <CardHeader>
                <CardTitle className="font-headline text-2xl text-primary">Project Gallery</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Image src={project.gallery.poster.imageUrl} alt="Project Poster" width={400} height={600} className="rounded-lg shadow-md object-cover w-full h-auto" data-ai-hint={project.gallery.poster.imageHint} />
                    <Image src={project.gallery.layout.imageUrl} alt="Project Layout" width={600} height={400} className="rounded-lg shadow-md object-cover w-full h-auto" data-ai-hint={project.gallery.layout.imageHint} />
                    <Image src={project.gallery.site.imageUrl} alt="Project Site" width={600} height={400} className="rounded-lg shadow-md object-cover w-full h-auto" data-ai-hint={project.gallery.site.imageHint} />
                </div>
            </CardContent>
          </Card>
        </div>

        <LocationMap />
        
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <Button asChild variant="outline">
            <Link href="/#projects">
              <ArrowLeft /> Go Back
            </Link>
          </Button>
          <Button asChild>
            <Link href="/">
              <Home /> Home
            </Link>
          </Button>
          <Button asChild variant="accent" className="bg-accent hover:bg-accent/90">
             <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                <MessageCircle /> Inquiry
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

const videoLinks = [
  "https://www.youtube.com/embed/g3y2o2y7a9k", // Luxury apartment tour
  "https://www.youtube.com/embed/f3y_Pu_tA4s", // Modern house design
  "https://www.youtube.com/embed/CZbj_Iu2cM8", // Architectural visualization
];

export default function MediaShowcase() {
  return (
    <section className="bg-secondary">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            Explore Our Stunning Visuals
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Take a virtual tour and experience the art of architecture and design through our curated video collection.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videoLinks.map((link, index) => (
            <div key={index} className="aspect-video overflow-hidden rounded-lg shadow-xl">
              <iframe
                className="w-full h-full"
                src={link}
                title={`YouTube video player ${index + 1}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { cn } from "@/lib/utils";

interface LocationMapProps {
  className?: string;
}

export default function LocationMap({ className }: LocationMapProps) {
  return (
    <div className={cn("overflow-hidden rounded-lg shadow-lg bg-card p-4", className)}>
        <h3 className="font-headline text-2xl text-primary mb-4">Our Location</h3>
      <iframe
        className="w-full h-[400px] border-0 rounded-md"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613507802!3d-6.194741395514849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3d2ad6e1e0e9bcc8!2sNational%20Monument!5e0!3m2!1sen!2sid!4v1621833215849!5m2!1sen!2sid"
      ></iframe>
    </div>
  );
}

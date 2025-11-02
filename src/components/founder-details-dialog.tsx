"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { expandFounderBio } from "@/ai/flows/founder-bio-expansion";
import MilestoneCounter from "./milestone-counter";
import { Building, Users, Calendar, ArrowRight, Loader2, Sparkles, Home, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Separator } from "./ui/separator";

interface FounderDetailsDialogProps {
  shortBio: string;
}

export default function FounderDetailsDialog({ shortBio }: FounderDetailsDialogProps) {
  const [expandedBio, setExpandedBio] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleExpandBio = async () => {
    setIsLoading(true);
    try {
      const result = await expandFounderBio({ founderDescription: shortBio });
      setExpandedBio(result.expandedBio);
    } catch (error) {
      console.error("Failed to expand bio:", error);
      setExpandedBio("Failed to load more details. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const milestones = [
    { icon: Building, endValue: 50, label: "Projects Delivered", suffix: "+" },
    { icon: Users, endValue: 10000, label: "Happy Customers", suffix: "+" },
    { icon: Calendar, endValue: 20, label: "Years of Excellence", suffix: "+" },
  ];

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="group">
          Know More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="font-headline text-3xl text-primary">
            The Visionary Behind Estate Vision
          </DialogTitle>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto pr-4 -mr-4">
          <div className="space-y-6">
            <p className="text-base text-muted-foreground leading-relaxed">
              {expandedBio || shortBio}
            </p>
            {!expandedBio && (
              <Button onClick={handleExpandBio} disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                {isLoading ? "Generating..." : "Expand with AI"}
              </Button>
            )}

            <Separator />

            <div>
                <h3 className="font-headline text-2xl text-primary mb-4">Our Milestones</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
                    {milestones.map((milestone, index) => (
                        <div key={index} className="p-4 bg-background rounded-lg shadow-inner">
                            <milestone.icon className="h-10 w-10 mx-auto text-accent mb-2" />
                            <p className="text-3xl font-bold text-primary">
                                <MilestoneCounter endValue={milestone.endValue} duration={2} />
                                {milestone.suffix}
                            </p>
                            <p className="text-sm text-muted-foreground">{milestone.label}</p>
                        </div>
                    ))}
                </div>
            </div>

            <Separator />

            <div>
                <h3 className="font-headline text-2xl text-primary mb-4">Founder's Vision</h3>
                <p className="text-base text-muted-foreground leading-relaxed">
                    "Our goal is not just to build structures, but to create vibrant communities where life can flourish. We are committed to pushing the boundaries of design and innovation to build a sustainable and beautiful future for generations to come."
                </p>
            </div>
          </div>
        </div>
        <DialogFooter className="pt-4 border-t mt-auto flex-col sm:flex-row gap-2">
            <div className="flex-grow flex flex-wrap gap-2">
                <Button variant="outline" asChild onClick={() => setIsDialogOpen(false)}><Link href="/#ongoing-projects">Ongoing Projects</Link></Button>
                <Button variant="outline" asChild onClick={() => setIsDialogOpen(false)}><Link href="/#projects">Completed Projects</Link></Button>
            </div>
            <div className="flex gap-2">
                <DialogClose asChild>
                    <Button type="button" variant="secondary">
                        <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
                    </Button>
                </DialogClose>
                 <DialogClose asChild>
                    <Button asChild>
                        <Link href="/">
                            <Home className="mr-2 h-4 w-4" /> Home
                        </Link>
                    </Button>
                </DialogClose>
            </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

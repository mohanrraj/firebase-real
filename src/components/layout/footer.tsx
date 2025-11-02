import Link from 'next/link';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import AnimatedSkyline from './animated-skyline';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', 'aria-label': 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', 'aria-label': 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com', 'aria-label': 'YouTube' },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="relative overflow-hidden">
        <AnimatedSkyline className="absolute bottom-0 left-0 w-full h-auto" />
        <div className="container relative z-10 mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="flex justify-center md:justify-start">
                <Link href="/">
                    <Logo className="h-12 w-auto text-primary-foreground" />
                </Link>
            </div>
            
            <div className="text-center">
              <p>&copy; {new Date().getFullYear()} Estate Vision. All rights reserved.</p>
              <p className="text-sm text-primary-foreground/70">
                Crafted with vision and excellence.
              </p>
            </div>
            
            <div className="flex justify-center md:justify-end items-center gap-4">
              <span className="text-sm font-semibold">Follow Us:</span>
              <div className="flex gap-2">
                {socialLinks.map((social, index) => (
                  <Button key={index} asChild variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
                    <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social['aria-label']}>
                      <social.icon className="h-5 w-5" />
                    </a>
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

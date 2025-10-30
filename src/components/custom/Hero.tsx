import { Play } from "lucide-react";
import { Button } from "../ui/button";
import { HeroVideoDialog } from "../ui/hero-video-dialog";

const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-25 space-y-4">
      <h2 className="font-bold text-5xl">From Idea to <span className="text-primary">Presentations</span>  in One click</h2>
      <p className="text-xl text-grey-500 max-w-2xl text-center">
        Generate sleek, editable PPTs powered by AI.<br />
        Save hours on design and focus on your story.<br />
        Transform ideas into professional presentations effortlessly.<br />
        Customize slides with ease using intelligent tools.<br />
        Elevate your storytelling with AI-driven creativity.
      </p>

      <div className="flex gap-4 mt-10">
        <Button variant="outline" size="lg">
          Watch Video <Play />
        </Button>
        <Button size="lg">Get Started</Button>
      </div>

      <div className="relative max-w-3xl mt-14">
        <h2 className="font-bold text-xl text-center mb-3">Watch how to Create AI PPT</h2>
        <HeroVideoDialog
          className="block dark:hidden"
          animationStyle="from-center"
          videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
          thumbnailSrc="https://startup-template-sage.vercel.app/hero-light.png"
          thumbnailAlt="Hero Video"
        />
        <HeroVideoDialog
          className="hidden dark:block"
          animationStyle="from-center"
          videoSrc="https://www.youtube.com/embed/qh3NGpYRG3I?si=4rb-zSdDkVK9qxxb"
          thumbnailSrc="https://startup-template-sage.vercel.app/hero-dark.png"
          thumbnailAlt="Hero Video"
        />
      </div>
    </div>
  );
};

export default Hero;
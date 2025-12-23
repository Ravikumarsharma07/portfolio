"use client";
import Image from "next/image";
import { useTypewriter } from "react-simple-typewriter";
import {motion} from "framer-motion";
const HeroSection = () => {
  const [text] = useTypewriter({
    words: ["MERN Stack", "Next.js", "Frontend"],
    loop: true,
    typeSpeed: 100,
    deleteSpeed: 100,
    delaySpeed: 1500,
  });

  return (
    <section
      id="home"
      className="min-h-[100vh] flex items-center justify-center bg-gradient-to-br from-purple-700/40 via-pink-500/10 to-blue-900/30 pt-16"
    >
      <div className="container px-4 mx-auto text-center pb-10 flex flex-col items-center">
        <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{opacity:1, y:0}}
        viewport={{once:true}}
        transition={{duration:0.8, ease:"easeInOut"}}
        >

        <Image
          src="/profile-ai-generated.png"
          height={100}
          width={100}
          alt="profile"
          className=" mb-8 h-40 w-40 object-fill  rounded-full"
          />
          </motion.div>
        <motion.h1 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{opacity:1, y:0}}
        viewport={{once:true}}
        transition={{duration:0.8, delay:0.6}}

         className="text-3xl md:text-4xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Hi, I'm Ravi Kr Sharma
        </motion.h1>
        <motion.p
        initial={{ opacity: 0, y: -40 }}
        whileInView={{opacity:1, y:0}}
        viewport={{once:true}}
        transition={{duration:0.8, delay:1}}
        className="text-lg md:text-xl lg:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          A{" "}
          <span className="font-bold pl-2 w-max whitespace-nowrap">
            {text}
            <span className="animate-pulse duration-1000 font-extralight">
              |
            </span>
          </span>{" "}
          Developer passionate about building <br />
          engaging and functional web applications
        </motion.p>
        <motion.div
        initial={{ opacity: 0, y: -80 }}
        whileInView={{opacity:1, y:0}}
        viewport={{once:true}}
        transition={{duration:0.8, delay:1.4}}
        className="flex gap-4 justify-center">
          <a
            href="#contact"
            className="dark:bg-white bg-gradient-to-br from-purple-800/80 to-blue-900/60 text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
          >
            Get in Touch
          </a>
          <a
            href="#projects"
            className="bg-secondary border border-purple-700  text-secondary-foreground px-4 py-3 rounded-lg hover:opacity-90 transition-opacity"
          >
            View Projects
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

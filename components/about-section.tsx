"use client";
import { motion } from "motion/react";

const AboutSection = () => {
  const journeyData = [
    {
      time: "2023",
      title: "Diploma in Mechanical Engineering",
      description:
        "After completing 10th grade, I took a bold step toward innovation by enrolling in Pusa Institute of Technology, where I pursued a diploma in Mechanical Engineering to dive deep into the world of machines, design, and practical problem-solving.",
    },
    {
      time: "2023-2024",
      title: "Started Web Development Journey",
      description:
        "I kickstarted my journey in web development by self-learning through YouTube tutorials, driven by curiosity and passion. To deepen my knowledge, I enrolled in a Udemy course on full stack development bootcamp by Angela Yu. Through this course, I’ve grown into a MERN stack developer, building full-stack web applications from scratch.",
    },
    {
      time: "2024-2025",
      title: "Freelance MERN Stack Developer",
      description:
        "Currently I'm freelancing as a Full stack developer and continuously exploring new technologies to enhance my skills. As a MERN stack developer, I'm actively seeking opportunities to sharpen my skills, gain real-world experience, and contribute meaningfully to innovative tech projects.",
    },
    {
  time: "2025–Present",
  title: "Advancing as a Full-Stack Developer",
  description:
    "Building on my experience as a MERN stack developer, I am now focusing on advanced frontend and full-stack architectures using Next.js, scalable system design, and AI-integrated web applications. Alongside freelancing, I am strengthening my problem-solving skills, preparing for internships, and working on production-grade projects that combine performance, usability, and real-world impact.",
}

  ];

  return (
    <section
      id="about"
      className="flex-center-col py-20 padding-x bg-gradient-to-tr from-purple-700/40 via-pink-500/10 to-blue-900/30 "
    >
      <h2 className="text-3xl tracking-wide bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent font-bold mb-12 text-center">
        About Me
      </h2>
      <section className="flex-center-col gap-10">
        {journeyData.map((item) => (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "linear" }}
            viewport={{ once: true }}
            key={item.time}
            className="flex-center gap-4 md:gap-10 h-max max-sm:px-2"
          >
            <div className="h-[160px] md:h-[100px] w-[1px] md:w-[2px] rounded-full bg-purple-600">
              {" "}
            </div>
            <div className="h-max w-full shadow-xl dark:shadow-[#13112c] shadow-[#9590d4] font-sans p-2 sm:p-5 border border-[beige] rounded-2xl bg-gradient-to-tr from-blue-900/30 via-pink-500/10  to-purple-700/40">
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "linear", delay: 0.3 }}
                viewport={{ once: true }}
                className="flex items-center gap-2 font-bold text-[16px] md:text-[18px] font-mono pb-1 dark:text-white/70 text-secondary-foreground/80"
              >
                <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                {item.time} <span className="font-normal">{item.title}</span>
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "linear", delay: 0.5 }}
                viewport={{ once: true }}
                className="text-[14px] md:text-[16px] leading-6 pl-4 dark:text-white/60 text-secondary-foreground/70"
              >
                {item.description}
              </motion.p>
            </div>
          </motion.div>
        ))}
      </section>
    </section>
  );
};

export default AboutSection;

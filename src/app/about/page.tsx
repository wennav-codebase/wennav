import { CtaPrimary } from '@/components/CtaButtons';
import LoaderWrapper from '@/components/LoaderWrapper'
import Image from 'next/image'
import React from 'react'

const page = () => {
    const purposes: {
      heading: string;
      description: string;
    }[] = [
      {
        heading: "Strategy before solutions",
        description:
          "We start with your goals and challenges, so every design and build has a clear purpose.",
      },
      {
        heading: "People at the center",
        description:
          "We shape intuitive experiences around the people who use your product every day.",
      },
      {
        heading: "Built for what comes next",
        description:
          "We connect thoughtful design with maintainable technology that can evolve with you.",
      },
        ];
    const presnces: {
      heading: string;
      items: string[];
    }[] = [
      {
        heading: "Design & Identity",
        items: [
          "UI/UX Design",
          "Brand Kit",
          "Social Media Management & Graphics",
        ],
      },
      {
        heading: "Digital Products",
        items: [
          "Web Development",
          "Mobile App Development",
          "SaaS App Development",
        ],
      },
      {
        heading: "Connected Systems",
        items: ["WhatsApp Automation", "Full Stack Development"],
      },
    ];
  const steps: {
    number: string;
    title: string;
    description: string;
  }[] = [
    {
      number: "01",
      title: "Discover",
      description:
        "Align on your goals, audience and a clear project direction.",
    },
    {
      number: "02",
      title: "Design",
      description: "Turn the strategy into thoughtful, usable experiences.",
    },
    {
      number: "03",
      title: "Build",
      description:
        "Bring the design to life with connected, reliable technology.",
    },
    {
      number: "04",
      title: "Launch & evolve",
      description: "Go live, learn from feedback and keep improving.",
    },
  ];
  return (
    <LoaderWrapper>
      {/* Hero */}
      <section className="bg-primary flex flex-col items-center pt-50 pb-30 relative overflow-hidden z-20 gap-y-4">
        {/* Glow (behind, centered) */}
        <div className="pointer-events-none absolute left-1/2 top-[35%] z-0 h-120 w-220 -translate-x-1/2 rounded-full bg-primaryLight/30 blur-3xl"></div>

        {/* Text (in front) */}
        <p className="relative z-10 text-secondary text-xs font-bold">
          THE PEOPLE BEHIND THE SOLUTIONS
        </p>
        <h1 className="relative z-10 text-7xl text-secondary font-bold font-heading text-center whitespace-pre-line">
          About Wennav
        </h1>
        <p className="relative z-10 text-secondary text-base">
          Strategy, design and technology. Connected by purpose.
        </p>
      </section>
      {/* About */}
      <div className="flex flex-row items-center justify-center bg-primary py-20 px-20">
        <Image
          src="/about-wennav.png"
          width={450}
          height={350}
          alt="About Us"
          className=""
        />
        <div className="flex flex-col items-start gap-y-8 max-w-xl">
          <h3 className="text-heading text-secondary font-heading font-bold text-4xl">
            At wennav, we believe technology isn’t just about code—it’s about
            connecting.
          </h3>
          <p className="text-base text-secondary">
            We’re a full-service IT solutions agency built to help brands grow
            with purpose and data-driven precision. From crafting compelling
            software to executing digital systems that convert, we blend
            strategy to turn attention into action.
          </p>
          <CtaPrimary>Explore</CtaPrimary>
        </div>
      </div>
      {/* Purpose */}
      <div className="flex flex-col items-start bg-primary py-20 px-6">
        <h3 className="text-secondary font-heading font-bold text-4xl mb-12 ">
          Purpose in every decision.
        </h3>
        <div className="grid grid-cols-3 gap-6 max-w-7xl w-full">
          {purposes.map((purpose, index) => (
            <div key={index} className="bg-accent rounded-2xl px-4 py-8">
              <h4 className="text-secondary font-heading font-bold text-xl mb-4">
                {purpose.heading}
              </h4>
              <p className="text-secondary text-base">{purpose.description}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Digital Presence */}
      <div className="flex flex-col items-start bg-primary py-20 px-6">
        <h3 className="text-secondary font-heading font-bold text-4xl mb-12 ">
          One partner. A connected digital presence.
        </h3>
        <div className="grid grid-cols-3 gap-6 max-w-7xl w-full">
          {presnces.map((purpose, index) => (
            <div key={index} className="rounded-2xl px-4 py-8">
              <div className="w-10 h-1 bg-accent mb-4"></div>
              <h4 className="text-secondary font-heading font-bold text-xl mb-4">
                {purpose.heading}
              </h4>
              <ul className="text-secondary text-base">
                {purpose.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {/* Steps */}
      <section className="bg-primary py-20 px-10 border-t border-b border-borderColor">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-secondary text-4xl font-heading font-bold mb-12 text-center">
            How We Work
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-x-16 gap-y-8 relative ">
            {steps?.map((step: any, index: number) => (
              <div key={index} className="relative flex items-stretch">
                {/* Card */}
                <div className="bg-secondary p-6 rounded-2xl border border-borderColor/50 hover:border-accent/50 transition-colors w-full">
                  <span className="text-accent text-5xl font-bold font-heading block mb-4">
                    {step.number}
                  </span>
                  <h3 className="text-primary text-xl font-bold mb-3">
                    {step.title}
                  </h3>
                  <p className="text-primary/80 text-sm">{step.description}</p>
                </div>
                {/* Arrow for desktop (except last card) */}
                {index < (steps?.length || 0) - 1 && (
                  <div className="hidden lg:flex absolute left-full top-1/2 transform -translate-y-1/2 ml-4 text-accent text-4xl z-20">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </LoaderWrapper>
  );
}

export default page
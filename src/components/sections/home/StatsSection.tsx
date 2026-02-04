import { useEffect, useRef, useState } from "react";

// Stats data with numerical values for animation
const stats = [
  { value: "250+", numericValue: 250, label: "Research Projects" },
  { value: "50+", numericValue: 50, label: "Industry Reports" },
  { value: "85+", numericValue: 85, label: "Corporate Clients" },
  { value: "15+", numericValue: 15, label: "Sectors Analyzed" },
];

export default function StatsSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  // Initialize all states with default values to prevent hydration mismatches
  const [statsVisible, setStatsVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [animationComplete, setAnimationComplete] = useState(false);
  // Add client-side only detection
  const [isMounted, setIsMounted] = useState(false);

  // Set isMounted to true after component mounts
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    // Only run this effect on the client side
    if (!isMounted) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [isMounted]);

  // Animation effect for counting
  useEffect(() => {
    // Only run this effect on the client side
    if (!isMounted || !statsVisible) return;

    // Duration of the animation in ms
    const duration = 2500;
    const frameDuration = 1000 / 60; // 60fps
    const totalFrames = Math.round(duration / frameDuration);

    let frame = 0;

    const animate = () => {
      frame++;
      const progress = frame / totalFrames;
      const easedProgress = easeOutCubic(progress);

      setCounts(
        stats.map((stat) => {
          return Math.floor(stat.numericValue * easedProgress);
        })
      );

      if (frame < totalFrames) {
        requestAnimationFrame(animate);
      } else {
        // Animation is complete
        setAnimationComplete(true);
      }
    };

    requestAnimationFrame(animate);
  }, [statsVisible, isMounted]);

  // Easing function for smoother animation
  const easeOutCubic = (x: number): number => {
    return 1 - Math.pow(1 - x, 3);
  };

  // Text style for number count with shimmer effect
  const getNumberStyle = (index: number) => {
    const baseStyle: React.CSSProperties = {
      animationDelay: `${index * 200}ms`,
    };

    // Apply shimmer effect only after animation completes
    if (animationComplete) {
      return {
        ...baseStyle,
        backgroundImage:
          "linear-gradient(90deg, rgba(255,255,255,0.9) 0%, #ffffff 50%, rgba(255,255,255,0.9) 100%)",
        backgroundSize: "200% 100%",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        animation: "shimmer 2s infinite linear",
      };
    }

    return baseStyle;
  };

  return (
    <section
      ref={statsRef}
      className="py-24 bg-primary text-white relative overflow-hidden"
    >
      {/* Main Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundColor: "var(--color-brand-dark-navy)",
          backgroundImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0) 100%)",
        }}
      ></div>

      {/* 3D Dots Background Pattern */}
      <div className="absolute inset-0 opacity-10 z-40">
        {/* Primary black grid dots - dense grid pattern */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            radial-gradient(circle at center, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0.8) 1px, transparent 1px)
          `,
            backgroundSize: "20px 20px",
          }}
        ></div>

        {/* Secondary black grid dots - medium spacing */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            radial-gradient(circle at center, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.6) 1.5px, transparent 1.5px)
          `,
            backgroundSize: "35px 35px",
            backgroundPosition: "10px 10px",
          }}
        ></div>

        {/* Tertiary black grid dots - larger spacing */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `
            radial-gradient(circle at center, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.4) 2px, transparent 2px)
          `,
            backgroundSize: "50px 50px",
            backgroundPosition: "25px 25px",
          }}
        ></div>

        {/* Larger animated floating dots - made white and more subtle */}
        <div className="animate-floatSlow absolute left-1/4 top-[10%] w-3 h-3 rounded-full bg-white opacity-20"></div>
        <div
          className="animate-floatMedium absolute right-1/3 bottom-1/4 w-4 h-4 rounded-full bg-white opacity-15"
          style={{ animationDelay: "-2s" }}
        ></div>
        <div
          className="animate-floatFast absolute left-2/3 top-1/2 w-3 h-3 rounded-full bg-white opacity-25"
          style={{ animationDelay: "-1s" }}
        ></div>
        <div
          className="animate-floatMedium absolute right-1/4 top-1/3 w-2 h-2 rounded-full bg-white opacity-30"
          style={{ animationDelay: "-3s" }}
        ></div>

        {/* Additional large dots with different positions - reduced and made white */}
        <div
          className="animate-floatMedium absolute left-[15%] top-[25%] w-4 h-4 rounded-full bg-white opacity-15"
          style={{ animationDelay: "-1.5s" }}
        ></div>
        <div
          className="animate-floatSlow absolute right-[20%] bottom-[30%] w-5 h-5 rounded-full bg-white opacity-10"
          style={{ animationDelay: "-3.5s" }}
        ></div>
        <div
          className="animate-floatFast absolute left-[35%] top-[15%] w-4 h-4 rounded-full bg-white opacity-20"
          style={{ animationDelay: "-0.5s" }}
        ></div>
        <div
          className="animate-floatMedium absolute right-[35%] top-[70%] w-3 h-3 rounded-full bg-white opacity-25"
          style={{ animationDelay: "-2.7s" }}
        ></div>

        {/* Most small and middle-sized dots removed to reduce complexity */}
        <div
          className="animate-floatMedium absolute left-[40%] bottom-[35%] w-2 h-2 rounded-full bg-white opacity-30"
          style={{ animationDelay: "-1.5s" }}
        ></div>

        {/* 3D depth effect with larger gradient dots - made lighter */}
        <div
          className="animate-floatMedium absolute left-[50%] top-[50%] w-8 h-8 rounded-full"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(255,255,255,0) 70%)",
            animationDelay: "-4.5s",
          }}
        ></div>
        <div
          className="animate-floatSlow absolute right-[20%] bottom-[20%] w-10 h-10 rounded-full"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 70%)",
            animationDelay: "-2.2s",
          }}
        ></div>

        {/* Light shimmering gradient overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary/40"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-50">
        {/* Section heading */}
        <div
          className={`text-center max-w-3xl mx-auto mb-20 ${
            isMounted && statsVisible ? "animate-fadeIn" : "opacity-0"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
            Our Impact in Numbers
          </h2>
          <p className="text-xl opacity-90">
            A track record of excellence in delivering valuable market
            intelligence
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className={`text-center ${
                isMounted && statsVisible ? "animate-fadeIn" : "opacity-0"
              }`}
              style={{ animationDelay: isMounted ? `${index * 150}ms` : "0ms" }}
            >
              {/* Glass-morphism card effect with enhanced shadow for 3D effect */}
              <div
                className="backdrop-blur-sm bg-white/5 p-6 border border-white/10 
                         transition-all duration-300 hover:bg-white/10 hover:shadow-lg
                         hover:border-white/20 group relative z-10"
                style={{
                  boxShadow:
                    "0 5px 15px rgba(0, 0, 0, 0.1), 0 3px 5px rgba(0, 0, 0, 0.05)",
                }}
              >
                {/* Number container with hover effect */}
                <div className="relative text-4xl md:text-5xl font-bold mb-6 flex justify-center items-center">
                  {isMounted && statsVisible && (
                    <div
                      className={`flex items-center ${
                        animationComplete ? "animate-pulseSlow" : ""
                      }`}
                    >
                      {/* The number */}
                      <span
                        className={`${
                          isMounted && statsVisible
                            ? "animate-scaleUp"
                            : "opacity-0 scale-75"
                        } group-hover:scale-110 transition-transform duration-300 group-hover:text-white`}
                        style={getNumberStyle(index)}
                      >
                        {counts[index]}
                      </span>

                      {/* The plus sign */}
                      <span
                        className="ml-1 transform transition-all duration-300 group-hover:text-brand-golden-yellow"
                        style={{
                          opacity: animationComplete ? 1 : 0.7,
                          transform: animationComplete
                            ? "scale(1.1)"
                            : "scale(1)",
                        }}
                      >
                        +
                      </span>
                    </div>
                  )}

                  {/* Glow effect */}
                  <div
                    className="absolute -inset-1 opacity-0 group-hover:opacity-30 blur-md transition-opacity duration-300"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,255,255,0) 70%)",
                    }}
                  ></div>
                </div>

                {/* Label with highlight effect */}
                <div
                  className={`text-lg font-medium ${
                    isMounted && statsVisible ? "animate-countUp" : "opacity-0"
                  } relative overflow-hidden px-3 py-1 inline-block`}
                  style={{
                    animationDelay: isMounted
                      ? `${index * 150 + 500}ms`
                      : "0ms",
                  }}
                >
                  {/* Subtle sliding highlight effect */}
                  <div
                    className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-700 opacity-25"
                    style={{
                      backgroundImage:
                        "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)",
                    }}
                  ></div>
                  <span className="relative text-white group-hover:text-brand-golden-yellow transition-colors duration-300">
                    {stat.label}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

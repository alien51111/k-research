"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { getClientLogos, type ClientLogo } from "@/services/clientLogos";
import LoadingIcon from "@/components/LoadingIcon";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function ClientLogosSection() {
  const [clientLogos, setClientLogos] = useState<ClientLogo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setIsLoading(true);
        setError(null);

        const logos = await getClientLogos();
        setClientLogos(logos);
      } catch (err) {
        console.error("Error fetching client logos data:", err);
        setError("Failed to load client logos");
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, []);

  // Loading state with simple spinner like other components
  if (isLoading) {
    return (
      <section className="py-16 bg-neutral-background-primary relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              radial-gradient(circle at 0% 0%, var(--color-primary) 1.2px, transparent 1.2px),
              radial-gradient(circle at 25% 25%, var(--color-secondary) 1.2px, transparent 1.2px),
              radial-gradient(circle at 50% 50%, var(--color-brand-golden-yellow) 1.2px, transparent 1.2px),
              radial-gradient(circle at 75% 75%, var(--color-brand-light-sky-blue) 1.2px, transparent 1.2px),
              radial-gradient(circle at 100% 100%, var(--color-primary) 1.2px, transparent 1.2px)
            `,
            backgroundSize: "80px 80px",
            opacity: 0.25,
            animation: "gradientMove 20s linear infinite",
          }}
        ></div>
        <style jsx global>{`
          @keyframes gradientMove {
            0% {
              background-position:
                0px 0px,
                0px 0px,
                0px 0px,
                0px 0px,
                0px 0px;
            }
            100% {
              background-position:
                80px 80px,
                80px 80px,
                80px 80px,
                80px 80px,
                80px 80px;
            }
          }
        `}</style>
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-10">
          <div className="flex items-center justify-center mb-12">
            <div className="relative">
              <span className="inline-block px-6 py-2 bg-primary text-white text-xl md:text-2xl font-medium shadow-lg rounded-lg">
                Client Logos
              </span>
            </div>
          </div>
          <div className="flex justify-center items-center py-16">
            <div className="text-center">
              <LoadingIcon />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section className="py-16 bg-neutral-background-primary">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 text-center">
          <h2 className="text-2xl font-bold mb-4 text-error">Error</h2>
          <p className="text-typography-body-secondary">{error}</p>
        </div>
      </section>
    );
  }

  // Don't render if no logos (empty placeholder as requested)
  if (clientLogos.length === 0) {
    return null;
  }

  return (
    <motion.section
      className="py-16 bg-neutral-background-primary relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
    >
      {/* Animated background pattern */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 0% 0%, var(--color-primary) 1.2px, transparent 1.2px),
            radial-gradient(circle at 25% 25%, var(--color-secondary) 1.2px, transparent 1.2px),
            radial-gradient(circle at 50% 50%, var(--color-brand-golden-yellow) 1.2px, transparent 1.2px),
            radial-gradient(circle at 75% 75%, var(--color-brand-light-sky-blue) 1.2px, transparent 1.2px),
            radial-gradient(circle at 100% 100%, var(--color-primary) 1.2px, transparent 1.2px)
          `,
          backgroundSize: "80px 80px",
          opacity: 0.15,
        }}
        animate={{
          backgroundPosition: ["0px 0px", "80px 80px"],
        }}
        transition={{
          duration: 20,
          ease: "linear",
          repeat: Infinity,
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12 2xl:px-16 relative z-10">
        <motion.div
          className="text-center mb-12"
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          <motion.h2
            className="text-2xl md:text-3xl font-bold mb-2 text-primary"
            variants={fadeInUp}
          >
            Worked with Leading Organizations
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center"
          variants={stagger}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {clientLogos.map((client) => (
            <motion.div
              key={client.id}
              className="flex justify-center"
              variants={fadeInUp}
              whileHover={{ scale: 1.05, y: -2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {client.website ? (
                <motion.a
                  href={client.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-36 h-36 bg-card-background border border-card-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:border-primary/40 overflow-hidden group rounded-lg"
                  whileHover={{ borderColor: "var(--color-primary)" }}
                >
                  <div className="w-full h-full p-6 flex items-center justify-center">
                    <Image
                      src={client.logo.url}
                      alt={client.logo.alt || client.name}
                      width={120}
                      height={120}
                      className="object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 max-w-full max-h-full"
                    />
                  </div>
                </motion.a>
              ) : (
                <motion.div
                  className="w-36 h-36 bg-card-background border border-card-border shadow-card hover:shadow-card-hover transition-all duration-300 hover:border-primary/40 overflow-hidden group rounded-lg"
                  whileHover={{ borderColor: "var(--color-primary)" }}
                >
                  <div className="w-full h-full p-6 flex items-center justify-center">
                    <Image
                      src={client.logo.url}
                      alt={client.logo.alt || client.name}
                      width={120}
                      height={120}
                      className="object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300 max-w-full max-h-full"
                    />
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}

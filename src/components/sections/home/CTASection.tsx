import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-20 relative overflow-hidden bg-gradient-to-br from-neutral-background-primary to-neutral-background-secondary">
      <div className="absolute inset-0">
        {/* Modern geometric pattern */}
        <div className="absolute w-full h-full opacity-10">
          <div className="absolute right-0 top-0 w-1/3 h-96 bg-gradient-to-br from-primary to-secondary blur-2xl"></div>
          <div className="absolute left-0 bottom-0 w-1/3 h-64 bg-gradient-to-tr from-brand-golden-yellow to-primary blur-2xl"></div>
        </div>
        {/* Subtle animated accent lines */}
        <div className="absolute right-10 top-10 w-40 h-1 bg-secondary rounded-full transform rotate-45"></div>
        <div className="absolute left-10 bottom-10 w-40 h-1 bg-brand-golden-yellow rounded-full transform -rotate-45"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center backdrop-blur-sm bg-card-background/30 p-10 shadow-card rounded-lg">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-typography-heading-primary">
            Ready to Transform Data into Strategic Decisions?
          </h2>
          <p className="text-lg text-typography-body-secondary mb-8">
            Contact our team to discuss how our research and data services can
            support your business goals in Iraq.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/contact"
              className="px-8 py-4 bg-primary text-white font-bold hover:bg-primary-hover transition-all transform hover:-translate-y-1 shadow-md rounded-lg"
            >
              Get in Touch
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 bg-card-background border border-card-border text-typography-heading-primary font-bold hover:bg-neutral-background-muted transition-all transform hover:-translate-y-1 shadow-md rounded-lg"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

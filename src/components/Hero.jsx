import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import "../index.css";

const Hero = () => {
  return (
    <section
      id="hero"
      className="hero relative min-h-screen flex items-center pt-20 overflow-hidden"
    >
      <div className="absolute top-20 right-0 w-96 h-96 hero-blob-primary rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 hero-blob-accent rounded-full blur-3xl translate-y-1/4 -translate-x-1/4"></div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold hero-text-secondary leading-tight mb-6">
            Empowering Farmers. <br />
            <span className="hero-text-primary"> Enabling Businesses.</span>
          </h1>

          <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
            Request the products you need and deal directly with farmers—all in one platform.
            AgriConnect enables businesses to source reliably while helping farmers connect with new buyers.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#download"
              className="hero-btn-primary px-8 py-4 rounded-2xl font-semibold shadow-lg flex items-center justify-center gap-2 group"
            >
              <Download size={20} />
              Download Now
            </a>

            <a
              href="#contact"
              className="hero-btn-secondary px-8 py-4 border rounded-2xl font-semibold flex items-center justify-center gap-2"
            >
              Learn More
              <ArrowRight size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div className="hero-phone w-[300px] h-[600px] mx-auto rounded-[3rem] border-8 shadow-2xl overflow-hidden animate-float">
            <div className="hero-phone-screen w-full h-full flex flex-col relative">
              <div className="hero-phone-header h-32 rounded-b-3xl p-6 flex flex-col justify-end">
                <div className="w-16 h-16 hero-phone-circle rounded-full mb-2"></div>
                <div className="h-4 w-32 hero-phone-line rounded"></div>
              </div>

              <div className="p-6 space-y-4">
                <div className="h-24 hero-card rounded-xl w-full"></div>
                <div className="h-24 hero-card rounded-xl w-full"></div>
                <div className="h-24 hero-card rounded-xl w-full"></div>
              </div>

              <div className="hero-floating-element absolute top-1/2 right-4 w-12 h-12 rounded-full blur-md animate-pulse"></div>
            </div>
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] hero-circle-1 rounded-full"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] hero-circle-2 rounded-full"></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

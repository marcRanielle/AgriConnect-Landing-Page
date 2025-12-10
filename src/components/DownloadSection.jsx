import { motion } from "framer-motion";
import { Download, Smartphone } from "lucide-react";
import "../index.css";

const DownloadSection = () => {
  return (
    <section
      id="download"
      className="download-section py-24 relative overflow-hidden"
    >
      {/* Background patterns */}
      <div className="download-bg-pattern absolute top-0 left-0 w-full h-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="download-title text-4xl md:text-5xl font-bold mb-6">
            Get Started with AgriConnect Today.
          </h2>
          <p className="download-subtitle text-lg mb-12 max-w-2xl mx-auto">
            Join us to improve the local agricultural trading in the region.
            <br />
            Download the app now.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6 items-center">
            {/* Play Store Button */}
            <button className="download-btn-play flex items-center gap-4 w-64 justify-start">
              <Smartphone size={32} className="download-icon-accent" />
              <div className="text-left">
                <div className="download-btn-small">Get it on</div>
                <div className="download-btn-large">Google Play</div>
              </div>
            </button>

            {/* Direct Download Button */}
            <a
              href="https://drive.google.com/uc?export=download&id=1Gf_DvfipTcTnLs5SsIeVLNuHRUAZZRo2"
              download
            >
              <button className="download-btn-apk flex items-center gap-4 w-64 justify-start">
                <Download size={32} className="download-icon-white" />
                <div className="text-left">
                  <div className="download-btn-small">Direct Download</div>
                  <div className="download-btn-large">Download APK</div>
                </div>
              </button>
            </a>
          </div>

          <p className="download-version mt-8 text-sm">
            Latest Version 2.4.0 | Requires Android 8.0+
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default DownloadSection;

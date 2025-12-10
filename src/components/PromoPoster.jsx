import { motion } from "framer-motion";
import "../index.css";

const PromoPoster = () => {
  const posters = [
    "/assets/images/poster1.png",
    "/assets/images/poster2.png",
    "/assets/images/poster3.png",
    "/assets/images/poster4.png",
  ];

  return (
    <section
      id="features"
      className="promo-poster py-24 relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="promo-title text-4xl font-bold mb-4"
          >
            Discover AgriConnect
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="promo-subtitle text-gray-600 max-w-2xl mx-auto"
          >
            Find out what makes our platform unique.
          </motion.p>
        </div>

        <div className="flex flex-col space-y-0 max-w-4xl mx-auto">
          {posters.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="promo-item relative w-full"
            >
              <div className="promo-glass absolute -inset-4 rounded-[2rem]"></div>

              <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-100">
                <img
                  src={src}
                  alt={`AgriConnect Promotional Poster ${index + 1}`}
                  className="w-full h-auto rounded-xl object-cover"
                />
              </div>

              <div className="promo-dot-top absolute -top-12 -right-12 w-24 h-24"></div>
              <div className="promo-dot-bottom absolute -bottom-12 -left-12 w-24 h-24"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoPoster;

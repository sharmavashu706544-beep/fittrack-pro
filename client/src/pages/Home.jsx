import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { FaDumbbell } from "react-icons/fa6";

const features = [
  { title: "Smart Nutrition", text: "Track calories and protein with Indian foods." },
  { title: "Workout Planner", text: "Plan your week and stay consistent." },
  { title: "Progress Insights", text: "See your transformation in clear charts." },
];

const MotionLink = motion.create(Link);

function Home() {
  return (
    <>
      <section className="grid min-h-screen items-center gap-10 py-10 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center md:text-left"
        >
          <p className="tracking-[0.4em] text-neon">FITTRACK PRO</p>
          <h1 className="my-4 font-display text-4xl leading-tight sm:text-5xl xl:text-6xl">
            Forge Your <span className="gold-text">Strongest Self</span>
          </h1>
          <p className="mb-8 text-silver">Premium fitness and nutrition tracking, built around your goals.</p>
          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            <MotionLink to="/calculator" className="btn-gold" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
              Start Your Journey
            </MotionLink>
            <a href="#features" className="glass px-7 py-3">Explore Features</a>
          </div>
        </motion.div>

        <div className="relative mx-auto aspect-square w-64 perspective-midrange sm:w-80">
          <div className="ring3d" />
          <div className="ring3d scale-75" style={{ animationDirection: "reverse" }} />
          <motion.div
            className="absolute inset-0 flex items-center justify-center text-8xl text-gold drop-shadow-[0_20px_30px_rgba(212,175,55,0.45)]"
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <FaDumbbell />
          </motion.div>
        </div>
      </section>

      <section id="features" className="grid gap-5 py-16 md:grid-cols-3">
        {features.map((feature, i) => (
          <motion.article
            key={feature.title}
            className="glass p-6"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ y: -6 }}
          >
            <h3 className="mb-2 font-display text-lg text-gold">{feature.title}</h3>
            <p className="text-silver">{feature.text}</p>
          </motion.article>
        ))}
      </section>
    </>
  );
}

export default Home;

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { AnimatedSection, StaggeredContainer, AnimatedItem } from '../UI/AnimatedSection';
import './Hero.css';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section id="Inicio" className="hero" ref={heroRef}>
      <AnimatedSection className="hero-container">
        <StaggeredContainer className="hero-content" staggerDelay={0.2}>
          <AnimatedItem>
            <motion.h1 
              className="hero-title"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              Your Idea Matters!
            </motion.h1>
          </AnimatedItem>
          
          <AnimatedItem>
            <motion.p 
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
              Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
            </motion.p>
          </AnimatedItem>
          
          <AnimatedItem>
            <motion.button 
              className="hero-btn"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              Make a Website
            </motion.button>
          </AnimatedItem>
        </StaggeredContainer>

        <motion.div 
          className="hero-illustration"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <img 
            src="https://via.placeholder.com/600x400/ffffff/000000?text=Web+Design+Illustration" 
            alt="Web Design Illustration" 
            className="illustration-img"
          />
        </motion.div>
      </AnimatedSection>
    </section>
  );
};

export default Hero;

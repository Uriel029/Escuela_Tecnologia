import { motion } from 'framer-motion';
import { useRef } from 'react';
import { AnimatedSection, StaggeredContainer, AnimatedItem } from '../UI/AnimatedSection';
import { CareerCard } from '../../types';
import './Carreras.css';

const Carreras: React.FC = () => {
  const carrerasRef = useRef<HTMLElement>(null);

  const careerCards: CareerCard[] = [
    {
      id: '1',
      title: 'Desarrollo Web',
      description: 'Aprende a crear aplicaciones web modernas con las últimas tecnologías',
      icon: 'fa-code',
      features: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js']
    },
    {
      id: '2',
      title: 'Diseño UX/UI',
      description: 'Diseña interfaces intuitivas y experiencias de usuario excepcionales',
      icon: 'fa-palette',
      features: ['Figma', 'Adobe XD', 'Prototipado', 'Investigación UX', 'Testing']
    },
    {
      id: '3',
      title: 'Data Science',
      description: 'Analiza datos y extrae insights valiosos para tomar decisiones informadas',
      icon: 'fa-chart-bar',
      features: ['Python', 'Machine Learning', 'Estadística', 'Visualización', 'Big Data']
    },
    {
      id: '4',
      title: 'Mobile Development',
      description: 'Crea aplicaciones móviles nativas y multiplataforma',
      icon: 'fa-mobile-alt',
      features: ['React Native', 'Flutter', 'iOS', 'Android', 'App Store']
    }
  ];

  return (
    <section id="Carreras" className="content-section" ref={carrerasRef}>
      <AnimatedSection className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Nuestras Carreras
        </motion.h2>

        <StaggeredContainer className="careers-grid" staggerDelay={0.15}>
          {careerCards.map((card, index) => (
            <AnimatedItem key={card.id}>
              <motion.div 
                className="career-card"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.02,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                }}
              >
                <div className="card-icon">
                  <i className={`fas ${card.icon}`}></i>
                </div>
                <h3 className="card-title">{card.title}</h3>
                <p className="card-description">{card.description}</p>
                <div className="card-features">
                  {card.features.map((feature, idx) => (
                    <span key={idx} className="feature-tag">
                      {feature}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatedItem>
          ))}
        </StaggeredContainer>
      </AnimatedSection>
    </section>
  );
};

export default Carreras;

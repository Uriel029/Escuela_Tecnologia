import { motion } from 'framer-motion';
import { useRef } from 'react';
import { AnimatedSection, StaggeredContainer, AnimatedItem } from '../UI/AnimatedSection';
import './Reviews.css';

const Reviews: React.FC = () => {
  const reviewsRef = useRef<HTMLElement>(null);

  const reviews = [
    {
      id: '1',
      name: 'María González',
      role: 'Desarrolladora Web',
      avatar: 'https://via.placeholder.com/60x60/667eea/ffffff?text=MG',
      rating: 5,
      comment: 'Excelente programa educativo. Los profesores son muy profesionales y el contenido está actualizado con las últimas tecnologías del mercado.'
    },
    {
      id: '2',
      name: 'Carlos Rodríguez',
      role: 'UX Designer',
      avatar: 'https://via.placeholder.com/60x60/764ba2/ffffff?text=CR',
      rating: 5,
      comment: 'La metodología de enseñanza es increíble. Aprendí a diseñar interfaces de usuario de manera práctica y con proyectos reales.'
    },
    {
      id: '3',
      name: 'Ana Martínez',
      role: 'Data Scientist',
      avatar: 'https://via.placeholder.com/60x60/f093fb/ffffff?text=AM',
      rating: 4,
      comment: 'Muy contenta con mi formación. El programa de Data Science es completo y me preparó muy bien para el mercado laboral.'
    },
    {
      id: '4',
      name: 'Luis Hernández',
      role: 'Mobile Developer',
      avatar: 'https://via.placeholder.com/60x60/4facfe/ffffff?text=LH',
      rating: 5,
      comment: 'Los proyectos prácticos son lo mejor. Aprendí a desarrollar apps para iOS y Android, y ahora trabajo en una empresa importante.'
    },
    {
      id: '5',
      name: 'Sofía López',
      role: 'Frontend Developer',
      avatar: 'https://via.placeholder.com/60x60/43e97b/ffffff?text=SL',
      rating: 5,
      comment: 'La calidad de la educación es excepcional. Los mentores siempre están dispuestos a ayudar y el ambiente de aprendizaje es fantástico.'
    },
    {
      id: '6',
      name: 'Diego Torres',
      role: 'Full Stack Developer',
      avatar: 'https://via.placeholder.com/60x60/fa709a/ffffff?text=DT',
      rating: 4,
      comment: 'Buen balance entre teoría y práctica. Las herramientas y tecnologías que enseñan son las que se usan realmente en la industria.'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i 
        key={index} 
        className={`fas fa-star ${index < rating ? 'filled' : 'empty'}`}
      ></i>
    ));
  };

  return (
    <section id="Reviews" className="content-section" ref={reviewsRef}>
      <AnimatedSection className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Testimonios de Estudiantes
        </motion.h2>

        <StaggeredContainer className="reviews-grid" staggerDelay={0.1}>
          {reviews.map((review, index) => (
            <AnimatedItem key={review.id}>
              <motion.div 
                className="review-card"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                }}
              >
                <div className="review-header">
                  <img 
                    src={review.avatar} 
                    alt={review.name} 
                    className="review-avatar"
                  />
                  <div className="review-info">
                    <h4 className="reviewer-name">{review.name}</h4>
                    <p className="reviewer-role">{review.role}</p>
                    <div className="review-rating">
                      {renderStars(review.rating)}
                    </div>
                  </div>
                </div>
                <div className="review-content">
                  <p className="review-comment">{review.comment}</p>
                </div>
              </motion.div>
            </AnimatedItem>
          ))}
        </StaggeredContainer>
      </AnimatedSection>
    </section>
  );
};

export default Reviews;

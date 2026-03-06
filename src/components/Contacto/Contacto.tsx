import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import { AnimatedSection, StaggeredContainer, AnimatedItem } from '../UI/AnimatedSection';
import { ContactForm } from '../../types';
import './Contacto.css';

const Contacto: React.FC = () => {
  const contactoRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Mensaje enviado correctamente. Nos pondremos en contacto pronto.');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactItems = [
    {
      icon: 'fa-map-marker-alt',
      title: 'Ubicación',
      content: 'Ciudad Universitaria, Tuxtla Gutiérrez, Chiapas'
    },
    {
      icon: 'fa-phone',
      title: 'Teléfono',
      content: '+52 (961) 123-4567'
    },
    {
      icon: 'fa-envelope',
      title: 'Email',
      content: 'contacto@unach.edu.mx'
    },
    {
      icon: 'fa-clock',
      title: 'Horario',
      content: 'Lunes - Viernes: 8:00 AM - 6:00 PM'
    }
  ];

  return (
    <section id="Contacto" className="content-section bottom-section" ref={contactoRef}>
      <AnimatedSection className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Contacto
        </motion.h2>

        <div className="contact-container">
          <StaggeredContainer className="contact-info" staggerDelay={0.1}>
            {contactItems.map((item, index) => (
              <AnimatedItem key={index}>
                <motion.div 
                  className="contact-item"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  whileHover={{ x: 10 }}
                >
                  <div className="contact-icon">
                    <i className={`fas ${item.icon}`}></i>
                  </div>
                  <div className="contact-details">
                    <h4>{item.title}</h4>
                    <p>{item.content}</p>
                  </div>
                </motion.div>
              </AnimatedItem>
            ))}
          </StaggeredContainer>

          <AnimatedItem>
            <motion.form 
              className="contact-form"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              onSubmit={handleSubmit}
            >
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Tu Nombre"
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Tu Email"
                  required
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tu Mensaje"
                  rows={5}
                  required
                />
              </div>
              <motion.button
                type="submit"
                className="submit-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Enviar Mensaje
              </motion.button>
            </motion.form>
          </AnimatedItem>
        </div>
      </AnimatedSection>
    </section>
  );
};

export default Contacto;

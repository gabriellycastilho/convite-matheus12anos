import { motion } from 'framer-motion';
import './invitation-body.css';

export default function InvitationBody() {
  // container geral (stagger)
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  // animação padrão dos blocos laterais
  const blockVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  // animação do bloco central (endereço)
  const centerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.main
      className="section body"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="event-info">
        {/* DATA */}
        <motion.div className="event-block" variants={blockVariants}>
          <span className="event-number">13</span>
          <span className="event-label">JULHO</span>
        </motion.div>

        {/* ENDEREÇO */}
        <motion.div className="event-center" variants={centerVariants}>
          <span className="event-title">ENDEREÇO:</span>
          <p>
            R. Roberto Salles, 110 – Planalto<br />
            Ayrton Senna<br />
            60766115
          </p>
        </motion.div>

        {/* HORÁRIO */}
        <motion.div className="event-block" variants={blockVariants}>
          <span className="event-number">9H</span>
          <span className="event-label">HORÁRIO</span>
        </motion.div>
      </motion.div>
    </motion.main>
  );
}

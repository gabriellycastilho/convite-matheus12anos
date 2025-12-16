import { motion } from 'framer-motion';
import './invitation-header.css';

export default function InvitationHeader() {
  // Variants para o container permitir stagger nos filhos
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3, 
      },
    },
  };

  // Variants para o nome
  const nameVariants = {
    hidden: { opacity: 0, y: -60, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }, 
    },
  };

  // Variants para a idade
  const yearVariants = {
    hidden: { opacity: 0, y: -30, scale: 0.5 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] },
    },
  };

  // Variants para o texto
  const messageVariants = {
    hidden: { opacity: 0, y: 20, filter: 'blur(6px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <motion.header
      className="section header"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="name-wrapper">
        <motion.h1 className="name" variants={nameVariants}>
          Matheus
        </motion.h1>
        <motion.h2 className="year" variants={yearVariants}>
          12 anos
        </motion.h2>
        <motion.p className="message" variants={messageVariants}>
          O Matheus vai fazer 12 anos e essa data merece uma festa daquelas! <br /><br />
          Prepara o sorriso, a energia e a vontade de se divertir, porque vai ter muita alegria e momentos especiais pra comemorar mais um ano de vida. <br /><br />
          Sua presença vai deixar essa festa ainda mais incrível. <br />
          <span className="call">Vem celebrar esse dia com a gente!</span>
        </motion.p>
      </div>
    </motion.header>
  );
}

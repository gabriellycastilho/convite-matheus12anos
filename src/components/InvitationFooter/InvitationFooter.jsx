import { useState } from 'react';
import { motion } from 'framer-motion';
import Modal from '../Modal/Modal';
import './invitation-footer.css';

export default function InvitationFooter() {
  const [modalOpen, setModalOpen] = useState(null); // null, 'pix' ou 'dicas'
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('123.456.789-00');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="section footer">
      <div className="buttons-container">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          Ver local no mapa
        </motion.button>

        <motion.button
          onClick={() => setModalOpen('pix')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          Me presenteie com pix
        </motion.button>

        <motion.button
          onClick={() => setModalOpen('dicas')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          Dicas para presente
        </motion.button>
      </div>

      {/* Modal PIX */}
      <Modal
        isOpen={modalOpen === 'pix'}
        onClose={() => setModalOpen(null)}
        title="Chave PIX da minha mamãe, é só copiar!"
        content={
          <div className="pix-modal-content">
            <p>Chave: 123.456.789-00</p>
            <button 
              className={`copy-btn ${copied ? 'copied' : ''}`} 
              onClick={handleCopy}
            >
              {copied ? 'Copiado!' : 'Copiar'}
            </button>
          </div>
        }
      />

      {/* Modal Dicas */}
      <Modal
        isOpen={modalOpen === 'dicas'}
        onClose={() => setModalOpen(null)}
        title="Dicas para presente"
        content={
          <ul className="dicas-list">
            <li><strong>Tamanhos:</strong> Calçado nº 36 / Roupa M / Calça 36</li>
            <li><strong>Cores:</strong> Preferência azul, vermelho, preto</li>
            <li><strong>Brinquedos:</strong> Carrinhos, bonecos de super-heróis</li>
            <li><strong>Personagens favoritos:</strong> Homem-Aranha, Homem de Ferro, Batman</li>
          </ul>
        }
      />
    </footer>
  );
}










import { useState } from "react";
import { motion } from "framer-motion";
import InvitationHeader from "../InvitationHeader/InvitationHeader";
import InvitationBody from "../InvitationBody/InvitationBody";
import InvitationFooter from "../InvitationFooter/InvitationFooter";
import bgVideo from "../../assets/spiderbackground.mp4";
import "./invitation.css";

export default function Invitation() {
  const [opened, setOpened] = useState(false); // controla se o convite foi aberto

  return (
    <div className="invitation-container">
      <video
        className="background-video"
        src={bgVideo}
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="video-overlay" />

      {!opened && (
        <div className="invitation-cover">
          <motion.div
            className="cover-content"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <h1>Você está convidado(a) para os 12 anos do Matheus!</h1>
            <motion.button
              className="open-btn"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setOpened(true)}
            >
              VER CONVITE
            </motion.button>
          </motion.div>
        </div>
      )}

      {opened && (
        <motion.div
          className="invitation-content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <InvitationHeader />
          <InvitationBody />
          <InvitationFooter />
        </motion.div>
      )}
    </div>
  );
}



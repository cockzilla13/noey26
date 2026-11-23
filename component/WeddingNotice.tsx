"use client";

import { motion } from "framer-motion";

interface WeddingNoticeProps {
  onContinue: () => void;
}

export default function WeddingNotice({
  onContinue,
}: WeddingNoticeProps) {
  return (
    <main className="notice-container">
      <motion.div
        className="notice-card"
        initial={{ opacity: 0, y: 35, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <div className="ornament">✧</div>

        <p className="notice-subtitle">
          DONALD KEVIN & MARIE
        </p>

        <div className="gold-line" />

        <div className="envelope">✉</div>

        <h1>
          Un geste de bonheur
        </h1>

        <p className="notice-text">
          Chers parents, familles et amis,
        </p>

        <p className="notice-text">
          Pour celles et ceux qui souhaitent nous
          témoigner leur affection à travers une
          attention particulière, une urne sera mise
          à votre disposition le jour de notre mariage
          afin d'y déposer vos enveloppes.
        </p>

        <p className="notice-highlight">
          Votre présence à nos côtés reste notre
          plus beau cadeau.
        </p>

        <div className="gold-line" />

        <p className="notice-signature">
          Avec toute notre affection,
        </p>

        <p className="couple-name">
          Donald Kevin & Marie
        </p>

        <p className="wedding-date">
          12 • DÉCEMBRE • 2026
        </p>

        <button
          onClick={onContinue}
          className="notice-button"
        >
          OK, J'AI COMPRIS
          <span> → </span>
        </button>

        <div className="bottom-ornament">
          ✧
        </div>
      </motion.div>

      <style jsx>{`
        .notice-container {
          min-height: 100vh;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 25px 16px;
          background:
            radial-gradient(
              circle at top,
              #fdfbf6,
              #f1eee5 70%,
              #e8e5db
            );
          font-family: Georgia, serif;
        }

        .notice-card {
          width: 100%;
          max-width: 540px;
          padding: 45px 38px;
          text-align: center;
          background: rgba(255, 255, 255, 0.78);
          border: 1px solid #d8c29a;
          border-radius: 5px;
          box-shadow: 0 15px 55px rgba(65, 75, 60, 0.12);
          position: relative;
        }

        .ornament,
        .bottom-ornament {
          color: #c8a96a;
          font-size: 30px;
        }

        .notice-subtitle {
          color: #556b5d;
          letter-spacing: 4px;
          font-size: 12px;
          margin: 12px 0 20px;
        }

        .gold-line {
          width: 75px;
          height: 1px;
          background: #c8a96a;
          margin: 22px auto;
        }

        .envelope {
          font-size: 42px;
          color: #b99b63;
          margin: 15px 0;
        }

        h1 {
          font-size: clamp(27px, 6vw, 37px);
          font-weight: normal;
          font-style: italic;
          color: #556b5d;
          margin: 15px 0 28px;
        }

        .notice-text {
          color: #625f56;
          font-size: 15px;
          line-height: 1.9;
          margin: 15px 0;
        }

        .notice-highlight {
          color: #556b5d;
          font-size: 16px;
          font-style: italic;
          line-height: 1.8;
          margin: 25px 0;
        }

        .notice-signature {
          color: #777166;
          font-size: 14px;
          margin-top: 25px;
        }

        .couple-name {
          color: #556b5d;
          font-size: 25px;
          font-style: italic;
          margin: 10px 0;
        }

        .wedding-date {
          color: #b3945d;
          letter-spacing: 3px;
          font-size: 11px;
          margin: 18px 0 30px;
        }

        .notice-button {
          background: #556b5d;
          color: white;
          border: 1px solid #c8a96a;
          padding: 15px 28px;
          border-radius: 30px;
          letter-spacing: 1.5px;
          font-size: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(85, 107, 93, 0.2);
        }

        .notice-button:hover {
          background: #3e5245;
          transform: translateY(-3px);
        }

        .notice-button span {
          color: #e9d8b6;
          margin-left: 8px;
        }

        @media (max-width: 480px) {
          .notice-card {
            padding: 35px 22px;
          }

          .notice-text {
            font-size: 14px;
          }

          .couple-name {
            font-size: 22px;
          }
        }
      `}</style>
    </main>
  );
}
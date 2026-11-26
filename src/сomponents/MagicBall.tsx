import React from 'react';

interface MagicBallProps {
  answer: string;
  question: string;
  onShake: () => void;
}

const MagicBall: React.FC<MagicBallProps> = ({ answer, question, onShake }) => {
  return (
    <div>
      <div
        style={styles.ball}
        onClick={onShake}
        title="Натисни, щоб запитати кулю"
      >
        <div style={styles.window}>
          <p style={styles.answer}>{answer}</p>
        </div>
      </div>

      <p style={styles.questionText}>
        {question ? `Запитання: "${question}"` : 'Введи запитання та струси кулю'}
      </p>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  ball: {
    width: '240px',
    height: '240px',
    margin: '0 auto 24px auto',
    borderRadius: '50%',
    background: 'radial-gradient(circle at 30% 25%, #475569, #090d16 70%)',
    boxShadow: 'inset -12px -12px 24px rgba(0, 0, 0, 0.8), 0 10px 25px rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer'
  },
  window: {
    width: '118px',
    height: '118px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, #1d4ed8 0%, #090d16 85%)',
    border: '3px solid #94a3b8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '12px',
    boxSizing: 'border-box'
  },
  answer: {
    margin: 0,
    fontSize: '13px',
    fontWeight: 'bold',
    lineHeight: 1.3,
    color: '#e0f2fe',
    textAlign: 'center'
  },
  questionText: {
    minHeight: '22px',
    margin: '0 0 16px 0',
    color: '#cbd5e1',
    fontSize: '15px'
  }
};

export default MagicBall;
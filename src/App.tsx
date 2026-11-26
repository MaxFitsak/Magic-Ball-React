import React, { useState } from 'react';
import MagicBall from './сomponents/MagicBall';

const ANSWERS: string[] = [
  'Безперечно так',
  'Цілком імовірно',
  'Так, але не зараз',
  'Запитай пізніше',
  'Краще тобі не знати',
  'Навіть не думай',
  'Мої джерела кажуть «ні»',
  'Перспективи не дуже добрі'
];

function App() {
  const [question, setQuestion] = useState<string>('');
  const [submittedQuestion, setSubmittedQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string>('8');

  const handleAsk = () => {
    const randomIndex = Math.floor(Math.random() * ANSWERS.length);
    setSubmittedQuestion(question.trim());
    setAnswer(ANSWERS[randomIndex]);
  };

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>🎱 Магічна Куля передбачень</h1>

      <MagicBall
        answer={answer}
        question={submittedQuestion}
        onShake={handleAsk}
      />

      <div style={styles.controls}>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Наприклад: Чи здам я лабу?"
          style={styles.input}
        />
        <button onClick={handleAsk} style={styles.button}>
          Отримати відповідь
        </button>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  wrapper: {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '560px',
    margin: '40px auto',
    padding: '28px',
    backgroundColor: '#0f172a',
    color: '#f8fafc',
    borderRadius: '20px',
    textAlign: 'center',
    boxShadow: '0 12px 30px rgba(15, 23, 42, 0.25)'
  },
  title: {
    margin: '0 0 24px 0',
    fontSize: '26px'
  },
  controls: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
    flexWrap: 'wrap'
  },
  input: {
    padding: '10px 14px',
    borderRadius: '8px',
    border: '1px solid #475569',
    backgroundColor: '#1e293b',
    color: '#ffffff',
    fontSize: '15px',
    minWidth: '220px'
  },
  button: {
    padding: '10px 18px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: 'bold',
    cursor: 'pointer'
  }
};

export default App;
import { useState, useRef } from 'react';
import './App.css';

function App() {
  const [message, setMessage] = useState('');
  const [loseTurnedWin, setLoseTurnedWin] = useState(false);
  const [winButtonPosition, setWinButtonPosition] = useState<{ x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  function showWinMessage() {
    setMessage('🎉 Parabéns, você ganhou!');
    setTimeout(() => setMessage(''), 2500);
  }

  function turnLoseIntoWin() {
    setLoseTurnedWin(true);
    setMessage('🎉 Parabéns, você ganhou!');
    setTimeout(() => setMessage(''), 2500);
  }

  function moveWinButton(event: React.MouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).tagName === 'BUTTON') return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      setWinButtonPosition({ x, y });
      setMessage('🎉 Parabéns, você ganhou!');
      setTimeout(() => setMessage(''), 2500);
    }
  }

  return (
    <div
      className="container"
      ref={containerRef}
      onClick={moveWinButton}
      style={{ position: 'relative' }}
    >
      <h1>O jogo mais fácil do mundo</h1>
      <p>Escolha uma opção:</p>
      <div className="buttons">
        {winButtonPosition ? (
          <button
            className="btn btn-win"
            style={{
              position: 'absolute',
              left: winButtonPosition.x,
              top: winButtonPosition.y,
              zIndex: 10,
              transform: 'translate(-50%, -50%)',
            }}
            onClick={showWinMessage}
          >
            Ganhar
          </button>
        ) : (
          <button className="btn btn-win" onClick={showWinMessage}>Ganhar</button>
        )}
        <button
          className={`btn ${loseTurnedWin ? 'btn-win' : 'btn-lose'}`}
          onClick={loseTurnedWin ? showWinMessage : turnLoseIntoWin}
        >
          {loseTurnedWin ? 'Ganhar' : 'Perder'}
        </button>
      </div>
      {message && (
        <div className="message">
          {message}
        </div>
      )}
    </div>
  );
}

export default App;

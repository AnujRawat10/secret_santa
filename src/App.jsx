import { useState } from 'react';
import { ParticipantInput } from './components/ParticipantInput';
import { RevealCard } from './components/RevealCard';
import { Snowfall } from './components/Snowfall';
import { generatePairings } from './logic/pairing';

function App() {
  const [participants, setParticipants] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [currentRevealIndex, setCurrentRevealIndex] = useState(0);
  const [step, setStep] = useState('input'); // 'input', 'reveal', 'finished'

  const handleStart = (names) => {
    try {
      const pairs = generatePairings(names);
      setParticipants(names);
      setAssignments(pairs);
      setStep('reveal');
      setCurrentRevealIndex(0);
    } catch (e) {
      alert("Error generating pairings: " + e.message);
    }
  };

  const handleNextReveal = () => {
    if (currentRevealIndex < assignments.length - 1) {
      setCurrentRevealIndex(currentRevealIndex + 1);
    } else {
      setStep('finished');
    }
  };

  const handleReset = () => {
    setParticipants([]);
    setAssignments([]);
    setStep('input');
    setCurrentRevealIndex(0);
  };

  return (
    <main>
      <Snowfall />
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ color: 'var(--color-primary)', fontSize: '2.5rem', marginBottom: '0.5rem' }}>🎅 Secret Santa 🎄</h1>
        <p style={{ opacity: 0.8 }}>The "Pass the Device" Pairing App</p>
      </header>

      <div style={{
        background: 'var(--color-surface)',
        padding: '2rem',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
        minWidth: '320px',
        width: '100%',
        maxWidth: '500px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 1
      }}>
        {step === 'input' && (
          <ParticipantInput onStart={handleStart} />
        )}

        {step === 'reveal' && (
          <RevealCard
            key={currentRevealIndex}
            assignment={assignments[currentRevealIndex]}
            onNext={handleNextReveal}
          />
        )}

        {step === 'finished' && (
          <div className="finished-state">
            <span style={{ fontSize: '4rem', display: 'block', marginBottom: '1rem' }}>🎉</span>
            <h2 style={{ color: 'var(--color-secondary)', marginBottom: '1rem' }}>All pairs assigned!</h2>
            <p style={{ marginBottom: '2rem' }}>Every elf has their assignment.</p>
            <p style={{ marginBottom: '2rem', fontSize: '0.9rem', color: '#666' }}>
              (If you forgot, you'll have to start over!)
            </p>
            <button
              onClick={handleReset}
              style={{
                background: 'var(--color-primary)',
                color: 'white',
                padding: '1rem 2rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '1rem'
              }}
            >
              Start New Exchange
            </button>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;

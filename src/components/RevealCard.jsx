import { useState } from 'react';
import './RevealCard.css';

export function RevealCard({ assignment, onNext }) {
    const [isRevealed, setIsRevealed] = useState(false);

    const handleReveal = () => {
        setIsRevealed(true);
    };

    const handleDone = () => {
        setIsRevealed(false);
        onNext();
    };

    return (
        <div className={`reveal-card ${isRevealed ? 'revealed' : ''}`}>
            <div className="card-content">
                {!isRevealed ? (
                    <div className="state-hidden">
                        <span className="icon">🎁</span>
                        <h2>Pass the device to</h2>
                        <div className="participant-name">{assignment.giver}</div>
                        <p className="instruction">Tap below when you are ready</p>
                        <button className="reveal-btn" onClick={handleReveal}>
                            I am {assignment.giver}
                        </button>
                    </div>
                ) : (
                    <div className="state-revealed">
                        <span className="icon">🎅</span>
                        <h2>You are Secret Santa for</h2>
                        <div className="match-name">{assignment.receiver}</div>
                        <p className="shh">Shhh! Don't tell anyone!</p>
                        <button className="done-btn" onClick={handleDone}>
                            Got it! Clear Screen
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

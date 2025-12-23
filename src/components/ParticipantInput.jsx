import { useState } from 'react';
import './ParticipantInput.css';

export function ParticipantInput({ onStart }) {
    const [names, setNames] = useState([]);
    const [currentName, setCurrentName] = useState('');

    const handleAdd = (e) => {
        e.preventDefault();
        const trimmed = currentName.trim();
        if (trimmed && !names.includes(trimmed)) {
            setNames([...names, trimmed]);
            setCurrentName('');
        }
    };

    const handleRemove = (nameToRemove) => {
        setNames(names.filter(n => n !== nameToRemove));
    };

    const handleStart = () => {
        if (names.length >= 2) {
            onStart(names);
        }
    };

    return (
        <div className="participant-input">
            <h2>Who's participating?</h2>

            <form onSubmit={handleAdd} className="input-row">
                <input
                    type="text"
                    value={currentName}
                    onChange={(e) => setCurrentName(e.target.value)}
                    placeholder="Enter name (e.g. Elf Buddy)"
                    autoFocus
                />
                <button type="submit" disabled={!currentName.trim()}>Add</button>
            </form>

            <ul className="name-list">
                {names.map(name => (
                    <li key={name}>
                        <span>{name}</span>
                        <button
                            className="remove-btn"
                            onClick={() => handleRemove(name)}
                            aria-label={`Remove ${name}`}
                        >
                            ×
                        </button>
                    </li>
                ))}
                {names.length === 0 && <li className="empty-state">No elves added yet!</li>}
            </ul>

            <div className="actions">
                <p className="count">{names.length} participants</p>
                <button
                    className="start-btn"
                    onClick={handleStart}
                    disabled={names.length < 2}
                >
                    Start Pairing 🎁
                </button>
            </div>
        </div>
    );
}

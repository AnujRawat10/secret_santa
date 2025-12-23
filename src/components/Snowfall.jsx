import { useEffect, useState } from 'react';
import './Snowfall.css';

export function Snowfall() {
    const [snowflakes, setSnowflakes] = useState([]);

    useEffect(() => {
        const flakes = Array.from({ length: 50 }).map((_, i) => ({
            id: i,
            left: Math.random() * 100 + 'vw',
            animationDuration: Math.random() * 3 + 2 + 's',
            animationDelay: Math.random() * 5 + 's',
            opacity: Math.random()
        }));
        setSnowflakes(flakes);
    }, []);

    return (
        <div className="snowfall-container">
            {snowflakes.map(flake => (
                <div
                    key={flake.id}
                    className="snowflake"
                    style={{
                        left: flake.left,
                        animationDuration: flake.animationDuration,
                        animationDelay: flake.animationDelay,
                        opacity: flake.opacity
                    }}
                >
                    ❄
                </div>
            ))}
        </div>
    );
}

import './index.css';

import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { Game } from './gameLogic';

export const App = () => {
  useEffect(() => {
    const game = new Game();
    return () => {
      game.destroy();
    };
  }, []);

  return (
    <div id="game-container">
        {/* Background Elements */}
        <div className="bg-glow"></div>
        <div className="grid-overlay"></div>

        {/* HUD */}
        <div id="hud">
            <div className="stat-group">
                <span className="stat-label">SCORE</span>
                <span id="score" className="stat-value">0</span>
            </div>
            <div className="stat-group center">
                <span id="combo-badge" className="badge">x1</span>
                <div className="combo-container">
                    <div id="combo-bar"></div>
                </div>
            </div>
            <div className="stat-group right">
                <span className="stat-label">LIVES</span>
                <div id="lives-container" className="lives">
                    <div className="life active"></div>
                    <div className="life active"></div>
                    <div className="life active"></div>
                </div>
            </div>
        </div>

        {/* Game Arena */}
        <div id="arena"></div>

        {/* Screens */}
        <div id="screen-overlay" className="overlay visible">
            {/* Start Screen */}
            <div id="start-screen" className="screen">
                <h1 className="glitch-text" data-text="TAP FRENZY">TAP FRENZY</h1>
                <p className="subtitle">NEON EDITION</p>
                
                <div className="instructions">
                    <div className="instruction-item">
                        <span className="icon standard"></span>
                        <span>Tap circles before they vanish</span>
                    </div>
                    <div className="instruction-item">
                        <span className="icon gold"></span>
                        <span>Golden ones give bonus points</span>
                    </div>
                    <div className="instruction-item">
                        <span className="icon bomb"></span>
                        <span>Avoid the red bombs!</span>
                    </div>
                </div>

                <div className="input-wrapper">
                    <input type="text" id="player-name" placeholder="ENTER INITIALS" maxLength={3} />
                </div>

                <button id="start-btn" className="primary-btn">INITIALIZE SEQUENCE</button>
                
                <div className="high-score-hint">
                    BEST: <span id="best-score">0</span>
                </div>
            </div>

            {/* Game Over Screen */}
            <div id="game-over-screen" className="screen hidden">
                <h2 className="game-over-title">SEQUENCE TERMINATED</h2>
                
                <div className="final-stats">
                    <div className="final-stat">
                        <span className="label">FINAL SCORE</span>
                        <span id="final-score" className="value">0</span>
                    </div>
                    <div className="final-stat">
                        <span className="label">MAX COMBO</span>
                        <span id="max-combo" className="value">x1</span>
                    </div>
                </div>

                <div id="leaderboard">
                    <h3>ELITE OPERATORS</h3>
                    <div id="leaderboard-list">
                        {/* Populated by JS */}
                    </div>
                </div>

                <button id="restart-btn" className="primary-btn">REBOOT SYSTEM</button>
            </div>
        </div>
    </div>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

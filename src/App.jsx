import { useRef, useState } from "react"
import PoolTable from "./PoolTable.jsx"

export default function App() {
  const tableRef = useRef(null)
  const [power, setPower] = useState(58)
  const [shots, setShots] = useState(0)
  const [pocketed, setPocketed] = useState(0)
  const [resetId, setResetId] = useState(0)
  const [message, setMessage] = useState("Apunta hacia una bola y prepara tu primer tiro.")

  function recordShot() {
    setShots((current) => current + 1)
    setMessage("Tiro en movimiento…")
  }

  function takeShot() {
    tableRef.current?.shoot()
  }

  function handleRest(totalPocketed) {
    setPocketed(totalPocketed)
    setMessage(totalPocketed > pocketed ? "¡Buena! Una bola cayó en la tronera." : "Bolas quietas. Ajusta el ángulo y vuelve a tirar.")
  }

  function newRack() {
    setShots(0)
    setPocketed(0)
    setMessage("Partida nueva. La mesa está lista.")
    setResetId((current) => current + 1)
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="#mesa" aria-label="GameLocal, ir a la mesa">
          <span className="wordmark-mark" aria-hidden="true">8</span>
          <span>GAME<span className="wordmark-light">LOCAL</span></span>
        </a>
        <div className="connection-state"><span className="state-dot" />MODO PRÁCTICA <span className="state-divider">/</span> LOCAL</div>
      </header>

      <section className="game-layout" id="mesa" aria-labelledby="game-title">
        <div className="game-heading">
          <div>
            <p className="eyebrow">MESA ABIERTA · PARTIDA SIN LÍMITE</p>
            <h1 id="game-title">Tu mesa. Tu tiro.</h1>
            <p className="subtitle">Apunta con el puntero y controla la fuerza antes de golpear.</p>
          </div>
          <button type="button" className="reset-button" onClick={newRack}>
            <span aria-hidden="true">↻</span> Nueva partida
          </button>
        </div>

        <div className="game-board">
          <PoolTable
            key={resetId}
            ref={tableRef}
            power={power}
            resetId={resetId}
            onShot={recordShot}
            onRest={handleRest}
          />
        </div>

        <div className="play-controls">
          <div className="shot-info" aria-live="polite" aria-atomic="true">
            <span className="cue-indicator" aria-hidden="true" />
            <div>
              <span className="control-label">ESTADO DE LA MESA</span>
              <p>{message}</p>
            </div>
          </div>
          <div className="power-control">
            <label htmlFor="shot-power">Fuerza <strong>{power}%</strong></label>
            <input id="shot-power" type="range" min="10" max="100" value={power} onChange={(event) => setPower(Number(event.target.value))} />
            <div className="range-labels"><span>Suave</span><span>Fuerte</span></div>
          </div>
          <button type="button" className="shoot-button" onClick={takeShot}>
            Tirar <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="score-strip" aria-label="Estadísticas de esta partida">
          <div><span className="score-label">TIROS</span><strong>{shots}</strong></div>
          <div><span className="score-label">EMBOLSADAS</span><strong>{pocketed}<span className="score-total"> / 15</span></strong></div>
          <p>Partida local · Tu progreso se conserva mientras esta página esté abierta.</p>
        </div>
      </section>

      <footer className="footer-note">
        <span>GameLocal · Mesa de práctica</span>
        <span>Sin conexión a cuentas ni servidor externo</span>
      </footer>
    </main>
  )
}

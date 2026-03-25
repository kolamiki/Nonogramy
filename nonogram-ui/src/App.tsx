import { useEffect, useState } from 'react'
import { Grid3x3, RotateCcw, Sun, Moon, Wand2 } from 'lucide-react'

import NonogramGrid from './components/NonogramGrid/NonogramGrid'
import MarkedFieldsCounder from './components/MarkedFieldsCounter/MarkedFieldsCounder'
import ExportPanel from './components/ExportPanel/ExportPanel'
import './App.css'

// Helper: compute clues for a row
const getRowClues = (row: number[]): number[] => {
  const clues: number[] = [];
  let count = 0;
  for (let i = 0; i < row.length; i++) {
    if (row[i] === 1) { count++; if (i === row.length - 1) clues.push(count); }
    else { if (count > 0) clues.push(count); count = 0; }
  }
  return clues.length ? clues : [0];
};

// Helper: compute clues for a column
const getColClues = (grid: number[][], col: number): number[] => {
  const clues: number[] = [];
  let count = 0;
  for (let i = 0; i < grid.length; i++) {
    if (grid[i][col] === 1) { count++; if (i === grid.length - 1) clues.push(count); }
    else { if (count > 0) clues.push(count); count = 0; }
  }
  return clues.length ? clues : [0];
};

const makeGrid = (rows: number, cols: number): number[][] =>
  Array.from({ length: rows }, () => Array(cols).fill(0));

function App() {
  const [cols, setCols] = useState(5);
  const [rows, setRows] = useState(5);
  const [grid, setGrid] = useState<number[][]>(makeGrid(5, 5));
  const [isDark, setIsDark] = useState(true);

  // Apply theme to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    setGrid(makeGrid(rows, cols));
  }, [rows, cols]);

  const handleReset = () => setGrid(makeGrid(rows, cols));

  const handleInvert = () => {
    setGrid(prev => prev.map(row => row.map(cell => cell === 1 ? 0 : 1)));
  };

  const handleColsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Math.max(1, Math.min(30, Number(e.target.value)));
    if (!isNaN(v)) setCols(v);
  };

  const handleRowsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = Math.max(1, Math.min(30, Number(e.target.value)));
    if (!isNaN(v)) setRows(v);
  };

  const buildNonogramData = () => ({
    rows,
    cols,
    grid,
    rowClues: grid.map(row => getRowClues(row)),
    colClues: Array.from({ length: cols }, (_, col) => getColClues(grid, col)),
  });

  const handleLoadJson = (data: { rows: number; cols: number; grid: number[][], rowClues: number[][], colClues: number[][] }) => {
    setRows(data.rows);
    setCols(data.cols);
    setGrid(data.grid);
  };

  return (
    <div className="app-wrapper">
      {/* Header */}
      <header className="app-header">
        <div className="header-icon">
          <Grid3x3 size={26} color="#fff" />
        </div>
        <div className="header-text">
          <h1>Nonogram Creator</h1>
          <p>Twórz, eksportuj i zapisuj nonogramy</p>
        </div>

        {/* Theme toggle */}
        <div className="theme-toggle">
          <span className="theme-toggle-label">{isDark ? 'Dark' : 'Light'}</span>
          <button
            className={`theme-toggle-btn${isDark ? '' : ' light'}`}
            onClick={() => setIsDark(d => !d)}
            title="Przełącz tryb jasny/ciemny"
            aria-label="Przełącz motyw"
          >
            <span className="theme-toggle-knob">
              {isDark
                ? <Moon size={11} color="#fff" />
                : <Sun size={11} color="#fff" />
              }
            </span>
          </button>
        </div>
      </header>

      {/* Controls */}
      <div className="controls-panel">
        <div className="control-group">
          <label className="control-label">Kolumny</label>
          <input
            className="control-input"
            type="number"
            min={1}
            max={30}
            value={cols}
            onChange={handleColsChange}
          />
        </div>
        <div className="divider" />
        <div className="control-group">
          <label className="control-label">Wiersze</label>
          <input
            className="control-input"
            type="number"
            min={1}
            max={30}
            value={rows}
            onChange={handleRowsChange}
          />
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px' }}>
          <button className="btn-reset" onClick={handleInvert} style={{ margin: 0 }}>
            <Wand2 size={14} /> Negatyw
          </button>
          <button className="btn-reset" onClick={handleReset} style={{ margin: 0 }}>
            <RotateCcw size={14} /> Resetuj
          </button>
        </div>
      </div>

      {/* Board – wrapped in #nonogram-capture for html2canvas */}
      <div id="nonogram-capture">
        <div className="game-board">
          {/* Row clues left */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <div style={{ height: 'var(--col-clue-height, 0px)' }} />
            <MarkedFieldsCounder grid={grid} isRowCounter={true} />
          </div>

          {/* Column clues + grid */}
          <div className="counter-and-board">
            <MarkedFieldsCounder grid={grid} isRowCounter={false} />
            <NonogramGrid grid={grid} setGrid={setGrid} />
          </div>
        </div>
      </div>

      {/* Export panel */}
      <ExportPanel
        captureId="nonogram-capture"
        onLoadJson={handleLoadJson}
        buildNonogramData={buildNonogramData}
      />
    </div>
  );
}

export default App

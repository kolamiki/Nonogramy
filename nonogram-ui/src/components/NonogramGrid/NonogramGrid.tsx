import './NonogramGrid.css';

interface NonogramGridProps {
    grid: number[][];
    setGrid: (grid: number[][]) => void;
}

const NonogramGrid = ({ grid, setGrid }: NonogramGridProps) => {

    const columnsAmount = grid[0]?.length ?? 0;
    const rowsAmount = grid.length;

    const fillCell = (rowIndex: number, colIndex: number) => {
        const newGrid = grid.map(row => [...row]);
        newGrid[rowIndex][colIndex] = grid[rowIndex][colIndex] === 1 ? 0 : 1;
        setGrid(newGrid);
    };

    return (
        <div
            className="nonogram-grid"
            style={{
                gridTemplateColumns: `repeat(${columnsAmount}, 36px)`,
                gridTemplateRows: `repeat(${rowsAmount}, 36px)`,
            }}
        >
            {Array.from({ length: rowsAmount }).map((_, rowIndex) =>
                Array.from({ length: columnsAmount }).map((_, colIndex) => (
                    <div
                        key={`${rowIndex}-${colIndex}`}
                        className={`nonogram-grid-cell${grid[rowIndex][colIndex] === 1 ? ' filled' : ''}`}
                        onClick={() => fillCell(rowIndex, colIndex)}
                        title={`R${rowIndex + 1}/C${colIndex + 1}`}
                    />
                ))
            )}
        </div>
    );
};

export default NonogramGrid;
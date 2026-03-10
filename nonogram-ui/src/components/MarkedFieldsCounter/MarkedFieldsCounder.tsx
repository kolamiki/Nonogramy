import './MarkedFieldsCounter.css';

const MarkedFieldsCounder = ({ grid, isRowCounter }: { grid: number[][], isRowCounter: boolean }) => {

    const countMarkedFieldsInSingleRow = (rowIndex: number): number[] => {
        let count = 0;
        const clues: number[] = [];

        for (let i = 0; i < grid[rowIndex].length; i++) {
            if (grid[rowIndex][i] === 1) {
                count++;
                if (i === grid[rowIndex].length - 1) {
                    clues.push(count);
                }
            } else {
                if (count > 0) clues.push(count);
                count = 0;
            }
        }
        return clues;
    };

    const countMarkedFieldsInSingleColumn = (columnIndex: number): number[] => {
        let count = 0;
        const clues: number[] = [];
        for (let i = 0; i < grid.length; i++) {
            if (grid[i][columnIndex] === 1) {
                count++;
                if (i === grid.length - 1) {
                    clues.push(count);
                }
            } else {
                if (count > 0) clues.push(count);
                count = 0;
            }
        }
        return clues;
    };

    const renderMarkedFieldsInRow = () => (
        <div className="marked-fields-counter-row">
            {grid.map((_, rowIndex) => {
                const clues = countMarkedFieldsInSingleRow(rowIndex);
                return (
                    <div key={rowIndex} className="marked-fields-counter-row-item">
                        {clues.length === 0
                            ? <span className="marked-fields-counter-row-item-marked-fields" style={{ color: 'var(--text-muted)' }}>0</span>
                            : clues.map((val, i) => (
                                <span key={i} className="marked-fields-counter-row-item-marked-fields">{val}</span>
                            ))
                        }
                    </div>
                );
            })}
        </div>
    );

    const renderMarkedFieldsInColumn = () => (
        <div className="marked-fields-counter-column">
            {grid[0].map((_, colIndex) => {
                const clues = countMarkedFieldsInSingleColumn(colIndex);
                return (
                    <div key={colIndex} className="marked-fields-counter-column-item">
                        {clues.length === 0
                            ? <span className="marked-fields-counter-column-item-marked-fields" style={{ color: 'var(--text-muted)' }}>0</span>
                            : clues.map((val, i) => (
                                <span key={i} className="marked-fields-counter-column-item-marked-fields">{val}</span>
                            ))
                        }
                    </div>
                );
            })}
        </div>
    );

    return (
        <>{isRowCounter ? renderMarkedFieldsInRow() : renderMarkedFieldsInColumn()}</>
    );
};

export default MarkedFieldsCounder;

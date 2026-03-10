import { useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Image, FileText, Save, FolderOpen } from 'lucide-react';

interface NonogramData {
    rows: number;
    cols: number;
    grid: number[][];
    rowClues: number[][];
    colClues: number[][];
}

interface ExportPanelProps {
    captureId: string;
    onLoadJson: (data: NonogramData) => void;
    buildNonogramData: () => NonogramData;
}

const ExportPanel = ({ captureId, onLoadJson, buildNonogramData }: ExportPanelProps) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const getCanvas = async (): Promise<HTMLCanvasElement | null> => {
        const el = document.getElementById(captureId);
        if (!el) return null;

        const html = document.documentElement;

        // Remember current theme and force light mode for export
        const prevTheme = html.getAttribute('data-theme') ?? 'dark';
        html.setAttribute('data-theme', 'light');

        // Hide solution – cells appear empty
        el.classList.add('hide-solution');

        // Let the browser repaint with new styles
        await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

        const canvas = await html2canvas(el, {
            backgroundColor: '#ffffff',
            scale: 2,
            useCORS: true,
        });

        // Restore original theme and solution
        el.classList.remove('hide-solution');
        html.setAttribute('data-theme', prevTheme);

        return canvas;
    };


    const handleExportPng = async () => {
        const canvas = await getCanvas();
        if (!canvas) return;
        canvas.toBlob(blob => {
            if (!blob) return;
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'nonogram.png';
            a.click();
            URL.revokeObjectURL(url);
        }, 'image/png');
    };

    const handleExportPdf = async () => {
        const canvas = await getCanvas();
        if (!canvas) return;
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
            orientation: canvas.width > canvas.height ? 'landscape' : 'portrait',
            unit: 'px',
            format: [canvas.width, canvas.height],
        });
        pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
        pdf.save('nonogram.pdf');
    };

    const handleSaveJson = () => {
        const data = buildNonogramData();
        const json = JSON.stringify(data, null, 2);
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'nonogram.json';
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleLoadJson = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = evt => {
            try {
                const data: NonogramData = JSON.parse(evt.target?.result as string);
                if (
                    typeof data.rows === 'number' &&
                    typeof data.cols === 'number' &&
                    Array.isArray(data.grid)
                ) {
                    onLoadJson(data);
                } else {
                    alert('Nieprawidłowy format pliku JSON.');
                }
            } catch {
                alert('Błąd parsowania pliku JSON.');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    };

    return (
        <div className="export-panel">
            <div className="export-panel-title">Eksport / Import</div>

            <button className="btn-export png" onClick={handleExportPng} title="Eksportuj planszę do PNG (bez rozwiązania)">
                <Image size={15} /> Eksport PNG
            </button>

            <button className="btn-export pdf" onClick={handleExportPdf} title="Eksportuj planszę do PDF (bez rozwiązania)">
                <FileText size={15} /> Eksport PDF
            </button>

            <div className="export-sep" />

            <button className="btn-export save" onClick={handleSaveJson} title="Zapisz nonogram do JSON">
                <Save size={15} /> Zapisz JSON
            </button>

            <button className="btn-export load" onClick={() => fileInputRef.current?.click()} title="Wczytaj nonogram z JSON">
                <FolderOpen size={15} /> Wczytaj JSON
            </button>

            <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                style={{ display: 'none' }}
                onChange={handleLoadJson}
            />
        </div>
    );
};

export default ExportPanel;

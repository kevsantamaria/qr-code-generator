import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { useRef, useState } from 'react';

type Props = {
  link: string | null;
};

export default function QRDisplay({ link }: Props) {
  const [format, setFormat] = useState('png')
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  if (!link) return null;

  const downloadFile = (url: string, filename: string) => {
    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download = filename;
    downloadLink.click();
  };

  const handleDownloadPNG = () => {
    if (!canvasRef.current) return null;
    const dataURL = canvasRef.current.toDataURL('image/png');

    downloadFile(dataURL, 'qr-code.png');
  };

  const handleDownloadSVG = () => {
    if (!svgRef.current) return null;

    // serialize svg to string
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgRef.current);

    // create a blob to repesent as a binary
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const urlBlob = URL.createObjectURL(blob);

    downloadFile(urlBlob, 'qr-code.svg');
    URL.revokeObjectURL(urlBlob); // free memory
  };

const handleDownload = () => {
    if (format === 'png') {
    handleDownloadPNG()
  } else {
    handleDownloadSVG()
  }
}

  return (
    <section className="flex flex-col sm:flex-row bg-white text-[#222222] rounded-lg shadow-lg border-3">
      <main className="p-4">
        <QRCodeCanvas value={link} size={270} ref={canvasRef} />
        <QRCodeSVG value={link} ref={svgRef} className="hidden" />
      </main>
      <aside className="bg-primary w-full rounded p-2 flex flex-col gap-2">
        <header>
          <h3 className="font-bold">Download as:</h3>
        </header>
        <section className="flex items-center justify-around">
          <div className="flex flex-col">
            <label htmlFor="png" className="">
              PNG
            </label>
            <input id="png" value='png' checked={format === 'png'} onChange={() => setFormat('png')} type="radio" defaultChecked className="radio" />
          </div>
          <div className="flex flex-col">
            <label htmlFor="svg">SVG</label>
            <input id="svg" value='svsg' checked={format === 'svg'} onChange={() => setFormat('svg')} type="radio" className="radio" />
          </div>
        </section>
        <section>
          <button className="btn" onClick={handleDownload}>
            Download
          </button>
        </section>
      </aside>
    </section>
  );
}

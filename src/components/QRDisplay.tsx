import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { useRef, useState } from 'react';
import ColorInputs from './ColorInputs';
import { IconDownload } from '@tabler/icons-react';

type Props = {
  link: string | null;
};

export default function QRDisplay({ link }: Props) {
  const [format, setFormat] = useState('png');
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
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

  const handleDownload = () =>
    format === 'png' ? handleDownloadPNG() : handleDownloadSVG();

  return (
    <section className="flex flex-col sm:flex-row bg-white text-base-content-light rounded-lg shadow-lg border-3">
      <main className="p-4">
        <QRCodeCanvas
          value={link}
          size={270}
          ref={canvasRef}
          fgColor={fgColor}
          bgColor={bgColor}
        />
        <QRCodeSVG
          value={link}
          ref={svgRef}
          fgColor={fgColor}
          bgColor={bgColor}
          className="hidden"
        />
      </main>
      <aside className="bg-primary w-full rounded p-2 flex flex-col items-centerjustify-center gap-2">
        <ColorInputs
          fgColor={fgColor}
          setFgColor={setFgColor}
          bgColor={bgColor}
          setBgColor={setBgColor}
        />
        <section className="flex flex-row sm:flex-col items-center justify-center gap-2">
          <div className='flex flex-row items-center justify-center gap-2'>
            <div>
              <label
                className={`btn bg-secondary text-base-content-light rounded-lg border-none shadow-none hover:outline-2 ${
                  format === 'png' ? 'bg-white' : 'bg-inherit'
                }`}
              >
                PNG
                <input
                  value="png"
                  checked={format === 'png'}
                  onChange={() => setFormat('png')}
                  type="radio"
                  defaultChecked
                  className="hidden"
                />
              </label>
            </div>
            <div>
              <label
                className={`btn bg-secondary text-base-content-light rounded-lg border-none shadow-none hover:outline-2 ${
                  format === 'svg' ? 'bg-white' : 'bg-inherit'
                }`}
              >
                SVG
                <input
                  value="svg"
                  checked={format === 'svg'}
                  onChange={() => setFormat('svg')}
                  type="radio"
                  className="hidden"
                />
              </label>
            </div>
          </div>
          <button className="btn rounded-lg" onClick={handleDownload}>
            <span className="flex items-center gap-1">
              Download <IconDownload size={20} />
            </span>
          </button>
        </section>
      </aside>
    </section>
  );
}

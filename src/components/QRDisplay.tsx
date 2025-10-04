import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { useRef } from 'react';

type Props = {
  link: string | null;
};

export default function QRDisplay({ link }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  if (!link) return null;

  const downloadImg = (dataURL: string, format: string) => {
    const downloadLink = document.createElement('a');
    downloadLink.href = dataURL;
    downloadLink.download = format;
    downloadLink.click();
  };

  const handleDownloadPNG = () => {
    if (!canvasRef.current) return null;
    const dataURL = canvasRef.current.toDataURL('image/png');

    downloadImg(dataURL, 'qr-code.png');
  };

  const handleDownloadSVG = () => {
    if (!svgRef.current) return null;

    // serialize svg to string
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgRef.current);

    // create a blob to repesent as a binary
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const urlBlob = URL.createObjectURL(blob);

    downloadImg(urlBlob, 'qr-code.svg');
    URL.revokeObjectURL(urlBlob); // free memory
  };

  return (
    <div className="">
      <div className="p-4">
        <QRCodeCanvas value={link} size={270} ref={canvasRef} />
        <QRCodeSVG value={link} ref={svgRef} className="hidden" />
      </div>
      <div className="bg-primary w-full rounded-lg p-2">
        <button className="btn" onClick={handleDownloadPNG}>
          Download PNG
        </button>
        <button className="btn" onClick={handleDownloadSVG}>
          Download SVG
        </button>
      </div>
    </div>
  );
}

import { QRCodeCanvas } from 'qrcode.react';
import { useRef } from 'react';

type Props = {
  link: string | null;
};

export default function QRDisplay({ link }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  if (!link) return null;

  const handleDownloadPNG = () => {
    if (!canvasRef.current) return null;
    const dataURL = canvasRef.current.toDataURL('image/png');

    const downloadLink = document.createElement('a');
    downloadLink.href = dataURL;
    downloadLink.download = 'qr-code.png';
    downloadLink.click();
  };

  return (
    <div className=''>
      <div className='p-4'>
        <QRCodeCanvas value={link} size={270} ref={canvasRef} />
      </div>
      <div className="bg-primary w-full rounded-lg p-2">
        <button className="btn" onClick={handleDownloadPNG}>
          Download PNG
        </button>
      </div>
    </div>
  );
}

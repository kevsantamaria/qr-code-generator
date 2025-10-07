import { IconDownload } from '@tabler/icons-react';

type Props = {
  format: string;
  setFormat: React.Dispatch<React.SetStateAction<string>>;
  handleDownload: () => null | undefined;
};

function DownloadImage({ format, setFormat, handleDownload }: Props) {
  return (
    <section className="flex flex-row sm:flex-col items-center justify-center gap-2">
      <div className="flex flex-row items-center justify-center gap-2">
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
  );
}

export default DownloadImage;

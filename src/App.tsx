import LinkInput from '@/components/LinkInput';
import QRDisplay from '@/components/QRDisplay';
import { useState } from 'react';
import validateLink from '@/utils/validateLink';

export default function App() {
  const [link, setLink] = useState('');
  const [validLink, setValidLink] = useState<string | null>(null);

  const handleGenerate = () => {
    if (link === '') return alert('pon algo');
    if (validateLink(link)) {
      setValidLink(link);
    } else {
      alert('ponlo bien');
    }
  };

  return (
    <main className="h-screen flex flex-col items-center justify-center-safe gap-8">
      <h1 className='font-bold text-5xl'>QR Code Generator</h1>
      <article className="flex flex-col items-center justify-between gap-5">
        <section className=''>
          <LinkInput
            setLink={setLink}
            handleGenerate={handleGenerate}
            link={link}
          />
        </section>
        <section className='border-4 rounded h-80 w-80 flex items-center justify-center'>
          <QRDisplay link={validLink} />
        </section>
      </article>
    </main>
  );
}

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
    <div>
      <LinkInput
        setLink={setLink}
        handleGenerate={handleGenerate}
        link={link}
      />
      <QRDisplay link={validLink} />
    </div>
  );
}

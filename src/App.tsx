import { useState } from 'react';
import validateLink from '@/utils/validateLink';
import ThemeSwitcher from '@/components/ThemeSwitcher';
import LinkInput from '@/components/LinkInput';
import QRDisplay from '@/components/QRDisplay';
import Footer from '@/components/Footer';
import { ToastContainer } from 'react-toastify';
import {
  toastNotificationEmpty,
  toastNotificationError,
} from '@/components/ToastNotification';

export default function App() {
  const [link, setLink] = useState('');
  const [validLink, setValidLink] = useState<string | null>(null);

  const handleGenerate = () => {
    if (link === '') return toastNotificationEmpty();
    if (validateLink(link)) {
      setValidLink(link);
    } else {
      toastNotificationError();
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center mx-auto ">
      <header className="fixed top-4 right-4 m-2">
        <ThemeSwitcher />
      </header>
      <section className='mb-4'>
        <h1 className="font-bold text-[42px] sm:text-5xl text-center text-pretty">
          QR Code Generator
        </h1>
      </section>
      <main className="flex flex-col items-center justify-between gap-5">
        <section>
          <LinkInput
            setLink={setLink}
            handleGenerate={handleGenerate}
            link={link}
          />
        </section>
        <section>
          <QRDisplay link={validLink} />
        </section>
      </main>
      <ToastContainer />
      <footer className="w-full fixed bottom-1 left-1 text-lg m-2">
        <Footer />
      </footer>
    </div>
  );
}

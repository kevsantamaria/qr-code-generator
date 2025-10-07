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
      setLink('')
    } else {
      toastNotificationError();
    }
  };

  return (
  <div className="min-h-screen flex flex-col overflow-hidden">
    {/* HEADER */}
    <header className="flex items-center justify-end p-4">
      <ThemeSwitcher />
    </header>

    {/* MAIN */}
    <main className="flex flex-col flex-grow items-center justify-center px-4 text-center gap-6">
      <h1 className="font-bold text-[42px] sm:text-5xl text-pretty">
        QR Code Generator
      </h1>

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

    {/* TOASTS */}
    <ToastContainer />

    {/* FOOTER */}
    <footer className="p-4 text-left">
      <Footer />
    </footer>
  </div>
);

}

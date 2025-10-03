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
    <div className='h-screen flex flex-col items-center justify-center'>
      <div className="absolute top-0 right-0 m-4 text-foreground-custom">
        <ThemeSwitcher />
      </div>
      <main className="flex flex-col items-center justify-center gap-8 mx-auto">
        <h1 className="font-bold text-5xl text-primary-custom text-center">
          QR Code Generator
        </h1>
        <article className="flex flex-col items-center justify-between gap-5">
          <section className="">
            <LinkInput
              setLink={setLink}
              handleGenerate={handleGenerate}
              link={link}
            />
          </section>
          <section className="border-3 rounded-lg shadow-lg h-80 w-80 flex items-center justify-center">
            <QRDisplay link={validLink} />
          </section>
        </article>
        <ToastContainer />
      </main>
      <footer className='w-full absolute bottom-0 left-0 right-0'>
        <Footer/>
      </footer>
    </div>
  );
}

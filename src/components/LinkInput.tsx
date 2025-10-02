type Props = {
  handleGenerate: () => void;
  setLink: React.Dispatch<React.SetStateAction<string>>;
  link: string;
};

export default function LinkInput({ handleGenerate, setLink, link }: Props) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLink(value);
  };

  return (
    <section className="flex items-center justify-center gap-4">
      <input
        type="text"
        onChange={handleChange}
        value={link}
        autoFocus
        spellCheck="false"
        placeholder="https://www.mysite.com"
        onKeyDown={(e) => e.key === 'Enter' && handleGenerate}
        className="bg-white border-3 rounded-lg w-60 p-1 selection:bg-primary-custom"
      />
      <button
        onClick={handleGenerate}
        className="bg-primary-custom px-4 py-2 font-bold rounded-lg w-30 shadow-lg transition-transform active:scale-95 hover:scale-105"
      >
        Generate
      </button>
    </section>
  );
}

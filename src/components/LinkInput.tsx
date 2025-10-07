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
        id="link-input"
        type="text"
        required
        onChange={handleChange}
        value={link}
        autoFocus
        spellCheck="false"
        placeholder="https://mysite.com"
        onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
        className="input input-primary sm:w-60 w-50 rounded-lg selection:bg-primary"
      />
      <button
        onClick={handleGenerate}
        className="btn btn-primary text-base-content-light font-bold rounded-lg transition-transform active:scale-95 hover:scale-105"
      >
        Generate
      </button>
    </section>
  );
}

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
        placeholder="https://www.mysite.com"
        className="border-4 rounded w-60 p-1"
      />
      <button
        onClick={handleGenerate}
        className="bg-amber-600 px-4 py-2 border-4 rounded w-[65%]"
      >
        Submit
      </button>
    </section>
  );
}

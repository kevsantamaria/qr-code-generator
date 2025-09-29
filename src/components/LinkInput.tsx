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
    <div>
      <input type="text" onChange={handleChange} value={link} />
      <button onClick={handleGenerate}>Submit</button>
    </div>
  );
}

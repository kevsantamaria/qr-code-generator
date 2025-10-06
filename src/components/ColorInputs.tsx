type Props = {
  fgColor: string;
  setFgColor: React.Dispatch<React.SetStateAction<string>>;
  bgColor: string;
  setBgColor: React.Dispatch<React.SetStateAction<string>>;
};

function ColorInputs({ fgColor, setFgColor, bgColor, setBgColor }: Props) {
  return (
    <div>
      <label>
        Foreground Color
        <input
          type="color"
          value={fgColor}
          onChange={(e) => setFgColor(e.target.value)}
        />
      </label>
      <label>
        Background Color
        <input
          type="color"
          value={bgColor}
          onChange={(e) => setBgColor(e.target.value)}
        />
      </label>
    </div>
  );
}

export default ColorInputs;

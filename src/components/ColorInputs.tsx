type Props = {
  fgColor: string;
  setFgColor: React.Dispatch<React.SetStateAction<string>>;
  bgColor: string;
  setBgColor: React.Dispatch<React.SetStateAction<string>>;
};

function ColorInputs({ fgColor, setFgColor, bgColor, setBgColor }: Props) {
  return (
    <div className="flex sm:flex-col flex-row items-center justify-around">
      <div className="flex flex-col-reverse justify-center items-center">
        <label htmlFor="fg-color" className="font-bold">
          Foreground Color
        </label>
        <input
          id="fg-color"
          type="color"
          value={fgColor}
          onChange={(e) => setFgColor(e.target.value)}
          className="w-full h-15 cursor-pointer custom-input-color"
        />
      </div>
      <div className="flex flex-col-reverse justify-center items-center">
        <label htmlFor="bg-color" className="font-bold">
          Background Color
        </label>
        <input
          id="bg-color"
          type="color"
          value={bgColor}
          onChange={(e) => setBgColor(e.target.value)}
          className="w-full h-15 cursor-pointer custom-input-color"
        />
      </div>
    </div>
  );
}

export default ColorInputs;

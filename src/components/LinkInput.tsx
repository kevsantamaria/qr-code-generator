

export default function LinkInput({handleGenerate, setLink}) {
  

      const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLink(value)
  }

    return (
    <div>
        <input type="text" 
         onChange={handleChange}
        />
        <button onClick={handleGenerate}>Submit</button>
    </div>
  )
}

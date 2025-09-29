

export default function LinkInput({handleGenerate, handleChange}) {
  

  

    return (
    <div>
        <input type="text" 
         onChange={handleChange}
        />
        <button onClick={handleGenerate}>Submit</button>
    </div>
  )
}

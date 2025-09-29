import {useState} from 'react'
import {validateLink} from '../utils/validateLink'


export default function LinkInput() {
  const [link, setLink] = useState('')
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLink(value)
  }
  
  const handleGenerate = () => {
    const isValid = validateLink(link);
    if (!isValid) alert("ponlo bien")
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

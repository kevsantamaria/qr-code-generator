import LinkInput from '../src/components/LinkInput'
import QRDisplay from '../src/components/QRDisplay'
import {useState} from 'react'
import {validateLink} from './utils/validateLink'

function App() {
  const [link, setLink] = useState('')
  const [validLink, setValidLink] = useState<string | null>(null)

    const handleGenerate = () => {
    if (link === '') return alert('pon algo')
    if (validateLink(link)) {
        setValidLink(link)
    } else {
        alert('ponlo bien')
    }
  }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLink(value)
  }

  return (
    <div>
      <LinkInput handleChange={handleChange} handleGenerate={handleGenerate}/>
      <QRDisplay 
        link={validLink}
      />
    </div>
  )
}

export default App
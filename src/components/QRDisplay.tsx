import { QRCodeCanvas } from 'qrcode.react';

type Props = {
  link: string | null
}

function QRDisplay({link}: Props) {
  
  if (!link) return null
  
  return (
    <div>
      <QRCodeCanvas
        value={link}
        size={200}
      />
    </div>
  )
}

export default QRDisplay
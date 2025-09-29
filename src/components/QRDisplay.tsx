import { QRCodeCanvas } from 'qrcode.react';

function QRDisplay({link}: string | null) {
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
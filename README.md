# QR Code Generator with React

A simple **React + TypeScript** web application that allows you to generate QR codes from user-inputted URLs.

## ⚡ Features

1. Input field for URLs.
2. Automatic URL validation.
3. QR code generation dynamically:
   - Can be rendered as **Canvas** or **SVG**.
4. Real-time QR preview.
5. Optional: Download QR as PNG or SVG.
6. Modular architecture:
   - `InputUrl` component → handles input and generate button.
   - `QRDisplay` component → displays the QR code.
7. Reusable `isValidUrl` function in `utils/` to validate URLs.

---

## 📂 Project Structure

```

src/
├─ components/
│  ├─ InputUrl.tsx      # Input and generate button
│  └─ QRDisplay.tsx     # QR rendering component
├─ utils/
│  └─ validateUrl.ts    # URL validation function
├─ App.tsx              # Main app component
└─ main.tsx             # Entry point

```

**Flow of data:**

```

InputUrl -> validation -> QRDisplay -> (optional download)

````

---

## 📸 Screenshots / Demo

![QR Generator Demo](./screenshots/demo.gif)  
*Shows generating a QR code in real-time from a URL input.*

**Live Demo (if deployed):**  
[https://your-demo-link.vercel.app](https://your-demo-link.vercel.app)

---

## 🚀 Installation

1. Clone the repo:

```bash
git clone https://github.com/your-username/qr-generator.git
cd qr-generator
````

2. Install dependencies:

```bash
npm install
```

3. Start development server:

```bash
npm run dev
```

4. Open in browser:

```
http://localhost:5173
```

---

## 🔧 Usage

1. Enter a valid URL (e.g., `https://google.com`).
2. Click the **Generate** button.
3. See the corresponding QR code appear.
4. (Optional) Download as PNG or SVG if implemented.

---

## 🧩 Example Usage

```ts
import { isValidUrl } from "./utils/validateUrl";

console.log(isValidUrl("https://google.com")); // true
console.log(isValidUrl("nota-url"));           // false
```

---

## 🌐 Future Improvements / Roadmap

* [x] Generate QR from URL
* [x] URL validation
* [ ] Download QR as PNG or SVG
* [ ] Customize QR colors, size, and optional logo
* [ ] Animations or dynamic styling with `QRCodeSVG`
* [ ] Dark/Light mode support for the app

---

## 🧪 Testing

For running tests (if implemented):

```bash
npm run test
```

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m 'Add some feature'`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

---

## 📌 Notes

* URL validation uses JavaScript's `URL` class.
* App is scalable:

  * Local state with `useState` for simple scenarios.
  * Can easily migrate to **Zustand** or **Context API** for shared state across components.

---

## 🌐 Stack Versions

* React 18.2.0
* TypeScript 5.1
* Tailwind CSS 3.3
* qrcode.react 2.1.0
* Vite 5.0

---

## 📄 License

MIT License © 2025
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

```

---

Este README incluye:  
- Tecnología y stack.  
- Flujo de componentes y proyecto.  
- Capturas/demo.  
- Ejemplo de código.  
- Roadmap y futuras mejoras.  
- Instalación y uso.  
- Licencia y badge profesional.  

---

Si quieres, puedo hacer **una versión aún más completa** donde:  
- Se incluya **el toggle Light/Dark mode** con DaisyUI.  
- Los **toasts de React-Toastify** respeten los temas.  
- Todo quede listo para **producción y despliegue rápido**.  

¿Quieres que haga eso?
```

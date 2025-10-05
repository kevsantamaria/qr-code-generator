# QR Code Generator

A simple **React + TypeScript** web application that allows you to generate and download QR codes from user-inputted URLs.

## ⚡ Features

1. URL validation.
2. Responsive UI with Light and Dark mode.
3. Toast notifications for empty input or invalid URL.
4. QR code generation dynamically.
5. Download QR as PNG or SVG.

## 📸 Screenshots / Demo

![QR Generator Demo](./screenshots/demo.gif)  
*Shows generating a QR code in real-time from a URL input.*

**Live Demo (if deployed):**  
[https://your-demo-link.vercel.app](https://your-demo-link.vercel.app)

## 🚀 Installation

1. Clone the repo:
```bash
git clone https://github.com/kevsantamaria/qr-code-generator.git

cd qr-code-generator
```

2. Install dependencies:
```bash
bun install
```

3. Start development server:
```bash
bun dev
```

4. Open in browser:
```
http://localhost:5173
```

## 🔧 Usage

1. Enter a valid URL (e.g., `https://google.com`).
2. Click the **Generate** button.
3. See the corresponding QR code appear.
4. (Optional) Download as PNG or SVG.

## 🌐 Future Improvements / Roadmap

* [x] Generate QR from URL
* [x] URL validation
* [x] Download QR as PNG or SVG
* [ ] Customize QR colors, size, and optional logo
* [ ] Animations or dynamic styling with `QRCodeSVG`
* [x] Dark/Light mode support for the app
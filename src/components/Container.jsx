import React, { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import "./Container.css";

export default function Container() {
  const [text, setText] = useState("");
  const [qrValue, setQrValue] = useState("");
  const qrRef = useRef(); // Reference for QRCodeCanvas

  const generateQR = () => {
    setQrValue(text);
  };

  const downloadQR = () => {
    const canvas = qrRef.current.querySelector("canvas"); // get canvas
    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = "qrcode.png";
    link.click();
  };

  return (
    <div className="container">
      <h1>QR Code Generator</h1>

      <div className="input-box">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text or URL..."
        />
        <button onClick={generateQR}>Generate</button>
      </div>

      {qrValue && (
        <div className="qr-section">
          <div ref={qrRef} className="qr-box">
            <QRCodeCanvas value={qrValue} size={220} />
          </div>
          <button onClick={downloadQR} className="download-btn">
            Download QR
          </button>
        </div>
      )}
    </div>
  );
}

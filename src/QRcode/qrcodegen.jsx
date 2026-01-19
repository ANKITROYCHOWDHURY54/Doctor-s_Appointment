import { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function QRCodeGenerator() {
  const [text, setText] = useState("");
  const [qrValue, setQrValue] = useState("");
  const qrRef = useRef();

  // Generate QR Code from input
  const handleGenerate = () => {
    setQrValue(text);
  };

  // Download QR Code as PNG
  const handleDownload = () => {
    const canvas = qrRef.current.querySelector("canvas");
    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");
    
    let downloadLink = document.createElement("a");
    downloadLink.href = pngUrl;
    downloadLink.download = "qrcode.png";
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-4">QR Code Generator</h1>

      <input
        type="text"
        placeholder="Enter text or URL"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="border rounded p-2 w-64 mb-4"
      />

      <div className="flex gap-4">
        <button
          onClick={handleGenerate}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg shadow"
        >
          Generate
        </button>

        <button
          onClick={handleDownload}
          disabled={!qrValue}
          className={`px-4 py-2 rounded-lg shadow ${
            qrValue ? "bg-green-500 text-white" : "bg-gray-400 text-gray-200"
          }`}
        >
          Download
        </button>
      </div>

      <div ref={qrRef} className="mt-6">
        {qrValue && (
          <QRCodeCanvas
            value={qrValue}
            size={200}
            bgColor="#ffffff"
            fgColor="#000000"
            level="H"
            includeMargin={true}
          />
        )}
      </div>
    </div>
  );
}
        
// app/page.tsx
'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';

export default function Home() {
  const [text, setText] = useState('https://github.com/dogan-keles');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6 bg-gray-50 text-gray-900">
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-xl border border-gray-100 flex flex-col items-center gap-6">

        {/* Title */}
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight">
          QR Code <span className="text-blue-600">Generator</span>
        </h1>

        <p className="text-gray-600 text-center -mt-2">
          Enter a link or text below to generate your QR code instantly.
        </p>

        {/* Input Field */}
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter link or text here..."
          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition shadow-sm"
        />

        {/* QR Code Display Area */}
        <div className="p-4 bg-white border-4 border-dashed border-gray-200 rounded-2xl shadow-inner mt-4">
          {text ? (
            <QRCodeSVG
              value={text}
              size={200}
              bgColor={"#ffffff"}
              fgColor={"#000000"}
              level={"H"}
              includeMargin={false}
            />
          ) : (
            <div className="w-[200px] h-[200px] flex items-center justify-center text-gray-400 text-center border border-gray-200 rounded-lg bg-gray-50">
              <p className="text-sm px-4">Please enter some text.</p>
            </div>
          )}
        </div>

        {/* Footer - Developer Info */}

      </div>
    </main>
  );
}
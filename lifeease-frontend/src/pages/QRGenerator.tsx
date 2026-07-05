import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { QRCodeSVG } from 'qrcode.react';
import { QrCode, Download } from 'lucide-react';

export function QRGenerator() {
    const [text, setText] = useState('https://github.com');
    const [qrValue, setQrValue] = useState('https://github.com');

    const generate = (e: React.FormEvent) => {
        e.preventDefault();
        setQrValue(text);
    };

    const downloadQR = () => {
        const svg = document.getElementById("qr-code-svg");
        if (!svg) return;
        
        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();
        
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            if(ctx) {
                ctx.fillStyle = "white"; // Add white background
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0);
            }
            const pngFile = canvas.toDataURL("image/png");
            
            const downloadLink = document.createElement("a");
            downloadLink.download = "qrcode.png";
            downloadLink.href = `${pngFile}`;
            downloadLink.click();
        };
        img.src = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svgData)));
    };

    return (
        <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-gray-500/10 text-gray-500">
                        <QrCode size={28} />
                    </div>
                    QR Code Generator
                </h1>
                <p className="text-gray-600 dark:text-gray-400">Convert any text or URL into a downloadable QR code.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <Card>
                    <form onSubmit={generate} className="space-y-6">
                        <Input 
                            label="URL or Text" 
                            placeholder="e.g. https://google.com" 
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            required
                        />
                        <Button type="submit" className="w-full h-12 text-lg">
                            Generate QR
                        </Button>
                    </form>
                </Card>

                <Card className="flex flex-col items-center justify-center p-8 bg-gray-50 dark:bg-gray-800/50">
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
                        <QRCodeSVG 
                            id="qr-code-svg"
                            value={qrValue} 
                            size={200}
                            level="H"
                            includeMargin={true}
                        />
                    </div>
                    <Button variant="outline" onClick={downloadQR} className="flex items-center gap-2 border-dashed border-[#aa3bff] text-[#aa3bff]">
                        <Download size={18} /> Download PNG
                    </Button>
                </Card>
            </div>
        </div>
    );
}

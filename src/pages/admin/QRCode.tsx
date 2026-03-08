// Admin QR Code page
import { useNavigate, useParams } from 'react-router-dom';
import { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

export default function AdminQRCode() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const downloadQR = () => {
    if (canvasRef.current) {
      const link = document.createElement('a');
      link.download = 'qr-code.png';
      link.href = canvasRef.current.toDataURL('image/png');
      link.click();
    }
  };

  const printQR = () => {
    if (canvasRef.current) {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write('<html><head><title>QR Code</title></head><body style="text-align: center;">');
        printWindow.document.write('<img src="' + dataUrl + '" style="max-width: 100%;"/>');
        printWindow.document.write('</body></html>');
        printWindow.document.close();
        printWindow.print();
      }
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="max-w-md flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <h1 className="text-2xl font-black">
              QR Code
            </h1>
            <p className="text-slate-500">Warsztaty Matematyczne • 15:30</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 p-8 flex flex-col items-center gap-6">
          <div className="size-56 bg-white rounded-2xl flex items-center justify-center border-4 border-[#13ec37]/20">
            <QRCodeCanvas ref={canvasRef} value={`http://localhost:5173/admin/classes/${id}/qr`} size={200} bgColor="#ffffff" fgColor="#000000" />
          </div>
          <div className="text-center">
            <p className="font-black text-xl">Warsztaty Matematyczne</p>
            <p className="text-slate-500">Anna Nowak • Sala 204 • 15:30–17:00</p>
          </div>
          <div className="w-full flex flex-col gap-3">
            <button className="w-full py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl flex items-center justify-center gap-2" onClick={downloadQR}>
              <span className="material-symbols-outlined">download</span>
              Pobierz QR kod
            </button>
            <button className="w-full py-3 bg-slate-100 text-slate-700 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors" onClick={printQR}>
              <span className="material-symbols-outlined">print</span>
              Drukuj
            </button>
          </div>
          <p className="text-xs text-slate-400 text-center">Uczniowie skanują ten kod, aby potwierdzić obecność na zajęciach.</p>
        </div>
      </div>
    </div>
  );
}

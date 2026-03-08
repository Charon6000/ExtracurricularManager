import { useNavigate } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';

export default function VolunteerQRScanner() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [scanned, setScanned] = useState<string | null>(null);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const containerId = 'volunteer-qr-reader';

  useEffect(() => {
    const startScanner = async () => {
      try {
        const scanner = new Html5Qrcode(containerId);
        scannerRef.current = scanner;

        await scanner.start(
          { facingMode: 'environment' },
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
          },
          (decodedText) => {
            setScanned(decodedText);
            scanner.stop().catch(() => {});
          },
          () => {}
        );
      } catch (e) {
        setError('Nie udało się uruchomić kamery. Sprawdź uprawnienia przeglądarki.');
        console.error(e);
      }
    };

    startScanner();
    return () => {
      if (scannerRef.current?.isScanning) {
        scannerRef.current.stop().catch(() => {});
      }
      scannerRef.current = null;
    };
  }, []);

  const handleBack = () => {
    if (scannerRef.current?.isScanning) {
      scannerRef.current.stop().catch(() => {});
    }
    navigate('/volunteer');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <div className="flex items-center gap-3 px-4 sm:px-5 py-4 bg-white border-b border-slate-200">
        <button
          onClick={handleBack}
          className="p-2 hover:bg-[#13ec37]/10 rounded-xl transition-colors"
          type="button"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h1 className="text-xl font-black">Skanuj kod QR</h1>
          <p className="text-sm text-slate-500">Szybka obecność ucznia</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-5 py-6">
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
            {error}
          </div>
        )}

        {scanned ? (
          <div className="w-full max-w-md text-center space-y-4">
            <div className="p-4 bg-[#13ec37]/10 border border-[#13ec37]/30 rounded-xl">
              <span className="material-symbols-outlined text-4xl text-[#13ec37]">check_circle</span>
              <p className="font-bold mt-2 text-[#102213]">Kod zeskanowany</p>
              <p className="text-sm text-slate-600 break-all mt-1">{scanned}</p>
            </div>
            <p className="text-xs text-slate-500">Obecność zostanie zapisana (integracja z backendem w przygotowaniu).</p>
            <button
              onClick={() => { setScanned(null); navigate('/volunteer'); }}
              className="w-full py-3 bg-[#13ec37] text-[#102213] font-bold rounded-xl"
            >
              Wróć do panelu
            </button>
          </div>
        ) : (
          <>
            <div
              id={containerId}
              className="w-full max-w-sm rounded-2xl overflow-hidden border-4 border-[#13ec37]/30 bg-black"
            />
            <p className="mt-4 text-sm text-slate-600 text-center">Skieruj kamerę na kod QR ucznia</p>
          </>
        )}
      </div>
    </div>
  );
}

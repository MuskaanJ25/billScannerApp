import { useMemo, useState } from 'react';
import Tesseract from 'tesseract.js';
import { ReceiptText } from 'lucide-react';
import { motion } from 'framer-motion';
import BillScannerForm from './components/BillScannerForm';
import ExtractedBillCard from './components/ExtractedBillCard';
import { extractBillDetails } from './utils/extractBillDetails';

const INITIAL_PROGRESS = 'Reading image...';

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [progressLabel, setProgressLabel] = useState(INITIAL_PROGRESS);
  const [scannedBill, setScannedBill] = useState(null);
  const [saveMessage, setSaveMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const canScan = useMemo(() => Boolean(selectedFile) && !isScanning, [selectedFile, isScanning]);

  const handleFileChange = (event) => {
    const [file] = event.target.files ?? [];
    setSelectedFile(file || null);
    setSaveMessage('');
    setErrorMessage('');
  };

  const handleScan = async () => {
    if (!canScan || !selectedFile) return;

    setIsScanning(true);
    setProgressLabel(INITIAL_PROGRESS);
    setSaveMessage('');
    setErrorMessage('');

    try {
      const { data } = await Tesseract.recognize(selectedFile, 'eng', {
        logger: (info) => {
          if (info?.status) {
            const percent = typeof info.progress === 'number' ? ` ${Math.round(info.progress * 100)}%` : '';
            setProgressLabel(`${info.status}${percent}`);
          }
        },
      });

      const extracted = extractBillDetails(data.text);
      setScannedBill(extracted);

      const response = await fetch('/api/bills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...extracted,
          imageName: selectedFile.name,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        throw new Error(payload.error || 'Could not save bill to Firebase.');
      }

      setSaveMessage(`Saved to Firebase (id: ${payload.id})`);
    } catch (error) {
      setErrorMessage(error.message || 'Failed to scan this bill. Please try a clearer image.');
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-ink-50 to-white font-sans text-ink-900">
      <section className="bg-gradient-to-br from-brand-500 to-brand-700 px-4 py-10 text-white">
        <motion.div
          className="mx-auto w-full max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="mb-3 inline-flex rounded-full bg-white/20 p-2">
            <ReceiptText className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Bill Scanner</h1>
          <p className="mt-2 text-base text-blue-50">
            Upload any bill image and save extracted details to Firebase in one tap.
          </p>
        </motion.div>
      </section>

      <section className="mx-auto grid w-full max-w-xl gap-5 px-4 py-6 md:max-w-3xl md:grid-cols-2 md:gap-6">
        <BillScannerForm
          file={selectedFile}
          onFileChange={handleFileChange}
          onScan={handleScan}
          isScanning={isScanning}
          progressLabel={progressLabel}
        />
        <ExtractedBillCard bill={scannedBill} saveMessage={saveMessage} errorMessage={errorMessage} />
      </section>
    </main>
  );
}

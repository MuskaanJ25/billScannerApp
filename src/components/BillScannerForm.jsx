import { Camera, FileImage, LoaderCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function BillScannerForm({
  file,
  onFileChange,
  onScan,
  isScanning,
  progressLabel,
}) {
  return (
    <motion.section
      className="rounded-2xl bg-white p-5 shadow-sm md:p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="mb-4 flex items-center gap-3">
        <div className="rounded-xl bg-brand-50 p-2 text-brand-600">
          <Camera className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-ink-900">Upload Bill Image</h2>
          <p className="text-base text-ink-600">Take a clear photo or choose from your gallery.</p>
        </div>
      </div>

      <label
        htmlFor="bill-image"
        className="mb-5 flex min-h-[120px] w-full cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-brand-100 bg-ink-50 px-4 py-6 text-center"
      >
        <div className="space-y-2">
          <FileImage className="mx-auto h-8 w-8 text-brand-600" />
          <p className="text-base font-medium text-ink-900">{file ? file.name : 'Tap to choose bill image'}</p>
          <p className="text-base text-ink-600">PNG, JPG, or JPEG</p>
        </div>
      </label>

      <input
        id="bill-image"
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={onFileChange}
      />

      <button
        type="button"
        onClick={onScan}
        disabled={!file || isScanning}
        className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 text-base font-semibold text-white transition-all hover:brightness-110 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isScanning ? <LoaderCircle className="h-5 w-5 animate-spin" /> : <Camera className="h-5 w-5" />}
        {isScanning ? progressLabel : 'Scan and Save Bill'}
      </button>
    </motion.section>
  );
}

import { Building2, Calendar, CheckCircle2, CircleAlert, DollarSign, FileText } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ExtractedBillCard({ bill, saveMessage, errorMessage }) {
  if (!bill && !saveMessage && !errorMessage) {
    return (
      <section className="rounded-2xl bg-white p-5 text-center shadow-sm md:p-6">
        <FileText className="mx-auto mb-3 h-8 w-8 text-ink-600" />
        <h3 className="text-lg font-semibold text-ink-900">No bill scanned yet</h3>
        <p className="mt-1 text-base text-ink-600">Upload a bill image to extract details automatically.</p>
      </section>
    );
  }

  return (
    <motion.section
      className="space-y-4 rounded-2xl bg-white p-5 shadow-sm md:p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="flex items-center gap-2">
        <FileText className="h-5 w-5 text-brand-600" />
        <h3 className="text-lg font-semibold text-ink-900">Extracted Details</h3>
      </div>

      {bill && (
        <div className="space-y-3">
          <div className="flex items-center justify-between rounded-xl bg-ink-50 px-4 py-3">
            <span className="flex items-center gap-2 text-base text-ink-700">
              <Building2 className="h-4 w-4" />
              Company
            </span>
            <span className="text-base font-semibold text-ink-900">{bill.companyName || 'Unknown'}</span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-ink-50 px-4 py-3">
            <span className="flex items-center gap-2 text-base text-ink-700">
              <DollarSign className="h-4 w-4" />
              Total
            </span>
            <span className="text-base font-semibold text-ink-900">
              {typeof bill.totalCost === 'number' ? `$${bill.totalCost.toFixed(2)}` : 'Not found'}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl bg-ink-50 px-4 py-3">
            <span className="flex items-center gap-2 text-base text-ink-700">
              <Calendar className="h-4 w-4" />
              Date
            </span>
            <span className="text-base font-semibold text-ink-900">{bill.billDate || 'Not found'}</span>
          </div>
        </div>
      )}

      {saveMessage && (
        <div className="flex items-start gap-2 rounded-xl bg-success-100 px-4 py-3 text-success-700">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="text-base">{saveMessage}</p>
        </div>
      )}

      {errorMessage && (
        <div className="flex items-start gap-2 rounded-xl bg-danger-100 px-4 py-3 text-danger-700">
          <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" />
          <p className="text-base">{errorMessage}</p>
        </div>
      )}
    </motion.section>
  );
}

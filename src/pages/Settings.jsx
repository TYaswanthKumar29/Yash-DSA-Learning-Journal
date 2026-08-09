import { useRef, useState } from 'react';
import { Download, Upload, Trash2 } from 'lucide-react';
import Header from '../components/Header';
import ConfirmDialog from '../components/ConfirmDialog';
import { exportAllData, importAllData, clearAllData } from '../utils/storage';

export default function Settings() {
  const fileInputRef = useRef(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [toast, setToast] = useState(null);

  function showToast(message, tone = 'success') {
    setToast({ message, tone });
    setTimeout(() => setToast(null), 3000);
  }

  function handleExport() {
    const data = exportAllData();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dsa-journal-backup-${data.exportedAt.slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Backup downloaded.');
  }

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result);
        importAllData(data);
        showToast('Data imported successfully. Reloading…');
        setTimeout(() => window.location.reload(), 900);
      } catch (err) {
        console.error(err);
        showToast('That file could not be read as a valid backup.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function handleClear() {
    clearAllData();
    setConfirmClear(false);
    showToast('All local data cleared. Reloading…');
    setTimeout(() => window.location.reload(), 900);
  }

  return (
    <div className="max-w-xl">
      <Header title="Settings" subtitle="Manage your locally stored data" />

      {toast && (
        <div
          className={`mb-5 rounded-xl border px-4 py-3 text-sm font-medium ${
            toast.tone === 'error'
              ? 'border-red-100 bg-red-50 text-red-500'
              : 'border-teal-100 bg-teal-50 text-teal-600'
          }`}
        >
          {toast.message}
        </div>
      )}

      <div className="rounded-xl2 border border-line bg-surface p-6 shadow-soft">
        <h2 className="font-display text-base font-semibold text-ink">Data</h2>
        <p className="mt-1 text-sm text-muted">
          Everything you record lives only in this browser's local storage. Export a backup
          regularly so you don't lose your progress.
        </p>

        <div className="mt-5 flex flex-col gap-3">
          <button
            onClick={handleExport}
            className="flex items-center justify-between rounded-xl border border-line px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-indigo-50"
          >
            <span className="flex items-center gap-2.5">
              <Download size={17} className="text-indigo-600" /> Export Data
            </span>
            <span className="text-xs text-muted">.json</span>
          </button>

          <button
            onClick={handleImportClick}
            className="flex items-center justify-between rounded-xl border border-line px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-indigo-50"
          >
            <span className="flex items-center gap-2.5">
              <Upload size={17} className="text-indigo-600" /> Import Data
            </span>
            <span className="text-xs text-muted">from backup</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={handleFileChange}
          />

          <button
            onClick={() => setConfirmClear(true)}
            className="flex items-center justify-between rounded-xl border border-red-100 px-4 py-3 text-sm font-medium text-red-500 transition-colors hover:bg-red-50"
          >
            <span className="flex items-center gap-2.5">
              <Trash2 size={17} /> Clear All Data
            </span>
          </button>
        </div>
      </div>

      <ConfirmDialog
        open={confirmClear}
        title="Are you sure?"
        message="This will permanently delete all your local DSA learning data."
        confirmLabel="Clear Everything"
        danger
        onConfirm={handleClear}
        onCancel={() => setConfirmClear(false)}
      />
    </div>
  );
}

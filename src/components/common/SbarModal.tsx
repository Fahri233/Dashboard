import React, { useState, useEffect, useMemo } from 'react';
import { Copy, Printer, MessageSquareText } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';
import { Badge } from './Badge';
import { K3Finding } from '../../types/k3';
import { useLanguage } from '../../context/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { suggestIcdForFinding } from '../../data/k3-reference';

interface SbarModalProps {
  isOpen: boolean;
  onClose: () => void;
  finding: K3Finding | null;
}

export const SbarModal: React.FC<SbarModalProps> = ({ isOpen, onClose, finding }) => {
  const { lang } = useLanguage();
  const { showToast } = useToast();

  const [reporter, setReporter] = useState('Petugas UKRM');
  const [recipient, setRecipient] = useState('Koordinator UKRM / PJ K3');
  const [situation, setSituation] = useState('');
  const [background, setBackground] = useState('');
  const [assessment, setAssessment] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [confirmationNote, setConfirmationNote] = useState('');

  useEffect(() => {
    if (!finding || !isOpen) return;
    const icd = suggestIcdForFinding(finding);

    if (lang === 'id') {
      setReporter('Petugas UKRM');
      setRecipient('Koordinator UKRM / PJ K3');
      setSituation(
        `Ditemukan potensi bahaya "${finding.potensiBahaya}" di ${finding.lokasi} pada tanggal ${finding.tanggal} (Temuan #${finding.no}).`
      );
      setBackground(
        `Kejadian teridentifikasi saat aktivitas "${finding.aktivitas}". Kategori bahaya: ${finding.kategori}. Status saat ini: ${finding.status}.`
      );
      setAssessment(
        `Tingkat risiko dinilai ${finding.tingkatRisiko}. Referensi kodifikasi: ${icd.code} (${icd.titleId}).`
      );
      setRecommendation(
        `Tindakan pengendalian: ${finding.pengendalian}. Mohon konfirmasi dan tindak lanjut sesuai prioritas risiko.`
      );
      setConfirmationNote(
        finding.keterangan && finding.keterangan !== '-'
          ? finding.keterangan
          : 'Menunggu konfirmasi Koordinator K3'
      );
    } else {
      setReporter('UKRM Staff');
      setRecipient('UKRM Coordinator / OHS Lead');
      setSituation(
        `Hazard "${finding.potensiBahaya}" identified at ${finding.lokasi} on ${finding.tanggal} (Finding #${finding.no}).`
      );
      setBackground(
        `Observed during "${finding.aktivitas}". Hazard category: ${finding.kategori}. Current status: ${finding.status}.`
      );
      setAssessment(
        `Risk level assessed as ${finding.tingkatRisiko}. Coding reference: ${icd.code} (${icd.titleEn}).`
      );
      setRecommendation(
        `Control measure: ${finding.pengendalian}. Requesting supervisor confirmation and follow-up.`
      );
      setConfirmationNote(
        finding.keterangan && finding.keterangan !== '-'
          ? finding.keterangan
          : 'Awaiting OHS Coordinator confirmation'
      );
    }
  }, [finding, isOpen, lang]);

  const formattedText = useMemo(() => {
    if (!finding) return '';
    if (lang === 'id') {
      return [
        `=== LAPORAN KOMUNIKASI SBAR INSIDEN / BAHAYA K3 ===`,
        `Pelapor : ${reporter}`,
        `Kepada  : ${recipient}`,
        ``,
        `[S] SITUATION`,
        situation,
        ``,
        `[B] BACKGROUND`,
        background,
        ``,
        `[A] ASSESSMENT & KODIFIKASI`,
        assessment,
        ``,
        `[R] RECOMMENDATION`,
        recommendation,
        ``,
        `Konfirmasi: ${confirmationNote}`
      ].join('\n');
    }
    return [
      `=== SBAR OHS HAZARD / INCIDENT REPORT ===`,
      `From : ${reporter}`,
      `To   : ${recipient}`,
      ``,
      `[S] SITUATION`,
      situation,
      ``,
      `[B] BACKGROUND`,
      background,
      ``,
      `[A] ASSESSMENT & CODING`,
      assessment,
      ``,
      `[R] RECOMMENDATION`,
      recommendation,
      ``,
      `Confirmation: ${confirmationNote}`
    ].join('\n');
  }, [finding, lang, reporter, recipient, situation, background, assessment, recommendation, confirmationNote]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedText);
      showToast(
        lang === 'id' ? 'Format laporan SBAR berhasil disalin!' : 'SBAR report copied to clipboard!',
        'success'
      );
    } catch {
      showToast(
        lang === 'id' ? 'Gagal menyalin laporan SBAR.' : 'Failed to copy SBAR report.',
        'error'
      );
    }
  };

  if (!finding) return null;

  const inputClass =
    'w-full px-3 py-1.5 text-xs rounded-lg border border-theme-border bg-theme-surface text-theme-text focus:ring-2 focus:ring-[#E27396] focus:border-[#E27396] focus:outline-none';

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        lang === 'id'
          ? `Laporan SBAR — Temuan #${finding.no}`
          : `SBAR Report — Finding #${finding.no}`
      }
      maxWidth="2xl"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-theme-surface2 border border-theme-border">
          <div className="flex items-center gap-2 text-xs font-semibold text-theme-text">
            <MessageSquareText className="w-4 h-4 text-[#337357] dark:text-[#6D9F71]" />
            <span>{finding.potensiBahaya}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Badge type="kategori" value={finding.kategori} size="sm" />
            <Badge type="risiko" value={finding.tingkatRisiko} size="sm" />
            <Badge type="status" value={finding.status} size="sm" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-theme-textMuted mb-1">
              {lang === 'id' ? 'Pelapor' : 'Reporter'}
            </label>
            <input type="text" value={reporter} onChange={e => setReporter(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-theme-textMuted mb-1">
              {lang === 'id' ? 'Tujuan Konfirmasi' : 'Recipient'}
            </label>
            <input type="text" value={recipient} onChange={e => setRecipient(e.target.value)} className={inputClass} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-theme-textMuted mb-1">S — Situation</label>
            <textarea rows={2} value={situation} onChange={e => setSituation(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-theme-textMuted mb-1">B — Background</label>
            <textarea rows={2} value={background} onChange={e => setBackground(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-theme-textMuted mb-1">A — Assessment</label>
            <textarea rows={2} value={assessment} onChange={e => setAssessment(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-theme-textMuted mb-1">R — Recommendation</label>
            <textarea rows={2} value={recommendation} onChange={e => setRecommendation(e.target.value)} className={inputClass} />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-theme-textMuted mb-1">
            {lang === 'id' ? 'Catatan Konfirmasi' : 'Confirmation Note'}
          </label>
          <input
            type="text"
            value={confirmationNote}
            onChange={e => setConfirmationNote(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 pt-3 border-t border-theme-borderSubtle">
          <Button variant="secondary" size="sm" onClick={onClose}>
            {lang === 'id' ? 'Tutup' : 'Close'}
          </Button>
          <Button variant="accent" size="sm" icon={<Copy className="w-3.5 h-3.5" />} onClick={handleCopy}>
            {lang === 'id' ? 'Salin SBAR' : 'Copy SBAR'}
          </Button>
          <Button variant="primary" size="sm" icon={<Printer className="w-3.5 h-3.5" />} onClick={() => window.print()}>
            {lang === 'id' ? 'Cetak' : 'Print'}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

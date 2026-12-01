import { FileText } from 'lucide-react';

export default function ProposalLink({ fileId, className, service }: { fileId: string; className: string; service: string }) {
  return (
    <a
      className={className}
      href={`https://drive.google.com/file/d/${fileId}/view`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Ver propuesta (PDF) de ${service}, abre en una pestaña nueva`}
    >
      <FileText size={17} aria-hidden="true" />
      Ver propuesta (PDF)
    </a>
  );
}

import type { Metadata } from 'next';
import { CertificatesPage, certificatesMetadata } from '@/views/certificates';

export const metadata: Metadata = certificatesMetadata;

export default function Page() {
  return <CertificatesPage />;
}

'use client';

import Link from 'next/link';

export default function Page() {
  return (
    <div className="w-scareen h-screen bg-white p-8 flex flex-col justify-center gap-6 items-center">
      <Link href="/with-modal-false">With modal false</Link>
      <Link href="/scrollable-with-inputs">Scrollable with inputs</Link>
      <Link href="/non-dismissible">Non-dismissible</Link>
      <Link href="/controlled">Controlled</Link>
      <Link href="/default-open">Default open</Link>
      <Link href="/with-redirect">With redirect</Link>
      <Link href="/different-directions">Different directions</Link>
      <Link href="/with-handle">With handle</Link>
      <Link href="/open-another-drawer">Open another drawer</Link>
      <Link href="/parent-container">Parent container</Link>
    </div>
  );
}

'use client';

import { useRef } from 'react';
import QRCode from 'react-qr-code';
import { useReactToPrint } from 'react-to-print';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import type { Book } from '@/lib/types';
import { useLocale } from '@/hooks/use-locale';
import { Printer } from 'lucide-react';

interface BookQrCodeDialogProps {
  book: Book | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

const translations = {
  en: {
    title: 'Book QR Code',
    description: 'Print this QR code for easy scanning and identification.',
    print: 'Print',
    close: 'Close',
  },
  id: {
    title: 'QR Code Buku',
    description: 'Cetak QR code ini untuk pemindaian dan identifikasi yang mudah.',
    print: 'Cetak',
    close: 'Tutup',
  },
};

export function BookQrCodeDialog({ book, isOpen, onOpenChange }: BookQrCodeDialogProps) {
  const { locale } = useLocale();
  const t = translations[locale];
  const printRef = useRef(null);

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    documentTitle: `QR_Code_${book?.title.replace(/\s/g, '_')}`,
  });
  
  if (!book) return null;

  const qrCodeValue = JSON.stringify({
    id: book.id,
    title: book.title,
    author: book.author,
    isbn: book.isbn,
  });

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.title}</DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>

        <div ref={printRef} className="py-4 px-8 flex flex-col items-center justify-center text-center bg-white text-black">
          <h3 className="text-xl font-bold font-headline">{book.title}</h3>
          <p className="text-sm mb-4">{book.author}</p>
          <div className="bg-white p-4 rounded-md">
            <QRCode value={qrCodeValue} size={200} />
          </div>
          <p className="mt-4 text-xs">ISBN: {book.isbn}</p>
        </div>
        
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">{t.close}</Button>
          </DialogClose>
          <Button onClick={handlePrint}>
            <Printer className="mr-2 h-4 w-4" />
            {t.print}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

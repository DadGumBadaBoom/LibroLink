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
import { Logo } from '@/components/logo';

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
  }, null, 2);

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.title}</DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>

        <div className="flex items-center justify-center p-4 bg-muted rounded-md">
          <div ref={printRef} className="p-4 bg-white text-black aspect-[3/4] w-64 flex flex-col items-center justify-between rounded-md border border-dashed">
            <div className="text-center">
              <h3 className="text-base font-bold font-headline leading-tight">{book.title}</h3>
              <p className="text-xs">{book.author}</p>
            </div>
            <div className="p-2 bg-white rounded-md">
              <QRCode value={qrCodeValue} size={128} />
            </div>
            <div className="text-center">
              <Logo className="w-20 mx-auto" />
              <p className="text-[8px] mt-1">ISBN: {book.isbn}</p>
            </div>
          </div>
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

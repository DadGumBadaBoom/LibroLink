'use client';
import { useState } from 'react';
import { books } from '@/lib/mock-data';
import type { Book } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { MoreHorizontal, PlusCircle, QrCode } from 'lucide-react';
import { useLocale } from '@/hooks/use-locale';
import { BookFormDialog } from '@/components/book-form-dialog';
import { BookQrCodeDialog } from '@/components/book-qr-code-dialog';

const translations = {
  en: {
    pageTitle: 'Book Management',
    pageDescription: 'Add, edit, and manage all books in the library catalog.',
    addNewBook: 'Add New Book',
    bookCatalog: 'Book Catalog',
    totalBooks: (count: number) => `A total of ${count} books in the system.`,
    cover: 'Cover',
    title: 'Title',
    author: 'Author',
    category: 'Category',
    stock: 'Stock',
    actions: 'Actions',
    edit: 'Edit',
    delete: 'Delete',
    printQrCode: 'Print QR Code',
  },
  id: {
    pageTitle: 'Kelola Buku',
    pageDescription: 'Tambah, edit, dan kelola semua buku di katalog perpustakaan.',
    addNewBook: 'Tambah Buku Baru',
    bookCatalog: 'Katalog Buku',
    totalBooks: (count: number) => `Total ${count} buku dalam sistem.`,
    cover: 'Sampul',
    title: 'Judul',
    author: 'Penulis',
    category: 'Kategori',
    stock: 'Stok',
    actions: 'Aksi',
    edit: 'Edit',
    delete: 'Hapus',
    printQrCode: 'Cetak QR Code',
  },
};

export default function BookManagementPage() {
  const { locale } = useLocale();
  const t = translations[locale];
  
  const [bookList, setBookList] = useState<Book[]>(books);
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
  const [isQrDialogOpen, setIsQrDialogOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const handleAddNewBook = () => {
    setSelectedBook(null);
    setIsFormDialogOpen(true);
  };
  
  const handleEditBook = (book: Book) => {
    setSelectedBook(book);
    setIsFormDialogOpen(true);
  };
  
  const handlePrintQr = (book: Book) => {
    setSelectedBook(book);
    setIsQrDialogOpen(true);
  }

  const handleSaveBook = (bookData: Book) => {
    // This is mock logic, in a real app you would handle API calls
    if (selectedBook && bookData.id !== 0) {
      setBookList(prev => prev.map(b => b.id === bookData.id ? bookData : b));
    } else {
      const newBook = { ...bookData, id: Math.max(...bookList.map(b => b.id), 0) + 1 };
      setBookList(prev => [...prev, newBook]);
    }
  };


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">{t.pageTitle}</h1>
          <p className="text-muted-foreground">{t.pageDescription}</p>
        </div>
        <Button onClick={handleAddNewBook}>
          <PlusCircle className="mr-2 h-4 w-4" />
          {t.addNewBook}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.bookCatalog}</CardTitle>
          <CardDescription>
            {t.totalBooks(bookList.length)}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">{t.cover}</span>
                </TableHead>
                <TableHead>{t.title}</TableHead>
                <TableHead>{t.author}</TableHead>
                <TableHead>{t.category}</TableHead>
                <TableHead className="hidden md:table-cell">{t.stock}</TableHead>
                <TableHead>
                  <span className="sr-only">{t.actions}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookList.map(book => (
                <TableRow key={book.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt={book.title}
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={book.coverImageUrl}
                      width="64"
                      data-ai-hint="book cover"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{book.title}</TableCell>
                  <TableCell>{book.author}</TableCell>
                  <TableCell><Badge variant="outline">{book.category}</Badge></TableCell>
                  <TableCell className="hidden md:table-cell">{book.available} / {book.stock}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          aria-haspopup="true"
                          size="icon"
                          variant="ghost"
                        >
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>{t.actions}</DropdownMenuLabel>
                        <DropdownMenuItem onClick={() => handleEditBook(book)}>{t.edit}</DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handlePrintQr(book)}>
                          <QrCode className="mr-2 h-4 w-4" />
                          {t.printQrCode}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">{t.delete}</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <BookFormDialog
        isOpen={isFormDialogOpen}
        onOpenChange={setIsFormDialogOpen}
        book={selectedBook}
        onSave={handleSaveBook}
      />
      
      <BookQrCodeDialog
        isOpen={isQrDialogOpen}
        onOpenChange={setIsQrDialogOpen}
        book={selectedBook}
      />
    </div>
  );
}

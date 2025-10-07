'use client';

import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { Book } from '@/lib/types';
import { bookCategories } from '@/lib/mock-data';
import { useToast } from '@/hooks/use-toast';
import { useLocale } from '@/hooks/use-locale';
import { Upload, Trash2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface BookFormDialogProps {
  book: Book | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (book: Book) => void;
}

const formSchema = z.object({
  title: z.string().min(2, { message: 'Title must be at least 2 characters.' }),
  author: z.string().min(2, { message: 'Author must be at least 2 characters.' }),
  isbn: z.string().min(10, { message: 'ISBN must be at least 10 characters.' }),
  category: z.enum(['Adventure', 'Mystery', 'Sci-Fi', 'Fantasy', 'History', 'Comics', 'Science', 'Art']),
  stock: z.coerce.number().int().min(0),
  description: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  coverImageUrl: z.string().url({ message: 'Please enter a valid image URL or upload a file.' }),
});

const translations = {
  en: {
    editTitle: 'Edit Book',
    editDescription: "Update the book's details.",
    addTitle: 'Add New Book',
    addDescription: "Enter the details for the new book.",
    title: 'Title',
    titlePlaceholder: 'e.g., The Secret of the Sunda Kingdom',
    author: 'Author',
    authorPlaceholder: 'e.g., Andrea Hirata',
    isbn: 'ISBN',
    isbnPlaceholder: 'e.g., 978-602-03-7521-9',
    category: 'Category',
    selectCategory: 'Select a category',
    stock: 'Stock',
    stockPlaceholder: 'e.g., 5',
    description: 'Description',
    descriptionPlaceholder: 'A short summary of the book...',
    coverImage: 'Cover Image',
    upload: 'Upload Image',
    remove: 'Remove',
    cancel: 'Cancel',
    save: 'Save Book',
    toastUpdated: 'Book Updated',
    toastAdded: 'Book Added',
    toastDesc: (title: string, action: 'updated' | 'added') => `"${title}" has been successfully ${action}.`,
  },
  id: {
    editTitle: 'Edit Buku',
    editDescription: 'Perbarui detail buku.',
    addTitle: 'Tambah Buku Baru',
    addDescription: 'Masukkan detail untuk buku baru.',
    title: 'Judul',
    titlePlaceholder: 'cth., Laskar Pelangi',
    author: 'Penulis',
    authorPlaceholder: 'cth., Andrea Hirata',
    isbn: 'ISBN',
    isbnPlaceholder: 'cth., 978-602-03-7521-9',
    category: 'Kategori',
    selectCategory: 'Pilih kategori',
    stock: 'Stok',
    stockPlaceholder: 'cth., 5',
    description: 'Deskripsi',
    descriptionPlaceholder: 'Ringkasan singkat tentang buku...',
    coverImage: 'Gambar Sampul',
    upload: 'Unggah Gambar',
    remove: 'Hapus',
    cancel: 'Batal',
    save: 'Simpan Buku',
    toastUpdated: 'Buku Diperbarui',
    toastAdded: 'Buku Ditambahkan',
    toastDesc: (title: string, action: 'updated' | 'added') => `"${title}" telah berhasil ${action === 'updated' ? 'diperbarui' : 'ditambahkan'}.`,
  },
};

export function BookFormDialog({ book, isOpen, onOpenChange, onSave }: BookFormDialogProps) {
  const { toast } = useToast();
  const { locale } = useLocale();
  const t = translations[locale];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const defaultCover = 'https://picsum.photos/seed/placeholder/300/450';

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      author: '',
      isbn: '',
      category: 'Adventure',
      stock: 0,
      description: '',
      coverImageUrl: defaultCover,
    },
  });

  const coverImageUrl = form.watch('coverImageUrl');

  useEffect(() => {
    if (isOpen) {
      form.reset(
        book
          ? { ...book, stock: book.stock ?? 0 }
          : {
              title: '',
              author: '',
              isbn: '',
              category: 'Adventure',
              stock: 0,
              description: '',
              coverImageUrl: 'https://picsum.photos/seed/newbook/300/450',
            }
      );
    }
  }, [book, isOpen, form]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue('coverImageUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    form.setValue('coverImageUrl', defaultCover);
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const bookData: Book = {
      ...(book || { id: 0, available: values.stock }),
      ...values,
      available: book ? book.available : values.stock, 
    };
    onSave(bookData);
    onOpenChange(false);
    toast({
      title: book ? t.toastUpdated : t.toastAdded,
      description: t.toastDesc(values.title, book ? 'updated' : 'added'),
    });
  };

  const dialogTitle = book ? t.editTitle : t.addTitle;
  const dialogDescription = book ? t.editDescription : t.addDescription;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md grid-rows-[auto_minmax(0,1fr)_auto] max-h-[90svh] p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>{dialogTitle}</DialogTitle>
          <DialogDescription>{dialogDescription}</DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-full">
          <Form {...form}>
            <form id="book-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 px-6 py-4">
              <div className="space-y-2">
                <FormLabel>{t.coverImage}</FormLabel>
                <div className="flex items-center gap-4">
                  <Image
                    src={coverImageUrl}
                    alt="Cover preview"
                    width={80}
                    height={120}
                    className="rounded-md object-cover aspect-[3/4]"
                  />
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" onClick={() => fileInputRef.current?.click()}>
                      <Upload className="mr-2 h-4 w-4" />
                      {t.upload}
                    </Button>
                     <Button type="button" variant="ghost" size="icon" onClick={handleRemoveImage} aria-label={t.remove}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <Input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/*"
                  />
                </div>
              </div>

              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.title}</FormLabel>
                    <FormControl>
                      <Input placeholder={t.titlePlaceholder} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="author"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.author}</FormLabel>
                    <FormControl>
                      <Input placeholder={t.authorPlaceholder} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <FormField
                control={form.control}
                name="isbn"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.isbn}</FormLabel>
                    <FormControl>
                      <Input placeholder={t.isbnPlaceholder} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="category"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.category}</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder={t.selectCategory} />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {bookCategories.map(cat => (
                            <SelectItem key={cat.name} value={cat.name}>{cat.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stock"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>{t.stock}</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder={t.stockPlaceholder} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t.description}</FormLabel>
                    <FormControl>
                      <Textarea placeholder={t.descriptionPlaceholder} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </form>
          </Form>
        </ScrollArea>
        <DialogFooter className="p-6 pt-0">
          <DialogClose asChild>
            <Button type="button" variant="outline">{t.cancel}</Button>
          </DialogClose>
          <Button type="submit" form="book-form">{t.save}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

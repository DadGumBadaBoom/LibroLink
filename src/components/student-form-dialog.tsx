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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { User } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useLocale } from '@/hooks/use-locale';
import { Upload, Trash2 } from 'lucide-react';
import { ScrollArea } from './ui/scroll-area';

interface StudentFormDialogProps {
  student: User | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (student: User) => void;
}

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  nis: z.string().min(4, { message: 'NIS must be at least 4 characters.' }),
  eligibility: z.enum(['Eligible', 'Ineligible - Overdue Books']),
  avatarUrl: z.string().url({ message: 'Please enter a valid image URL or upload a file.' }),
});

const translations = {
  en: {
    editTitle: 'Edit Student',
    editDescription: 'Update the details for this student.',
    addTitle: 'Add New Student',
    addDescription: 'Enter the details for the new student.',
    fullName: 'Full Name',
    fullNamePlaceholder: 'e.g., Jane Doe',
    nis: 'NIS (Student ID)',
    nisPlaceholder: 'e.g., 98765',
    eligibility: 'Eligibility Status',
    selectEligibility: 'Select eligibility status',
    eligible: 'Eligible',
    ineligible: 'Ineligible - Overdue Books',
    avatar: 'Avatar',
    upload: 'Upload Image',
    remove: 'Remove',
    cancel: 'Cancel',
    save: 'Save Student',
    toastUpdated: 'Student Updated',
    toastAdded: 'Student Added',
    toastDesc: (name: string, action: 'updated' | 'added') => `"${name}" has been successfully ${action}.`,
  },
  id: {
    editTitle: 'Edit Siswa',
    editDescription: 'Perbarui detail untuk siswa ini.',
    addTitle: 'Tambah Siswa Baru',
    addDescription: 'Masukkan detail untuk siswa baru.',
    fullName: 'Nama Lengkap',
    fullNamePlaceholder: 'cth., Jane Doe',
    nis: 'NIS (Nomor Induk Siswa)',
    nisPlaceholder: 'cth., 98765',
    eligibility: 'Status Kelayakan',
    selectEligibility: 'Pilih status kelayakan',
    eligible: 'Layak',
    ineligible: 'Tidak Layak - Buku Terlambat',
    avatar: 'Avatar',
    upload: 'Unggah Gambar',
    remove: 'Hapus',
    cancel: 'Batal',
    save: 'Simpan Siswa',
    toastUpdated: 'Siswa Diperbarui',
    toastAdded: 'Siswa Ditambahkan',
    toastDesc: (name: string, action: 'updated' | 'added') => `"${name}" telah berhasil ${action === 'updated' ? 'diperbarui' : 'ditambahkan'}.`,
  },
};


export function StudentFormDialog({ student, isOpen, onOpenChange, onSave }: StudentFormDialogProps) {
  const { toast } = useToast();
  const { locale } = useLocale();
  const t = translations[locale];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      nis: '',
      eligibility: 'Eligible',
      avatarUrl: 'https://picsum.photos/seed/newuser/100/100',
    },
  });
  
  const avatarUrl = form.watch('avatarUrl');
  const defaultAvatar = 'https://picsum.photos/seed/placeholder-avatar/100/100';

  useEffect(() => {
    if (isOpen) {
      form.reset(student ? student : {
        name: '',
        nis: '',
        eligibility: 'Eligible',
        avatarUrl: defaultAvatar,
      });
    }
  }, [student, isOpen, form]);
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        form.setValue('avatarUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const handleRemoveImage = () => {
    form.setValue('avatarUrl', defaultAvatar);
  };


  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const studentData: User = {
      ...(student || { id: 0, role: 'student' }), // Mock data for new student
      ...values,
    };
    onSave(studentData);
    onOpenChange(false);
    toast({
      title: student ? t.toastUpdated : t.toastAdded,
      description: t.toastDesc(values.name, student ? 'updated' : 'added'),
    });
  };

  const dialogTitle = student ? t.editTitle : t.addTitle;
  const dialogDescription = student
    ? t.editDescription
    : t.addDescription;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md grid-rows-[auto_minmax(0,1fr)_auto] max-h-[90svh] p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>{dialogTitle}</DialogTitle>
          <DialogDescription>{dialogDescription}</DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-full">
        <Form {...form}>
          <form id="student-form" onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 px-6 py-4">
            <div className="space-y-2">
              <FormLabel>{t.avatar}</FormLabel>
              <div className="flex items-center gap-4">
                <Image
                  src={avatarUrl}
                  alt="Avatar preview"
                  width={80}
                  height={80}
                  className="rounded-full object-cover aspect-square"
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
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.fullName}</FormLabel>
                  <FormControl>
                    <Input placeholder={t.fullNamePlaceholder} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="nis"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.nis}</FormLabel>
                  <FormControl>
                    <Input placeholder={t.nisPlaceholder} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="eligibility"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t.eligibility}</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder={t.selectEligibility} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Eligible">{t.eligible}</SelectItem>
                      <SelectItem value="Ineligible - Overdue Books">{t.ineligible}</SelectItem>
                    </SelectContent>
                  </Select>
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
          <Button type="submit" form="student-form">{t.save}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

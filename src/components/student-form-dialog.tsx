'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      nis: '',
      eligibility: 'Eligible',
    },
  });

  useEffect(() => {
    if (student) {
      form.reset({
        name: student.name,
        nis: student.nis,
        eligibility: student.eligibility,
      });
    } else {
      form.reset({
        name: '',
        nis: '',
        eligibility: 'Eligible',
      });
    }
  }, [student, isOpen, form]);

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const studentData: User = {
      ...(student || { id: 0, role: 'student', avatarUrl: 'https://picsum.photos/seed/newuser/100/100' }), // Mock data for new student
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
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{dialogTitle}</DialogTitle>
          <DialogDescription>{dialogDescription}</DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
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
            <DialogFooter>
               <DialogClose asChild>
                <Button type="button" variant="outline">{t.cancel}</Button>
              </DialogClose>
              <Button type="submit">{t.save}</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

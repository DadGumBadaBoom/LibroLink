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

export function StudentFormDialog({ student, isOpen, onOpenChange, onSave }: StudentFormDialogProps) {
  const { toast } = useToast();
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
      title: `Student ${student ? 'Updated' : 'Added'}`,
      description: `"${values.name}" has been successfully ${student ? 'updated' : 'added'}.`,
    });
  };

  const dialogTitle = student ? 'Edit Student' : 'Add New Student';
  const dialogDescription = student
    ? 'Update the details for this student.'
    : 'Enter the details for the new student.';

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
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Jane Doe" {...field} />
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
                  <FormLabel>NIS (Student ID)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., 98765" {...field} />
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
                  <FormLabel>Eligibility Status</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select eligibility status" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Eligible">Eligible</SelectItem>
                      <SelectItem value="Ineligible - Overdue Books">Ineligible - Overdue Books</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
               <DialogClose asChild>
                <Button type="button" variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save Student</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}

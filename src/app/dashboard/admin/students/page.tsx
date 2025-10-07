'use client';
import { useState } from 'react';
import { users } from '@/lib/mock-data';
import type { User } from '@/lib/types';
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
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { StudentFormDialog } from '@/components/student-form-dialog';
import { useLocale } from '@/hooks/use-locale';

const translations = {
  en: {
    pageTitle: 'Student Management',
    pageDescription: 'Add, edit, and manage all student accounts.',
    addStudent: 'Add New Student',
    studentList: 'Student List',
    totalStudents: (count: number) => `A total of ${count} students in the system.`,
    avatar: 'Avatar',
    name: 'Name',
    nis: 'NIS',
    eligibility: 'Eligibility',
    actions: 'Actions',
    edit: 'Edit',
    delete: 'Delete',
    eligible: 'Eligible',
    ineligible: 'Ineligible - Overdue Books',
  },
  id: {
    pageTitle: 'Kelola Siswa',
    pageDescription: 'Tambah, edit, dan kelola semua akun siswa.',
    addStudent: 'Tambah Siswa Baru',
    studentList: 'Daftar Siswa',
    totalStudents: (count: number) => `Total ${count} siswa dalam sistem.`,
    avatar: 'Avatar',
    name: 'Nama',
    nis: 'NIS',
    eligibility: 'Kelayakan',
    actions: 'Aksi',
    edit: 'Edit',
    delete: 'Hapus',
    eligible: 'Layak',
    ineligible: 'Tidak Layak - Buku Terlambat',
  },
};

export default function StudentManagementPage() {
  const { locale } = useLocale();
  const t = translations[locale];

  const [studentList, setStudentList] = useState<User[]>(users.filter(u => u.role === 'student'));
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<User | null>(null);

  const handleAddStudent = () => {
    setSelectedStudent(null);
    setIsDialogOpen(true);
  };

  const handleEditStudent = (student: User) => {
    setSelectedStudent(student);
    setIsDialogOpen(true);
  };
  
  const handleSaveStudent = (studentData: User) => {
    if (selectedStudent) {
      // Edit existing student
      setStudentList(studentList.map(s => s.id === studentData.id ? studentData : s));
    } else {
      // Add new student
      const newUser = { ...studentData, id: Math.max(...studentList.map(s => s.id)) + 1 };
      setStudentList([...studentList, newUser]);
    }
    // Note: This only updates the state. In a real app, you'd update mock-data.ts or call an API.
  };
  
  const getEligibilityText = (eligibility: 'Eligible' | 'Ineligible - Overdue Books') => {
    if (eligibility === 'Eligible') {
      return t.eligible;
    }
    return t.ineligible;
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">{t.pageTitle}</h1>
          <p className="text-muted-foreground">{t.pageDescription}</p>
        </div>
        <Button onClick={handleAddStudent}>
          <PlusCircle className="mr-2 h-4 w-4" />
          {t.addStudent}
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.studentList}</CardTitle>
          <CardDescription>
            {t.totalStudents(studentList.length)}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden w-[100px] sm:table-cell">
                  <span className="sr-only">{t.avatar}</span>
                </TableHead>
                <TableHead>{t.name}</TableHead>
                <TableHead>{t.nis}</TableHead>
                <TableHead>{t.eligibility}</TableHead>
                <TableHead>
                  <span className="sr-only">{t.actions}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {studentList.map(student => (
                <TableRow key={student.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt={student.name}
                      className="aspect-square rounded-full object-cover"
                      height="48"
                      src={student.avatarUrl}
                      width="48"
                      data-ai-hint="user avatar"
                    />
                  </TableCell>
                  <TableCell className="font-medium">{student.name}</TableCell>
                  <TableCell>{student.nis}</TableCell>
                  <TableCell>
                     <Badge variant={student.eligibility === 'Eligible' ? 'secondary' : 'destructive'}>
                        {getEligibilityText(student.eligibility)}
                      </Badge>
                  </TableCell>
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
                        <DropdownMenuItem onClick={() => handleEditStudent(student)}>{t.edit}</DropdownMenuItem>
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
      <StudentFormDialog 
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        student={selectedStudent}
        onSave={handleSaveStudent}
      />
    </div>
  );
}

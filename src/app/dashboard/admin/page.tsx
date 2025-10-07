'use client';
import { useState } from 'react';
import { users, books, loans } from '@/lib/mock-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { LoanConfirmationDialog } from '@/components/loan-confirmation-dialog';
import type { Loan, Book, User } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { useLocale } from '@/hooks/use-locale';

type DetailedLoan = Loan & { book?: Book, user?: User };

const translations = {
  en: {
    title: 'Loan Requests',
    description: 'Review and process pending book loan requests from students.',
    pendingRequests: 'Pending Requests',
    requestsWaiting: (count: number) => `There are ${count} requests waiting for confirmation.`,
    bookTitle: 'Book Title',
    student: 'Student',
    requestDate: 'Request Date',
    userStatus: 'User Status',
    actions: 'Actions',
    review: 'Review',
    noPendingRequests: 'No pending requests.',
    loanApproved: 'Loan Approved',
    loanApprovedDesc: (title: string) => `The request for "${title}" has been approved.`,
  },
  id: {
    title: 'Permintaan Pinjaman',
    description: 'Tinjau dan proses permintaan pinjaman buku yang tertunda dari siswa.',
    pendingRequests: 'Permintaan Tertunda',
    requestsWaiting: (count: number) => `Ada ${count} permintaan menunggu konfirmasi.`,
    bookTitle: 'Judul Buku',
    student: 'Siswa',
    requestDate: 'Tanggal Permintaan',
    userStatus: 'Status Pengguna',
    actions: 'Aksi',
    review: 'Tinjau',
    noPendingRequests: 'Tidak ada permintaan tertunda.',
    loanApproved: 'Pinjaman Disetujui',
    loanApprovedDesc: (title: string) => `Permintaan untuk "${title}" telah disetujui.`,
  }
};


export default function AdminDashboardPage() {
  const { locale } = useLocale();
  const t = translations[locale];

  const [pendingLoans, setPendingLoans] = useState<DetailedLoan[]>(
    loans
      .filter(l => l.status === 'Requested')
      .map(loan => ({
        ...loan,
        book: books.find(b => b.id === loan.bookId),
        user: users.find(u => u.id === loan.userId),
      }))
  );
  
  const [selectedLoan, setSelectedLoan] = useState<DetailedLoan | null>(null);
  const { toast } = useToast();

  const handleReviewClick = (loan: DetailedLoan) => {
    setSelectedLoan(loan);
  };

  const handleConfirm = () => {
    if (!selectedLoan) return;
    setPendingLoans(prev => prev.filter(l => l.id !== selectedLoan.id));
    toast({
      title: t.loanApproved,
      description: t.loanApprovedDesc(selectedLoan.book?.title || ''),
    });
    setSelectedLoan(null);
  };
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">{t.title}</h1>
        <p className="text-muted-foreground">{t.description}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.pendingRequests}</CardTitle>
          <CardDescription>
            {t.requestsWaiting(pendingLoans.length)}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t.bookTitle}</TableHead>
                <TableHead>{t.student}</TableHead>
                <TableHead>{t.requestDate}</TableHead>
                <TableHead>{t.userStatus}</TableHead>
                <TableHead className="text-right">{t.actions}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingLoans.length > 0 ? (
                pendingLoans.map(loan => (
                  <TableRow key={loan.id}>
                    <TableCell className="font-medium">{loan.book?.title}</TableCell>
                    <TableCell>{loan.user?.name}</TableCell>
                    <TableCell>{loan.requestDate}</TableCell>
                    <TableCell>
                      <Badge variant={loan.user?.eligibility === 'Eligible' ? 'secondary' : 'destructive'}>
                        {loan.user?.eligibility}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" onClick={() => handleReviewClick(loan)}>{t.review}</Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    {t.noPendingRequests}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      {selectedLoan && (
        <LoanConfirmationDialog
          isOpen={!!selectedLoan}
          onOpenChange={(isOpen) => !isOpen && setSelectedLoan(null)}
          loan={selectedLoan}
          onConfirm={handleConfirm}
        />
      )}
    </div>
  );
}

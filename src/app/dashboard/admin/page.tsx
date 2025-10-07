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

type DetailedLoan = Loan & { book?: Book, user?: User };

export default function AdminDashboardPage() {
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
      title: 'Loan Approved',
      description: `The request for "${selectedLoan.book?.title}" has been approved.`,
    });
    setSelectedLoan(null);
  };
  
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Loan Requests</h1>
        <p className="text-muted-foreground">Review and process pending book loan requests from students.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pending Requests</CardTitle>
          <CardDescription>
            There are {pendingLoans.length} requests waiting for confirmation.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Book Title</TableHead>
                <TableHead>Student</TableHead>
                <TableHead>Request Date</TableHead>
                <TableHead>User Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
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
                      <Button size="sm" onClick={() => handleReviewClick(loan)}>Review</Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No pending requests.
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

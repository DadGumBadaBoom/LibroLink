'use client';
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
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useLocale } from '@/hooks/use-locale';

const translations = {
  en: {
    title: 'Your Reading History',
    description: 'A complete record of all books you\'ve requested and borrowed.',
    allLoans: 'All Loans',
    loanCount: (count: number) => `You have ${count} loans in your history.`,
    cover: 'Cover',
    tableTitle: 'Title',
    date: 'Date',
    status: 'Status',
    requestedOn: 'Requested on',
    borrowed: 'Borrowed',
    due: 'Due',
    statuses: {
      Returned: 'Returned',
      Borrowed: 'Borrowed',
      Overdue: 'Overdue',
      Requested: 'Requested',
    }
  },
  id: {
    title: 'Riwayat Baca Anda',
    description: 'Catatan lengkap semua buku yang pernah Anda minta dan pinjam.',
    allLoans: 'Semua Pinjaman',
    loanCount: (count: number) => `Anda memiliki ${count} pinjaman dalam riwayat.`,
    cover: 'Sampul',
    tableTitle: 'Judul',
    date: 'Tanggal',
    status: 'Status',
    requestedOn: 'Diminta pada',
    borrowed: 'Dipinjam',
    due: 'Jatuh Tempo',
    statuses: {
      Returned: 'Dikembalikan',
      Borrowed: 'Dipinjam',
      Overdue: 'Terlambat',
      Requested: 'Diminta',
    }
  }
};

export default function HistoryPage() {
  const { locale } = useLocale();
  const t = translations[locale];

  const currentUser = users.find(u => u.id === 1); // Mock current user
  if (!currentUser) return null;

  const userLoans = loans
    .filter(l => l.userId === currentUser.id)
    .map(loan => {
      const book = books.find(b => b.id === loan.bookId);
      return { ...loan, book };
    })
    .sort((a, b) => new Date(b.borrowDate || b.requestDate!).getTime() - new Date(a.borrowDate || a.requestDate!).getTime());

  const getStatusVariant = (status: string): "default" | "secondary" | "destructive" | "outline" | null | undefined => {
    switch (status) {
      case 'Returned':
        return 'secondary';
      case 'Borrowed':
        return 'default';
      case 'Overdue':
        return 'destructive';
      case 'Requested':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">{t.title}</h1>
        <p className="text-muted-foreground">{t.description}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t.allLoans}</CardTitle>
          <CardDescription>
            {t.loanCount(userLoans.length)}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="hidden sm:table-cell">{t.cover}</TableHead>
                <TableHead>{t.tableTitle}</TableHead>
                <TableHead>{t.date}</TableHead>
                <TableHead className="text-right">{t.status}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userLoans.map(loan => (
                <TableRow key={loan.id}>
                  <TableCell className="hidden sm:table-cell">
                    <Image
                      alt={loan.book?.title ?? 'Book cover'}
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={loan.book?.coverImageUrl ?? 'https://picsum.photos/seed/error/64/64'}
                      width="64"
                      data-ai-hint="book cover"
                    />
                  </TableCell>
                  <TableCell className="font-medium">
                    <div className="flex flex-col">
                      <span>{loan.book?.title}</span>
                      <span className="text-xs text-muted-foreground">{loan.book?.author}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col text-sm">
                      {loan.status === 'Requested' ? (
                        <span>{t.requestedOn} {loan.requestDate}</span>
                      ) : (
                        <>
                          <span>{t.borrowed}: {loan.borrowDate}</span>
                          <span className="text-muted-foreground">{t.due}: {loan.dueDate}</span>
                        </>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Badge variant={getStatusVariant(loan.status)} 
                      className={cn(loan.status === 'Borrowed' ? 'bg-blue-100 text-blue-800' : loan.status === 'Returned' ? 'bg-green-100 text-green-800' : '')}>
                      {t.statuses[loan.status as keyof typeof t.statuses] || loan.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

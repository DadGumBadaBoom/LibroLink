import type { Metadata } from 'next';
import { users, books, loans } from '@/lib/mock-data';
import { BookCard } from '@/components/book-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
  title: 'Dashboard | LibroLink',
};

export default function StudentDashboardPage() {
  const currentUser = users.find(u => u.id === 1); // Mock current user
  if (!currentUser) return null;

  const borrowedLoans = loans.filter(l => l.userId === currentUser.id && l.status === 'Borrowed');
  const borrowedBooks = borrowedLoans.map(loan => books.find(b => b.id === loan.bookId)).filter(Boolean);
  
  // Simple recommendation: books from the same category as borrowed, not currently borrowed
  const borrowedCategories = new Set(borrowedBooks.map(b => b!.category));
  const recommendedBooks = books.filter(b => borrowedCategories.has(b.category) && !borrowedBooks.some(bb => bb!.id === b.id)).slice(0, 8);
  const discoveryBooks = books.filter(b => !borrowedBooks.some(bb => bb!.id === b.id)).slice(0, 8);

  const finalRecommendations = recommendedBooks.length > 0 ? recommendedBooks : discoveryBooks;

  const getDaysLeft = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    return Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  };


  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold font-headline">Welcome back, {currentUser.name.split(' ')[0]}!</h1>
        <p className="text-muted-foreground">Here's a look at your library activity.</p>
      </div>

      <Separator />

      <section>
        <h2 className="text-2xl font-semibold font-headline mb-4">Currently Borrowed</h2>
        {borrowedBooks.length > 0 ? (
          <Carousel opts={{ align: 'start', loop: false }} className="w-full">
            <CarouselContent>
              {borrowedBooks.map((book, index) => book && (
                <CarouselItem key={book.id} className="basis-1/2 md:basis-1/3 lg:basis-1/5">
                  <div className="relative">
                    <BookCard book={book} aspectRatio="portrait" />
                    <Badge variant="destructive" className="absolute top-2 right-2 shadow-lg">
                      {getDaysLeft(borrowedLoans[index].dueDate)} days left
                    </Badge>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        ) : (
          <Card className="flex items-center justify-center py-12 border-dashed">
            <CardContent className="text-center">
              <h3 className="text-lg font-semibold">No Books Borrowed</h3>
              <p className="text-muted-foreground">
                Your currently borrowed list is empty. Go find a new book!
              </p>
            </CardContent>
          </Card>
        )}
      </section>
      
      <section>
        <h2 className="text-2xl font-semibold font-headline mb-4">Discover New Books</h2>
         <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {finalRecommendations.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}

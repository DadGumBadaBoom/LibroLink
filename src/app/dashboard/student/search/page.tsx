import type { Metadata } from 'next';
import { Search as SearchIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { books, bookCategories } from '@/lib/mock-data';
import { BookCard } from '@/components/book-card';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
  title: 'Search Books | LibroLink',
};

export default function BookSearchPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Find Your Next Adventure</h1>
        <p className="text-muted-foreground">Search by title, author, or browse our categories.</p>
      </div>

      <div className="relative">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search for books by title or author..." className="pl-10 text-base" />
      </div>

      <section>
        <h2 className="text-2xl font-semibold font-headline mb-4">Browse by Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {bookCategories.map(category => (
            <Card key={category.name} className="group hover:bg-secondary transition-colors cursor-pointer">
              <CardHeader className="flex flex-row items-center gap-4">
                <category.icon className="h-8 w-8 text-[#1d4ed8] group-hover:scale-110 transition-transform" />
                <div>
                  <CardTitle className="text-lg">{category.name}</CardTitle>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <Separator />

      <section>
        <h2 className="text-2xl font-semibold font-headline mb-4">Recommendations</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {books.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}

import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Book } from '@/lib/types';
import { cn } from '@/lib/utils';
import { FileText } from 'lucide-react';

interface BookCardProps {
  book: Book;
  className?: string;
  aspectRatio?: 'portrait' | 'square';
  width?: number;
  height?: number;
}

export function BookCard({ book, className, aspectRatio = 'portrait', width = 250, height = 330 }: BookCardProps) {
  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardHeader className="p-0">
        <div className="overflow-hidden relative">
          <Image
            src={book.coverImageUrl}
            alt={`Cover of ${book.title}`}
            width={width}
            height={height}
            className={cn(
              'h-auto w-auto object-cover transition-all hover:scale-105',
              aspectRatio === 'portrait' ? 'aspect-[3/4]' : 'aspect-square'
            )}
            data-ai-hint="book cover"
          />
        </div>
      </CardHeader>
      <div className="bg-[linear-gradient(20deg,hsl(var(--muted))_45%,transparent_45%)]">
        <CardContent className="p-4 space-y-1 bg-card">
          <CardTitle className="text-lg leading-tight font-headline line-clamp-2">{book.title}</CardTitle>
          <p className="text-sm text-muted-foreground">{book.author}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex gap-2 items-center bg-card">
           <Badge variant={book.available > 0 ? 'secondary' : 'destructive'} className={book.available > 0 ? "bg-green-100 text-green-800" : ""}>
            {book.available > 0 ? `${book.available} Available` : 'Unavailable'}
          </Badge>
          {book.pages && (
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">
              <FileText className="mr-1 h-3 w-3" />
              {book.pages} pages
            </Badge>
          )}
        </CardFooter>
      </div>
    </Card>
  );
}

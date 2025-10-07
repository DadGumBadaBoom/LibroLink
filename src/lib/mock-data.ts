import type { User, Book, Loan, BookCategory } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Compass, Rocket, Sparkles, ScrollText, MessageSquareQuote, FlaskConical, Palette } from 'lucide-react';

const KeyFromWords = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 100 100"
    {...props}
  >
    <style>
      {`
        .book-text {
          font-family: Arial, sans-serif;
          font-size: 3px;
          fill: currentColor;
        }
      `}
    </style>
    <text className="book-text" transform="rotate(-15.82 25.04 22.86)">book</text>
    <text className="book-text" transform="rotate(-31.64 22.75 25.13)">book</text>
    <text className="book-text" transform="rotate(-47.46 20.35 27.53)">book</text>
    <text className="book-text" transform="rotate(-63.28 17.81 30.15)">book</text>
    <text className="book-text" transform="rotate(-79.1 15.11 33.02)">book</text>
    <text className="book-text" transform="rotate(-94.92 12.24 36.19)">book</text>
    <text className="book-text" transform="rotate(-110.74 9.17 39.71)">book</text>
    <text className="book-text" transform="rotate(-126.56 5.86 43.63)">book</text>
    <text className="book-text" transform="rotate(-142.38 2.29 47.98)">book</text>
    <text className="book-text" transform="rotate(-158.2 -1.55 52.81)">book</text>
    <text className="book-text" transform="rotate(180 32.5 25)">book</text>
    <text className="book-text" x="32" y="30">book</text>
    <text className="book-text" x="32" y="35">book</text>
    <text className="book-text" x="32" y="40">book</text>
    <text className="book-text" x="32" y="45">book</text>
    <text className="book-text" x="32" y="50">book</text>
    <text className="book-text" x="32" y="55">book</text>
    <text className="book-text" x="32" y="60">book</text>
    <text className="book-text" x="32" y="65">book</text>
    <text className="book-text" x="32" y="70">book</text>
    <text className="book-text" x="32" y="75">book</text>
    <text className="book-text" x="50" y="75">book</text>
    <text className="book-text" x="60" y="75">book</text>
    <text className="book-text" x="32" y="82">book</text>
    <text className="book-text" x="50" y="82">book</text>
    <text className="book-text" x="60" y="82">book</text>
  </svg>
);


function findImage(hint: string) {
  return PlaceHolderImages.find(img => img.imageHint.includes(hint))?.imageUrl ?? 'https://picsum.photos/seed/error/300/450';
}

export const users: User[] = [
  { id: 1, name: 'Budi Hartono', nis: '12345', role: 'student', eligibility: 'Eligible', avatarUrl: 'https://picsum.photos/seed/user1/100/100' },
  { id: 2, name: 'Siti Aminah', nis: '67890', role: 'student', eligibility: 'Ineligible - Overdue Books', avatarUrl: 'https://picsum.photos/seed/user2/100/100' },
  { id: 3, name: 'Admin Perpustakaan', nis: 'admin01', role: 'admin', eligibility: 'Eligible', avatarUrl: 'https://picsum.photos/seed/admin1/100/100' },
];

export const books: Book[] = [
  {
    id: 1,
    title: 'The Secret of the Sunda Kingdom',
    author: 'Andrea Hirata',
    isbn: '978-602-03-7521-9',
    category: 'Adventure',
    stock: 3,
    available: 1,
    coverImageUrl: findImage('fantasy book'),
    description: 'An adventurous journey to uncover the lost treasures of a forgotten kingdom, blending history with thrilling fiction.',
    pages: 420
  },
  {
    id: 2,
    title: 'Galaxy Explorers: The Andromeda Mission',
    author: 'Dewi Lestari',
    isbn: '978-979-3062-79-7',
    category: 'Sci-Fi',
    stock: 5,
    available: 5,
    coverImageUrl: findImage('science fiction'),
    description: 'A team of young astronauts embarks on a perilous mission to the Andromeda galaxy, facing cosmic wonders and dangers.',
    pages: 350
  },
  {
    id: 3,
    title: 'The Case of the Missing Keris',
    author: 'Tere Liye',
    isbn: '978-602-06-2248-8',
    category: 'Mystery',
    stock: 4,
    available: 2,
    coverImageUrl: findImage('mystery novel'),
    description: 'A young detective duo in Yogyakarta tries to solve the mystery of a stolen royal heirloom before it\'s too late.',
    pages: 280
  },
  {
    id: 4,
    title: 'Gatotkaca: The Birth of a Hero',
    author: 'R. A. Kosasih',
    isbn: '978-979-22-3456-7',
    category: 'Comics',
    stock: 10,
    available: 10,
    coverImageUrl: findImage('comic action'),
    description: 'A beautifully illustrated comic that retells the legendary tale of Gatotkaca, from his miraculous birth to his epic battles.',
    pages: 120
  },
  {
    id: 5,
    title: 'Majapahit: The Golden Empire',
    author: 'Pramoedya Ananta Toer',
    isbn: '978-0-14-025593-3',
    category: 'History',
    stock: 2,
    available: 1,
    coverImageUrl: findImage('history education'),
    description: 'A detailed historical account of the Majapahit empire, its rise to power, its golden age, and its eventual decline.',
    pages: 820
  },
  {
    id: 6,
    title: 'The Physics of Everyday Life',
    author: 'Yohanes Surya',
    isbn: '978-602-8533-33-0',
    category: 'Science',
    stock: 6,
    available: 6,
    coverImageUrl: findImage('science experiment'),
    description: 'Explores complex physics principles through simple, fun, and relatable examples from our daily lives.',
    pages: 250
  },
   {
    id: 7,
    title: 'Archipelago Adventures',
    author: 'Trinity',
    isbn: '978-602-8533-34-7',
    category: 'Adventure',
    stock: 4,
    available: 4,
    coverImageUrl: findImage('adventure travel'),
    description: 'A travel diary of exciting adventures across the Indonesian archipelago, from diving in Raja Ampat to hiking in Rinjani.',
    pages: 310
  },
  {
    id: 8,
    title: 'Indonesian Art & Heritage',
    author: 'Jim Supangkat',
    isbn: '978-979-8926-30-2',
    category: 'Art',
    stock: 3,
    available: 2,
    coverImageUrl: findImage('nature art'),
    description: 'A comprehensive guide to the rich and diverse art forms and cultural heritage found throughout Indonesia.',
    pages: 180
  },
];

export const loans: Loan[] = [
  { id: 1, bookId: 1, userId: 1, borrowDate: '2024-04-10', dueDate: '2024-04-24', returnDate: '2024-04-22', status: 'Returned' },
  { id: 2, bookId: 3, userId: 1, borrowDate: '2024-05-01', dueDate: '2024-05-15', returnDate: null, status: 'Borrowed' },
  { id: 3, bookId: 5, userId: 2, borrowDate: '2024-03-15', dueDate: '2024-03-29', returnDate: null, status: 'Overdue' },
  { id: 4, bookId: 2, userId: 1, requestDate: '2024-05-10', borrowDate: '', dueDate: '', returnDate: null, status: 'Requested' },
  { id: 5, bookId: 4, userId: 2, requestDate: '2024-05-11', borrowDate: '', dueDate: '', returnDate: null, status: 'Requested' },
  { id: 6, bookId: 2, userId: 2, borrowDate: '2024-04-01', dueDate: '2024-04-15', returnDate: '2024-04-14', status: 'Returned' },
];

export const bookCategories: { name: BookCategory; icon: React.ComponentType<{ className?: string }> }[] = [
    { name: 'Adventure', icon: Compass },
    { name: 'Mystery', icon: KeyFromWords },
    { name: 'Sci-Fi', icon: Rocket },
    { name: 'Fantasy', icon: Sparkles },
    { name: 'History', icon: ScrollText },
    { name: 'Comics', icon: MessageSquareQuote },
    { name: 'Science', icon: FlaskConical },
    { name: 'Art', icon: Palette },
];

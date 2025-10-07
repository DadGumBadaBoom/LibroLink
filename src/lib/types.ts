export type User = {
  id: number;
  name: string;
  nis: string;
  role: 'student' | 'admin';
  eligibility: 'Eligible' | 'Ineligible - Overdue Books';
  avatarUrl: string;
};

export type BookCategory = 'Adventure' | 'Mystery' | 'Sci-Fi' | 'Fantasy' | 'History' | 'Comics' | 'Science' | 'Art';

export type Book = {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: BookCategory;
  stock: number;
  available: number;
  coverImageUrl: string;
  description: string;
  pages?: number;
};

export type Loan = {
  id: number;
  bookId: number;
  userId: number;
  requestDate?: string;
  borrowDate: string;
  dueDate: string;
  returnDate: string | null;
  status: 'Borrowed' | 'Returned' | 'Requested' | 'Overdue' | 'Denied';
};

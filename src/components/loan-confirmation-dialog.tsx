'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Sparkles, UserCheck, XCircle } from 'lucide-react';
import { confirmLoanRequest, ConfirmLoanRequestOutput } from '@/ai/flows/confirm-loan-request';
import type { Loan, Book, User } from '@/lib/types';

interface LoanConfirmationDialogProps {
  loan: (Loan & { book?: Book, user?: User });
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onConfirm: () => void;
}

export function LoanConfirmationDialog({ loan, isOpen, onOpenChange, onConfirm }: LoanConfirmationDialogProps) {
  const [aiResponse, setAiResponse] = useState<ConfirmLoanRequestOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleGetSuggestion = async () => {
    if (!loan.book || !loan.user) return;
    setIsLoading(true);
    setAiResponse(null);
    try {
      const response = await confirmLoanRequest({
        bookTitle: loan.book.title,
        userEligibility: loan.user.eligibility,
        bookAvailability: loan.book.available > 0 ? `Available (${loan.book.available} copies)` : 'Not Available',
      });
      setAiResponse(response);
    } catch (error) {
      console.error('AI suggestion failed:', error);
      // Here you could use a toast to show an error
    } finally {
      setIsLoading(false);
    }
  };

  const isApproved = aiResponse?.confirmationStatus === 'approved';

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Confirm Loan Request</DialogTitle>
          <DialogDescription>
            Review the details and use the AI assistant to help make a decision.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Book Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p><strong>Title:</strong> {loan.book?.title}</p>
              <p><strong>Author:</strong> {loan.book?.author}</p>
              <div className="flex items-center gap-2">
                <strong>Availability:</strong>
                <Badge variant={loan.book && loan.book.available > 0 ? 'secondary' : 'destructive'}>
                  {loan.book && loan.book.available > 0 ? `${loan.book.available} in stock` : 'Out of Stock'}
                </Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">User Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p><strong>Name:</strong> {loan.user?.name}</p>
              <p><strong>NIS:</strong> {loan.user?.nis}</p>
              <div className="flex items-center gap-2">
                <strong>Status:</strong>
                <Badge variant={loan.user?.eligibility === 'Eligible' ? 'secondary' : 'destructive'}>
                  {loan.user?.eligibility}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
        
        <Separator />
        
        <div className="space-y-4">
          <Button onClick={handleGetSuggestion} disabled={isLoading} className="w-full">
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
            Get AI Suggestion
          </Button>
          
          {aiResponse && (
            <Alert variant={isApproved ? 'default' : 'destructive'} className={isApproved ? 'bg-green-50 border-green-200' : ''}>
              {isApproved ? <UserCheck className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
              <AlertTitle className="font-bold">
                AI Suggestion: {isApproved ? 'Approve' : 'Deny'}
              </AlertTitle>
              <AlertDescription>
                {aiResponse.reason}
              </AlertDescription>
            </Alert>
          )}
        </div>

        <DialogFooter className="mt-6">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button variant="destructive">Deny Request</Button>
          <Button onClick={onConfirm}>Approve Request</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

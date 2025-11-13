export type RootStackParamList = {
  Dashboard: undefined;
  CreateInvoice: undefined;
  InvoicePreview: { invoice: Invoice };
  SendInvoice: { invoice: Invoice };
  InvoiceDetails: { invoice: Invoice };
  Settings: undefined;
};

export interface Invoice {
  id: string;
  clientName: string;
  amount: number;
  description: string;
  date: string;
  dueDate: string;
  status: 'paid' | 'pending' | 'overdue';
  sentDate?: string;
  sentVia?: string;
  items?: InvoiceItem[];
}

export interface InvoiceItem {
  description: string;
  amount: number;
}

export interface Activity {
  title: string;
  date: string;
  time: string;
}

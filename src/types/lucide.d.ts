import 'lucide-react';

declare module 'lucide-react' {
  export interface LucideProps {
    className?: string;
    fill?: string;
    stroke?: string;
    strokeWidth?: string | number;
    [key: string]: any;
  }
}

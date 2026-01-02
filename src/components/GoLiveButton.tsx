import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface GoLiveButtonProps {
  onClick: () => void;
}

export function GoLiveButton({ onClick }: GoLiveButtonProps) {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={onClick}
        className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white border-none rounded-full px-8 py-6 shadow-lg hover:shadow-purple-500/25 transition-all hover:scale-105 hover:brightness-110 font-semibold text-lg"
      >
        Go Live <ArrowRight className="w-5 h-5 ml-2" />
      </Button>
    </div>
  );
}

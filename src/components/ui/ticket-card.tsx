import React from 'react';
import { Pencil, Trash } from 'lucide-react';

export interface TicketCardProps {
  name: string;
  price: number | string;
  totalAvailable: number | string;
  className?: string;
  onEdit?: () => void;
  onDelete?: () => void;
}

export const TicketCard: React.FC<TicketCardProps> = ({
  name,
  price,
  totalAvailable,
  className = '',
  onEdit,
  onDelete,
}) => {
  return (
    <div className={`relative backdrop-blur-xl rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="font-semibold text-base sm:text-lg">{name}</div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors"
            aria-label="Edit ticket"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors"
            aria-label="Delete ticket"
          >
            <Trash className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="h-px w-full bg-white/10 my-3" />
      <div className="space-y-1">
        <div className="text-white/90 text-base">${typeof price === 'string' ? price : price.toString()}</div>
        <div className="text-sm text-white/60">{totalAvailable} available</div>
      </div>
    </div>
  );
};

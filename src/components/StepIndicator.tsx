import { useAppStore } from '@/store/useAppStore';

export function StepIndicator() {
  const step = useAppStore((s) => s.step);
  const setStep = useAppStore((s) => s.setStep);
  const event = useAppStore((s) => s.event);

  // Step 1 validity: require name, future date, location, description
  const nowMs = Date.now();
  const eventDateMs = event.dateTime ? new Date(event.dateTime).getTime() : NaN;
  const isEventDateValid = !isNaN(eventDateMs) && eventDateMs > nowMs;
  const isStep1Valid = Boolean(
    event.name?.trim() &&
    event.location?.trim() &&
    event.description?.trim() &&
    isEventDateValid
  );

  const steps = [
    { id: 1 as 1 | 2 | 3, label: 'Create Event' },
    { id: 2 as 1 | 2 | 3, label: 'Create Tickets' },
    { id: 3 as 1 | 2 | 3, label: 'Customize' },
  ];

  return (
    <div className="mb-6">
      <div className="flex items-center justify-center gap-6">
        {steps.map(({ id, label }) => (
          <button
            type="button"
            key={id}
            onClick={() => {
              if (!(step === 1 && id > 1 && !isStep1Valid)) setStep(id);
            }}
            disabled={step === 1 && id > 1 && !isStep1Valid}
            aria-disabled={step === 1 && id > 1 && !isStep1Valid}
            className={`flex items-center gap-2 group ${
              step === 1 && id > 1 && !isStep1Valid ? 'opacity-40 pointer-events-none' : ''
            }`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-colors ${
                step >= id ? 'bg-white/30 text-white' : 'bg-white/10 text-white/60'
              } border border-white/20`}
            >
              {id}
            </div>
            <span
              className={`text-sm transition-colors ${
                step >= id ? 'text-white' : 'text-white/50 group-hover:text-white/70'
              }`}
            >
              {label}
            </span>
            {id !== 3 && <div className="w-10 h-[1px] bg-white/20 mx-2" />}
          </button>
        ))}
      </div>
    </div>
  );
}

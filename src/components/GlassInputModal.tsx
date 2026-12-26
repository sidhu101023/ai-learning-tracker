import { X } from 'lucide-react';
import type { FC, FormEvent } from 'react';
import { useEffect, useRef, useState } from 'react';

interface GlassInputModalProps {
  isOpen: boolean;
  title: string;
  placeholder: string;
  submitLabel?: string;
  validate?: (trimmedValue: string) => string | null;
  onSubmit: (trimmedValue: string) => void;
  onClose: () => void;
}

type ModalContentProps = Omit<GlassInputModalProps, 'isOpen'>;

const GlassInputModalContent: FC<ModalContentProps> = ({
  title,
  placeholder,
  submitLabel = 'Add',
  validate,
  onSubmit,
  onClose,
}) => {
  const [value, setValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      setError('Please enter a name before adding.');
      inputRef.current?.focus();
      return;
    }
    if (validate) {
      const customError = validate(trimmed);
      if (customError) {
        setError(customError);
        inputRef.current?.focus();
        return;
      }
    }
    onSubmit(trimmed);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="glass-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/68 p-4 backdrop-blur-2xl"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="liquid-glass liquid-glass-refraction modal-gradient-border animate-modal-in relative flex min-h-[296px] w-[336px] flex-col justify-between rounded-[24px] p-7 sm:w-[360px]"
      >
        <div className="relative z-10 flex items-center justify-between">
          <h2
            id="glass-modal-title"
            className="text-[19px] font-semibold tracking-[-0.01em] text-white"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close popup"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/70 transition hover:border-white/30 hover:bg-white/[0.12] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative z-10 mt-6 flex flex-1 flex-col justify-between gap-5"
        >
          <div>
            <input
              ref={inputRef}
              type="text"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                if (error) setError(null);
              }}
              placeholder={placeholder}
              maxLength={90}
              className="w-full rounded-[14px] border border-white/18 bg-white/[0.05] px-4 py-3.5 text-[14.5px] text-white placeholder-white/40 shadow-[inset_0_2px_8px_rgba(0,0,0,0.4)] outline-none transition focus:border-cyan-400/70 focus:bg-white/[0.08] focus:shadow-[0_0_20px_rgba(34,211,238,0.18)]"
            />
            <p className="mt-2 min-h-[18px] text-[12.5px] text-rose-300/95">
              {error ?? ''}
            </p>
          </div>

          <button
            type="submit"
            className="w-full cursor-pointer rounded-[14px] border border-cyan-300/40 bg-gradient-to-r from-cyan-500/80 via-blue-500/80 to-purple-500/80 py-3 text-[14.5px] font-semibold text-white shadow-[0_10px_28px_rgba(34,211,238,0.25)] transition hover:brightness-110 active:scale-[0.98]"
          >
            {submitLabel}
          </button>
        </form>
      </div>
    </div>
  );
};

export const GlassInputModal: FC<GlassInputModalProps> = ({ isOpen, ...props }) => {
  if (!isOpen) return null;
  return <GlassInputModalContent {...props} />;
};

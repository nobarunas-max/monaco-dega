import { useEffect, useState, type FormEvent } from 'react';
import { X, Shield, LogOut, Calendar } from 'lucide-react';
import { formatEur, type ConfirmedReservation } from '../utils/booking';

interface ClientPortalModalProps {
  isOpen: boolean;
  reservations: ConfirmedReservation[];
  onClose: () => void;
  onOpenBooking: () => void;
}

const MEMBER_STORAGE_KEY = 'monaco_exotics_vip_member_v1';

interface VipMember {
  name: string;
  email: string;
  tier: string;
}

export function ClientPortalModal({
  isOpen,
  reservations,
  onClose,
  onOpenBooking,
}: ClientPortalModalProps) {
  const [member, setMember] = useState<VipMember | null>(() => {
    try {
      const raw = window.localStorage.getItem(MEMBER_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as VipMember) : null;
    } catch {
      return null;
    }
  });

  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSignIn = (e: FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim() || !emailInput.includes('@')) {
      setError('Enter your name and a valid private email address.');
      return;
    }
    const nextMember: VipMember = {
      name: nameInput.trim(),
      email: emailInput.trim(),
      tier: 'Monte-Carlo Private Club',
    };
    setMember(nextMember);
    setError('');
    try {
      window.localStorage.setItem(MEMBER_STORAGE_KEY, JSON.stringify(nextMember));
    } catch {
      // ignore storage errors
    }
  };

  const handleSignOut = () => {
    setMember(null);
    try {
      window.localStorage.removeItem(MEMBER_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="client-portal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#14100C]/95 backdrop-blur-md border border-[#D4AF37]/40 p-6 sm:p-7 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#D4AF37]/20">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-lg bg-[#D4AF37]/15 border border-[#E5C158]/45 flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#E5C158]" />
            </span>
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#E5C158] font-semibold">
                DeGa Auto · Monaco
              </p>
              <h2
                id="client-portal-title"
                className="font-display text-2xl font-semibold text-[#F7F2E7]"
              >
                VIP Client Portal
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Client Portal"
            className="p-2 rounded-lg bg-black/40 border border-[#D4AF37]/25 text-[#E8DFCE] hover:text-[#E5C158] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {member ? (
          <div className="mt-5 space-y-5">
            <div className="rounded-xl bg-black/45 border border-[#E5C158]/35 p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#E5C158] font-semibold">
                  {member.tier}
                </p>
                <p className="text-base font-semibold text-[#F7F2E7] mt-0.5">
                  {member.name}
                </p>
                <p className="text-xs text-[#C7B9A5]">{member.email}</p>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#231B13] border border-[#D4AF37]/25 text-xs text-[#DED2BE] hover:text-white cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-[#E5C158] font-medium mb-2">
                <span>Active Allocation History</span>
                <span className="font-mono-tabular">{reservations.length} saved</span>
              </div>
              {reservations.length === 0 ? (
                <p className="text-xs text-[#C7B9A5] rounded-lg bg-black/40 border border-[#D4AF37]/20 p-4">
                  No active bookings linked yet. Start a bespoke allocation below.
                </p>
              ) : (
                <ul className="space-y-2 max-h-48 overflow-y-auto">
                  {reservations.map((r) => (
                    <li
                      key={r.id}
                      className="rounded-lg bg-black/40 border border-[#D4AF37]/20 p-3 flex items-center justify-between gap-3 text-xs"
                    >
                      <div>
                        <div className="font-semibold text-[#F7F2E7]">
                          {r.vehicleName}
                        </div>
                        <div className="text-[#B8AA96] inline-flex items-center gap-1 mt-0.5 font-mono-tabular">
                          <Calendar className="w-3 h-3 text-[#E5C158]" />
                          {r.pickupDate} → {r.returnDate}
                        </div>
                      </div>
                      <span className="font-mono-tabular font-semibold text-[#E5C158]">
                        {formatEur(r.quote.totalEur)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenBooking();
              }}
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#B08427] text-xs font-bold uppercase tracking-wider text-[#120D08] cursor-pointer hover:brightness-105"
            >
              Request New Bespoke Allocation
            </button>
          </div>
        ) : (
          <form onSubmit={handleSignIn} className="mt-5 space-y-4">
            <p className="text-xs text-[#C7B9A5] leading-relaxed">
              Access your saved Monaco allocations, priority Grand Prix rates,
              and preferred Riviera delivery addresses.
            </p>
            <div>
              <label
                htmlFor="vip-name"
                className="block text-xs font-medium text-[#E5C158] mb-1.5"
              >
                Member Name
              </label>
              <input
                id="vip-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Charles Beaumont"
                className="w-full px-3.5 py-2.5 rounded-lg bg-black/50 border border-[#D4AF37]/30 text-sm text-[#F7F2E7] placeholder:text-[#786A57] focus:outline-none focus:border-[#E5C158]"
              />
            </div>
            <div>
              <label
                htmlFor="vip-email"
                className="block text-xs font-medium text-[#E5C158] mb-1.5"
              >
                Private Email
              </label>
              <input
                id="vip-email"
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="client@monaco-private.mc"
                className="w-full px-3.5 py-2.5 rounded-lg bg-black/50 border border-[#D4AF37]/30 text-sm text-[#F7F2E7] placeholder:text-[#786A57] focus:outline-none focus:border-[#E5C158]"
              />
            </div>
            {error && <p className="text-xs text-rose-400">{error}</p>}
            <button
              type="submit"
              className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#B08427] hover:brightness-105 text-xs font-bold uppercase tracking-wider text-[#120D08] transition-all cursor-pointer"
            >
              Enter Private Portal
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Bell,
  Check,
  CheckCircle2,
  CreditCard,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  LogOut,
  Pencil,
  Printer,
  QrCode,
  Receipt,
  RotateCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trophy,
  X,
} from 'lucide-react';
import {
  chapter,
  demoMember,
  membershipBenefits,
  notifications as initialNotifications,
  participatedEvents,
} from '../data/isteData';
import {
  ArrowUpRight,
  ConfettiBurst,
  GearSeal,
  TCETISTEMonogram,
} from '../components/graphics/BrandVectors';
import MagneticButton from '../components/motion/MagneticButton';
import TiltCard from '../components/motion/TiltCard';

/* Deterministic 7×7 scannable-style QR SVG */
function MemberQrSvg({ seed = 'TCET-ISTE-26-0042', sizeClass = 'h-18 w-18' }) {
  const size = 7;
  const cells = [];
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const topLeft = r < 3 && c < 3;
      const topRight = r < 3 && c >= size - 3;
      const botLeft = r >= size - 3 && c < 3;
      let filled = false;
      if (topLeft || topRight || botLeft) {
        const lr = r >= size - 3 ? r - (size - 3) : r;
        const lc = c >= size - 3 ? c - (size - 3) : c;
        filled = lr === 0 || lr === 2 || lc === 0 || lc === 2 || (lr === 1 && lc === 1);
      } else {
        const idx = r * size + c;
        filled = (seed.charCodeAt(idx % seed.length) + idx * 13) % 2 === 0;
      }
      if (filled) cells.push({ r, c });
    }
  }

  return (
    <svg
      viewBox="0 0 80 80"
      className={`${sizeClass} shrink-0 rounded-xl border-[1.5px] border-iste-ink bg-white p-1.5`}
      role="img"
      aria-label={`QR code for ${seed}`}
    >
      {cells.map(({ r, c }) => (
        <rect key={`${r}-${c}`} x={c * 10 + 5} y={r * 10 + 5} width="8.5" height="8.5" rx="1.5" fill="#0B1248" />
      ))}
    </svg>
  );
}

/* ═════════════ 1 · FLIPPABLE 3D HOLOGRAPHIC DIGITAL ID CARD ═════════════ */
function DigitalIdCard({ member }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div>
      <TiltCard holographic maxTilt={10} scale={1.015} cursor="explore" cursorLabel="TILT 3D">
        <AnimatePresence mode="wait" initial={false}>
          {!flipped ? (
            <motion.div
              key="front"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.26 }}
              className="relative overflow-hidden rounded-[1.85rem] border-[1.5px] border-iste-ink bg-iste-ink p-6 text-iste-paper shadow-hard-lg sm:p-7"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <TCETISTEMonogram size={42} />
                  <div>
                    <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-iste-yellow">
                      OFFICIAL MEMBER PASS
                    </p>
                    <p className="font-display text-base font-extrabold text-white">
                      {chapter.short} · {chapter.term}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-iste-ink bg-iste-mint px-3 py-1 font-mono text-[10px] font-extrabold text-iste-ink">
                  VERIFIED ACTIVE
                </span>
              </div>

              <div className="mt-7 flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-[0.18em] text-white/60">
                    MEMBER NAME
                  </p>
                  <h3 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-white">
                    {member.name}
                  </h3>
                  <p className="mt-1 font-mono text-xs font-bold text-iste-yellow">
                    {member.branch} · {member.year}
                  </p>
                </div>
                <svg aria-hidden="true" viewBox="0 0 42 32" className="h-8 w-10 shrink-0 opacity-90">
                  <rect x="1" y="1" width="40" height="30" rx="6" fill="#F5A623" stroke="#0B1248" strokeWidth="2" />
                  <path d="M14 1 V31 M28 1 V31 M1 16 H41" stroke="#0B1248" strokeWidth="1.5" />
                </svg>
              </div>

              <div className="mt-7 flex items-end justify-between gap-4 border-t border-white/15 pt-5">
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-widest text-white/60">
                    UNIQUE PORTAL ID
                  </p>
                  <p className="mt-0.5 font-mono text-base font-extrabold tracking-wider text-iste-orange sm:text-lg">
                    {member.memberId}
                  </p>
                  <p className="mt-1 font-mono text-[10px] font-bold text-white/70">
                    VALID TILL {member.validTill} · {member.college}
                  </p>
                </div>
                <MemberQrSvg seed={member.memberId} />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="back"
              initial={{ rotateY: 90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: -90, opacity: 0 }}
              transition={{ duration: 0.26 }}
              className="relative flex min-h-[285px] flex-col justify-between overflow-hidden rounded-[1.85rem] border-[1.5px] border-iste-ink bg-iste-indigo p-6 text-white shadow-hard-lg sm:p-7"
            >
              <div>
                <div className="-mx-6 -mt-6 mb-5 h-9 border-b-[1.5px] border-iste-ink bg-iste-ink sm:-mx-7 sm:-mt-7" />
                <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-iste-yellow">
                  CHAPTER CREDENTIAL TERMS · 4-YEAR VALIDITY
                </p>
                <ul className="mt-3 space-y-1.5 text-xs font-medium text-white/90">
                  <li>• Valid across all TCET-ISTE conferences, flagship fests, and workshops.</li>
                  <li>• Present pass QR at event desks for automated certificate sync.</li>
                  <li>• Non-transferable student chapter credential ({chapter.term}).</li>
                </ul>
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/20 pt-4 font-mono text-[11px] font-bold">
                <span>{chapter.email}</span>
                <span className="text-iste-yellow">{chapter.instagram}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </TiltCard>

      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-iste-ink bg-iste-paper px-3.5 py-1 font-mono text-[11px] font-bold text-iste-ink shadow-hard-sm hover:bg-iste-yellow"
        >
          <RotateCw size={12} /> {flipped ? 'Show Front Pass' : 'Flip Card Back'}
        </button>
      </div>
    </div>
  );
}

/* ═════════════ 2 · PROFESSIONAL ₹354 MEMBERSHIP PAYMENT TERMINAL ═════════════ */
function MembershipPaymentTerminal({ onComplete }) {
  const [student, setStudent] = useState({
    name: '',
    email: '',
    phone: '',
    branch: 'CSE (AI & ML)',
    year: 'First Year',
  });
  const [method, setMethod] = useState('upi-qr');
  const [upiId, setUpiId] = useState('');
  const [cardNum, setCardNum] = useState('');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);
  const [burstKey, setBurstKey] = useState(0);

  const handlePay = (e) => {
    e.preventDefault();
    if (!student.name.trim() || !student.email.trim() || !student.phone.trim()) {
      setError('Enter your Full Name, Email, and Mobile Number before proceeding.');
      return;
    }
    if (method === 'upi-id' && !upiId.includes('@')) {
      setError('Enter a valid UPI ID (e.g. yourname@okaxis or yourname@fam).');
      return;
    }
    setError('');
    setProcessing(true);

    window.setTimeout(() => {
      const serial = Math.floor(1000 + Math.random() * 8999);
      const mintedId = `TCET-ISTE-26-${serial}`;
      const txnId = `TXN${Date.now().toString().slice(-8)}`;
      setReceipt({
        memberId: mintedId,
        txnId,
        paidAt: new Date().toLocaleString('en-IN', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }),
        methodLabel:
          method === 'upi-qr' ? 'UPI QR Scan' : method === 'upi-id' ? `UPI (${upiId})` : 'Debit / Credit Card',
        member: {
          ...demoMember,
          name: student.name.trim(),
          branch: student.branch,
          year: student.year,
          memberId: mintedId,
        },
      });
      setProcessing(false);
      setBurstKey((k) => k + 1);
    }, 1100);
  };

  if (receipt) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-paper p-7 shadow-hard-lg sm:p-10"
      >
        <ConfettiBurst key={burstKey} count={44} />

        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border-[1.5px] border-iste-ink bg-iste-mint shadow-hard">
            <Check size={38} strokeWidth={3} />
          </div>
          <p className="mt-5 font-mono text-xs font-bold tracking-[0.22em] text-iste-indigo">
            PAYMENT VERIFIED · MEMBERSHIP ACTIVE
          </p>
          <h2 className="display-md mt-2 text-iste-ink">
            Welcome to TCET-ISTE,{' '}
            <span className="serif-italic text-iste-orange">{receipt.member.name}!</span>
          </h2>

          {/* Clean Itemized Receipt */}
          <div className="mt-6 rounded-[1.5rem] border-[1.5px] border-iste-ink bg-iste-canvas p-6 text-left shadow-hard-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-dashed border-iste-ink/30 pb-4">
              <div className="flex items-center gap-2">
                <Receipt size={16} className="text-iste-orange" />
                <span className="font-mono text-xs font-extrabold text-iste-ink">
                  OFFICIAL MEMBERSHIP RECEIPT
                </span>
              </div>
              <span className="rounded-full border border-iste-ink bg-iste-mint px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-iste-ink">
                PAID ₹{chapter.feeINR}
              </span>
            </div>

            <div className="mt-4 grid gap-3 font-mono text-xs sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-bold text-iste-body">UNIQUE PORTAL ID</p>
                <p className="mt-0.5 text-sm font-extrabold text-iste-orange">
                  {receipt.memberId}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-iste-body">TRANSACTION REF</p>
                <p className="mt-0.5 font-bold text-iste-ink">{receipt.txnId}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-iste-body">PAYMENT METHOD</p>
                <p className="mt-0.5 font-bold text-iste-ink">{receipt.methodLabel}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-iste-body">TIMESTAMP</p>
                <p className="mt-0.5 font-bold text-iste-ink">{receipt.paidAt}</p>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <MagneticButton
              onClick={() => onComplete(receipt.member)}
              variant="orange"
              size="lg"
            >
              Launch Your Member Vault <ArrowUpRight size={19} />
            </MagneticButton>
            <MagneticButton onClick={() => window.print()} variant="white" size="md">
              <Printer size={16} /> Print Receipt
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-paper shadow-hard-lg">
      {/* Terminal Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-iste-ink bg-iste-ink px-6 py-4 text-white">
        <div className="flex items-center gap-3">
          <TCETISTEMonogram size={34} />
          <div>
            <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-iste-yellow">
              TCET-ISTE MEMBERSHIP CHECKOUT
            </p>
            <p className="font-display text-sm font-bold text-white">
              4-Year Institutional Student Plan
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-1 font-mono text-[10px] font-bold text-iste-mint">
          <Lock size={12} /> 256-BIT ENCRYPTED DEMO TERMINAL
        </span>
      </div>

      <div className="grid lg:grid-cols-12">
        {/* Left: Transparent Fee Breakdown & Benefits (ONLY place ₹354 lives) */}
        <div className="flex flex-col justify-between bg-iste-lavender p-6 sm:p-8 lg:col-span-5 lg:border-r-[1.5px] lg:border-iste-ink">
          <div>
            <span className="rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-3 py-1 font-mono text-[10px] font-extrabold text-iste-ink">
              ONE-TIME 4-YEAR ENROLLMENT
            </span>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="display-lg text-iste-ink">₹{chapter.feeINR}</span>
              <span className="font-mono text-xs font-bold text-iste-body">incl. GST</span>
            </div>

            {/* Itemized Breakdown */}
            <div className="mt-5 space-y-2 rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper p-4 font-mono text-xs shadow-hard-sm">
              <div className="flex justify-between text-iste-body">
                <span>ISTE 4-Year Membership Fee</span>
                <span className="font-bold text-iste-ink">₹{chapter.feeBaseINR}.00</span>
              </div>
              <div className="flex justify-between text-iste-body">
                <span>GST (18%)</span>
                <span className="font-bold text-iste-ink">₹{chapter.feeGstINR}.00</span>
              </div>
              <div className="flex justify-between border-t border-dashed border-iste-ink/30 pt-2 text-sm font-extrabold text-iste-ink">
                <span>Total Payable</span>
                <span className="text-iste-orange">₹{chapter.feeINR}.00</span>
              </div>
            </div>

            <ul className="mt-6 space-y-2.5">
              {membershipBenefits.map((b) => (
                <li key={b.id} className="flex items-start gap-2.5 text-xs font-semibold text-iste-ink">
                  <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-iste-ink bg-iste-mint text-iste-ink">
                    <Check size={10} strokeWidth={3} />
                  </span>
                  <span>
                    <strong>{b.title}:</strong> <span className="text-iste-body">{b.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 font-mono text-[10px] font-bold text-iste-body">
            Instant Unique Portal ID (`TCET-ISTE-26-XXXX`) issued immediately upon verification.
          </p>
        </div>

        {/* Right: Student Details + Payment Method Selector */}
        <form onSubmit={handlePay} className="flex flex-col gap-5 p-6 sm:p-8 lg:col-span-7">
          {error && (
            <div className="rounded-xl border-[1.5px] border-iste-ink bg-iste-rose px-4 py-2.5 text-xs font-bold text-iste-ink">
              {error}
            </div>
          )}

          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-iste-indigo">
              STEP 01 · STUDENT CREDENTIALS
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={student.name}
                onChange={(e) => setStudent({ ...student, name: e.target.value })}
                placeholder="Full Name *"
                className="rounded-xl border-[1.5px] border-iste-ink bg-iste-canvas px-3.5 py-2.5 text-sm font-semibold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
              />
              <input
                type="email"
                value={student.email}
                onChange={(e) => setStudent({ ...student, email: e.target.value })}
                placeholder="TCET / Personal Email *"
                className="rounded-xl border-[1.5px] border-iste-ink bg-iste-canvas px-3.5 py-2.5 text-sm font-semibold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
              />
              <input
                type="tel"
                value={student.phone}
                onChange={(e) => setStudent({ ...student, phone: e.target.value })}
                placeholder="Mobile Number *"
                className="rounded-xl border-[1.5px] border-iste-ink bg-iste-canvas px-3.5 py-2.5 font-mono text-sm font-semibold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
              />
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={student.year}
                  onChange={(e) => setStudent({ ...student, year: e.target.value })}
                  aria-label="Year of study"
                  className="rounded-xl border-[1.5px] border-iste-ink bg-iste-canvas px-2.5 py-2.5 text-xs font-bold text-iste-ink"
                >
                  <option>First Year</option>
                  <option>Second Year</option>
                  <option>Third Year</option>
                  <option>Final Year</option>
                </select>
                <input
                  type="text"
                  value={student.branch}
                  onChange={(e) => setStudent({ ...student, branch: e.target.value })}
                  placeholder="Branch"
                  className="rounded-xl border-[1.5px] border-iste-ink bg-iste-canvas px-2.5 py-2.5 text-xs font-bold text-iste-ink"
                />
              </div>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] font-bold tracking-[0.2em] text-iste-indigo">
              STEP 02 · PAYMENT METHOD
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                { id: 'upi-qr', label: 'UPI QR', icon: QrCode },
                { id: 'upi-id', label: 'UPI ID', icon: Smartphone },
                { id: 'card', label: 'Card', icon: CreditCard },
              ].map(({ id, label, icon: Icon }) => {
                const active = method === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setMethod(id)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border-[1.5px] border-iste-ink px-3 py-2.5 font-mono text-xs font-bold transition-colors ${
                      active
                        ? 'bg-iste-ink text-iste-paper shadow-hard-sm'
                        : 'bg-iste-canvas text-iste-ink hover:bg-iste-butter'
                    }`}
                  >
                    <Icon size={14} /> {label}
                  </button>
                );
              })}
            </div>

            {/* Method-specific panel */}
            <div className="mt-3 rounded-2xl border-[1.5px] border-iste-ink bg-iste-canvas p-4">
              {method === 'upi-qr' && (
                <div className="flex flex-wrap items-center gap-4">
                  <MemberQrSvg seed="upi://pay?pa=tcetiste@bank&am=354" sizeClass="h-24 w-24" />
                  <div className="min-w-[180px] flex-1">
                    <p className="font-display text-base font-extrabold text-iste-ink">
                      Scan with GPay, PhonePe, Paytm or FamX
                    </p>
                    <p className="mt-1 text-xs font-medium text-iste-body">
                      Amount pre-locked to <strong>₹{chapter.feeINR}.00</strong> for TCET-ISTE
                      Official Account. Tap below once scanned to mint your portal ID.
                    </p>
                  </div>
                </div>
              )}

              {method === 'upi-id' && (
                <label className="block">
                  <span className="font-mono text-[10px] font-bold text-iste-body">
                    ENTER YOUR UPI VPA
                  </span>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@okaxis / yourname@fam"
                    className="mt-1.5 w-full rounded-xl border-[1.5px] border-iste-ink bg-iste-paper px-3.5 py-2.5 font-mono text-sm font-bold text-iste-ink"
                  />
                </label>
              )}

              {method === 'card' && (
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    value={cardNum}
                    onChange={(e) => setCardNum(e.target.value)}
                    placeholder="Card Number (Demo Preview)"
                    className="rounded-xl border-[1.5px] border-iste-ink bg-iste-paper px-3.5 py-2.5 font-mono text-xs font-bold text-iste-ink sm:col-span-2"
                  />
                  <input
                    type="text"
                    placeholder="MM / YY"
                    className="rounded-xl border-[1.5px] border-iste-ink bg-iste-paper px-3.5 py-2.5 font-mono text-xs font-bold text-iste-ink"
                  />
                  <input
                    type="password"
                    placeholder="CVV"
                    className="rounded-xl border-[1.5px] border-iste-ink bg-iste-paper px-3.5 py-2.5 font-mono text-xs font-bold text-iste-ink"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="mt-auto pt-2">
            <MagneticButton
              type="submit"
              variant="orange"
              size="lg"
              disabled={processing}
              className="w-full"
            >
              {processing
                ? 'Verifying Transaction...'
                : `Complete Enrollment · Pay ₹${chapter.feeINR}`}
            </MagneticButton>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ═════════════ 3 · PRINTABLE VERIFIED CERTIFICATE MODAL ═════════════ */
function CertificateModal({ item, member, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    window.__lenis?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <div className="fixed inset-0 z-[8500] grid place-items-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-iste-ink/60 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Certificate Preview"
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            className="relative z-10 w-full max-w-2xl rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-canvas p-5 shadow-hard-lg sm:p-8"
          >
            <div className="relative overflow-hidden rounded-[1.5rem] border-4 border-double border-iste-ink bg-iste-paper p-6 text-center sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <TCETISTEMonogram size={44} />
                <span className="rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-3 py-1 font-mono text-[10px] font-bold text-iste-ink">
                  VERIFIED CREDENTIAL
                </span>
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={onClose}
                  className="grid h-9 w-9 place-items-center rounded-full border-[1.5px] border-iste-ink bg-iste-canvas"
                >
                  <X size={16} />
                </button>
              </div>

              <p className="mt-5 font-mono text-xs font-bold tracking-[0.22em] text-iste-orange">
                CERTIFICATE OF ACHIEVEMENT
              </p>
              <h3 className="display-md mt-2 text-iste-ink">{member.name}</h3>
              <p className="mt-1 font-mono text-xs font-bold text-iste-body">
                ID: {member.memberId} · {member.branch} · {member.college}
              </p>

              <p className="mx-auto mt-5 max-w-md text-sm font-medium leading-relaxed text-iste-body">
                Recognized as <strong>{item.result}</strong> in <strong>{item.title}</strong>,
                conducted by the {chapter.name} ({chapter.term}).
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border-[1.5px] border-iste-ink bg-iste-mint px-4 py-1.5 font-mono text-xs font-bold text-iste-ink">
                <Award size={15} /> +{item.points} AICTE Activity Points Logged
              </div>

              <div className="mt-7 grid grid-cols-3 items-end gap-2 border-t border-iste-ink/15 pt-5 text-center">
                <div>
                  <p className="font-serif text-lg italic text-iste-ink">Dr. Rohit Kumar Singh</p>
                  <p className="font-mono text-[9px] font-bold text-iste-body">BRANCH COUNSELLOR</p>
                </div>
                <div className="flex justify-center">
                  <GearSeal size={56} spin={false} />
                </div>
                <div>
                  <p className="font-serif text-lg italic text-iste-ink">Aryan Pawar</p>
                  <p className="font-mono text-[9px] font-bold text-iste-body">CHAIRPERSON</p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-3">
              <MagneticButton onClick={() => window.print()} variant="yellow" size="sm">
                <Printer size={15} /> Print / Save PDF
              </MagneticButton>
              <MagneticButton onClick={onClose} variant="navy" size="sm">
                Done
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ═════════════ MAIN PORTAL PAGE ═════════════ */
export default function PortalPage() {
  const [mode, setMode] = useState('login'); // 'login' | 'enroll'
  const [loggedIn, setLoggedIn] = useState(false);
  const [memberId, setMemberId] = useState('');
  const [passcode, setPasscode] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [burstKey, setBurstKey] = useState(0);

  const [activeMember, setActiveMember] = useState(demoMember);
  const [editingName, setEditingName] = useState(false);
  const [draftName, setDraftName] = useState(demoMember.name);

  const [feed, setFeed] = useState(initialNotifications);
  const [certModal, setCertModal] = useState(null);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!memberId.trim() || !passcode.trim()) {
      setError('Enter your Unique Member ID and Passcode, or tap Instant Demo Login.');
      return;
    }
    setActiveMember({
      ...demoMember,
      memberId: memberId.trim().toUpperCase(),
    });
    setError('');
    setLoggedIn(true);
    setBurstKey((k) => k + 1);
  };

  const handleDemoLogin = () => {
    setMemberId(demoMember.memberId);
    setPasscode(demoMember.passcode);
    setActiveMember(demoMember);
    setDraftName(demoMember.name);
    setError('');
    setLoggedIn(true);
    setBurstKey((k) => k + 1);
  };

  const handleEnrolled = (newMember) => {
    setActiveMember(newMember);
    setDraftName(newMember.name);
    setLoggedIn(true);
    setBurstKey((k) => k + 1);
  };

  const saveDisplayName = (e) => {
    e.preventDefault();
    if (draftName.trim()) {
      setActiveMember((prev) => ({ ...prev, name: draftName.trim() }));
    }
    setEditingName(false);
  };

  const toggleRead = (id) => {
    setFeed((prev) => prev.map((n) => (n.id === id ? { ...n, unread: !n.unread } : n)));
  };

  const markAllRead = () => {
    setFeed((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const unreadCount = feed.filter((n) => n.unread).length;
  const aictePct = Math.min(
    100,
    Math.round((activeMember.aictePoints / activeMember.aicteTarget) * 100),
  );

  return (
    <main className="min-h-screen bg-iste-sky px-5 pb-24 pt-32 blueprint-grid md:px-8 md:pt-40">
      <CertificateModal
        item={certModal}
        member={activeMember}
        onClose={() => setCertModal(null)}
      />

      {loggedIn && <ConfettiBurst key={burstKey} count={36} />}

      <div className="mx-auto max-w-7xl">
        <AnimatePresence mode="wait">
          {!loggedIn ? (
            <motion.div
              key="logged-out"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              className="space-y-8"
            >
              {/* Top Mode Switcher: Existing Member Sign In vs New Membership Payment Terminal */}
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="font-mono text-xs font-bold tracking-[0.22em] text-iste-indigo">
                    05 — TCET-ISTE MEMBER PORTAL
                  </p>
                  <h1 className="display-lg mt-2 text-iste-ink">
                    YOUR DIGITAL{' '}
                    <span className="serif-italic font-normal normal-case tracking-normal text-iste-orange">
                      Member Vault.
                    </span>
                  </h1>
                </div>

                <div className="flex flex-wrap gap-2 rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper p-2 shadow-hard-sm">
                  {[
                    { id: 'login', label: 'Member Sign In' },
                    { id: 'enroll', label: `New Membership (₹${chapter.feeINR})` },
                  ].map((tab) => {
                    const active = mode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setMode(tab.id)}
                        className={`relative rounded-xl border-[1.5px] px-4 py-2 font-mono text-xs font-bold transition-colors ${
                          active
                            ? 'border-iste-ink text-iste-paper'
                            : 'border-iste-ink/25 bg-iste-canvas text-iste-ink hover:border-iste-ink'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="portalModePill"
                            transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                            className="absolute inset-0 rounded-[10px] bg-iste-ink"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {mode === 'enroll' ? (
                  <motion.div
                    key="enroll-view"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                  >
                    <MembershipPaymentTerminal onComplete={handleEnrolled} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="login-view"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    className="grid gap-10 lg:grid-cols-12 lg:items-center"
                  >
                    {/* Left: Flippable 3D Pass + Membership Link */}
                    <div className="lg:col-span-6">
                      <p className="max-w-xl text-base font-medium leading-relaxed text-iste-body">
                        Sign in with your Unique Portal ID to access your digital pass, verified
                        event certificates, AICTE logs, and real-time chapter alerts.
                      </p>

                      <div className="mt-6 max-w-md">
                        <DigitalIdCard member={demoMember} />
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-bold text-iste-body">
                          Not an official member yet?
                        </span>
                        <button
                          type="button"
                          onClick={() => setMode('enroll')}
                          className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-iste-ink bg-iste-yellow px-4 py-1.5 font-mono text-xs font-extrabold text-iste-ink shadow-hard-sm hover:bg-iste-orange"
                        >
                          Open Membership Checkout <ArrowUpRight size={13} />
                        </button>
                      </div>
                    </div>

                    {/* Right: Sign-In Card */}
                    <div className="lg:col-span-6">
                      <div className="mx-auto max-w-md rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-paper p-7 shadow-hard-lg sm:p-9">
                        <div className="flex items-center justify-between">
                          <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-indigo">
                            MEMBER SIGN IN
                          </p>
                          <ShieldCheck size={22} className="text-iste-mint" />
                        </div>
                        <h2 className="display-md mt-2 text-iste-ink">Welcome back.</h2>
                        <p className="mt-1 text-sm font-medium text-iste-body">
                          Enter the Unique ID emailed to you upon enrollment.
                        </p>

                        <div className="mt-5 rounded-2xl border-[1.5px] border-iste-ink bg-iste-lavender p-4">
                          <p className="font-mono text-[11px] font-bold text-iste-indigo">
                            PREVIEWING THE VAULT?
                          </p>
                          <p className="mt-1 text-xs font-medium text-iste-body">
                            Jump straight into the live dashboard with pre-filled demo credentials.
                          </p>
                          <div className="mt-3">
                            <MagneticButton
                              onClick={handleDemoLogin}
                              variant="yellow"
                              size="sm"
                              className="w-full"
                            >
                              Try Instant Demo Login ⚡
                            </MagneticButton>
                          </div>
                        </div>

                        {error && (
                          <div className="mt-4 rounded-xl border-[1.5px] border-iste-ink bg-iste-rose px-3.5 py-2 text-xs font-bold text-iste-ink">
                            {error}
                          </div>
                        )}

                        <form onSubmit={handleLogin} className="mt-5 space-y-4">
                          <label className="flex flex-col gap-1.5">
                            <span className="font-mono text-xs font-bold uppercase tracking-wider text-iste-ink">
                              Unique Member ID
                            </span>
                            <input
                              type="text"
                              value={memberId}
                              onChange={(e) => setMemberId(e.target.value)}
                              placeholder={demoMember.memberId}
                              className="rounded-xl border-[1.5px] border-iste-ink bg-iste-canvas px-4 py-2.5 font-mono text-sm font-bold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
                            />
                          </label>

                          <label className="flex flex-col gap-1.5">
                            <span className="font-mono text-xs font-bold uppercase tracking-wider text-iste-ink">
                              Passcode
                            </span>
                            <div className="relative">
                              <input
                                type={showPass ? 'text' : 'password'}
                                value={passcode}
                                onChange={(e) => setPasscode(e.target.value)}
                                placeholder="••••••••"
                                className="w-full rounded-xl border-[1.5px] border-iste-ink bg-iste-canvas py-2.5 pl-4 pr-11 font-mono text-sm font-bold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
                              />
                              <button
                                type="button"
                                aria-label={showPass ? 'Hide passcode' : 'Show passcode'}
                                onClick={() => setShowPass((v) => !v)}
                                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-iste-body"
                              >
                                {showPass ? <EyeOff size={17} /> : <Eye size={17} />}
                              </button>
                            </div>
                          </label>

                          <div className="pt-2">
                            <MagneticButton type="submit" variant="orange" size="lg" className="w-full">
                              <LogIn size={18} /> Sign In to Portal
                            </MagneticButton>
                          </div>
                        </form>

                        <p className="mt-5 text-center font-mono text-[11px] font-bold text-iste-body">
                          Demo ID: {demoMember.memberId} · Pass: {demoMember.passcode}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            /* ─── LOGGED-IN DASHBOARD VIEW ─── */
            <motion.div
              key="logged-in"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              className="space-y-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border-[1.5px] border-iste-ink bg-iste-paper p-6 shadow-hard">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-iste-ink bg-iste-mint px-3 py-0.5 font-mono text-[11px] font-bold text-iste-ink">
                    <CheckCircle2 size={13} /> VERIFIED MEMBER SESSION
                  </div>

                  {editingName ? (
                    <form onSubmit={saveDisplayName} className="mt-2 flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        className="rounded-xl border-[1.5px] border-iste-ink bg-iste-canvas px-3 py-1.5 font-display text-xl font-extrabold text-iste-ink"
                        autoFocus
                      />
                      <MagneticButton type="submit" variant="orange" size="sm">
                        Save
                      </MagneticButton>
                    </form>
                  ) : (
                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <h1 className="display-md text-iste-ink">
                        Hey,{' '}
                        <span className="serif-italic text-iste-indigo">{activeMember.name}</span>
                      </h1>
                      <button
                        type="button"
                        onClick={() => {
                          setDraftName(activeMember.name);
                          setEditingName(true);
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-iste-ink bg-iste-canvas px-3 py-1 font-mono text-[10px] font-bold text-iste-ink hover:bg-iste-yellow"
                      >
                        <Pencil size={11} /> Edit Display Name
                      </button>
                    </div>
                  )}
                </div>

                <MagneticButton
                  onClick={() => setLoggedIn(false)}
                  variant="white"
                  size="sm"
                  cursor="click"
                  cursorLabel="EXIT"
                >
                  <LogOut size={16} /> Sign Out
                </MagneticButton>
              </div>

              <div className="grid gap-6 lg:grid-cols-12">
                <div className="flex flex-col gap-6 lg:col-span-5">
                  <DigitalIdCard member={activeMember} />

                  <div className="rounded-[1.85rem] border-[1.5px] border-iste-ink bg-iste-butter p-6 shadow-hard">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tracking-wider text-iste-ink">
                        AICTE ACTIVITY POINTS
                      </span>
                      <span className="font-mono text-sm font-extrabold text-iste-ink">
                        {activeMember.aictePoints} / {activeMember.aicteTarget} PTS
                      </span>
                    </div>
                    <div className="mt-3 h-5 overflow-hidden rounded-full border-[1.5px] border-iste-ink bg-iste-paper p-0.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${aictePct}%` }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                        className="h-full rounded-full bg-iste-indigo"
                      />
                    </div>
                    <p className="mt-2.5 text-xs font-semibold text-iste-body">
                      Logged across {participatedEvents.length} verified chapter activities.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-6 lg:col-span-7">
                  <div className="rounded-[1.85rem] border-[1.5px] border-iste-ink bg-iste-paper p-6 shadow-hard">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Bell size={18} className="text-iste-orange" />
                        <h2 className="font-display text-xl font-extrabold text-iste-ink">
                          Chapter Alerts
                        </h2>
                        {unreadCount > 0 && (
                          <span className="rounded-full border border-iste-ink bg-iste-orange px-2.5 py-0.5 font-mono text-[10px] font-bold text-iste-ink">
                            {unreadCount} UNREAD
                          </span>
                        )}
                      </div>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={markAllRead}
                          className="font-mono text-xs font-bold text-iste-indigo underline"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>

                    <div className="mt-4 space-y-3">
                      {feed.map((n) => (
                        <motion.button
                          key={n.id}
                          type="button"
                          whileHover={{ x: 4 }}
                          onClick={() => toggleRead(n.id)}
                          className="flex w-full items-start justify-between gap-3 rounded-2xl border-[1.5px] border-iste-ink bg-iste-canvas p-4 text-left transition-colors hover:bg-iste-lavender"
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className="mt-1.5 h-3 w-3 shrink-0 rounded-full border border-iste-ink"
                              style={{ background: n.unread ? n.accent : '#FFFFFF' }}
                            />
                            <div>
                              <p className="font-display text-base font-extrabold text-iste-ink">
                                {n.title}
                              </p>
                              <p className="mt-0.5 text-xs font-medium text-iste-body">{n.body}</p>
                            </div>
                          </div>
                          <span className="shrink-0 font-mono text-[10px] font-bold text-iste-body">
                            {n.time}
                          </span>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[1.85rem] border-[1.5px] border-iste-ink bg-iste-lavender p-6 shadow-hard">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Trophy size={18} className="text-iste-indigo" />
                        <h2 className="font-display text-xl font-extrabold text-iste-ink">
                          Participated Events &amp; Credentials
                        </h2>
                      </div>
                      <span className="rounded-full border border-iste-ink bg-iste-paper px-2.5 py-0.5 font-mono text-[10px] font-bold text-iste-ink">
                        {participatedEvents.length} LOGGED
                      </span>
                    </div>

                    <div className="mt-4 space-y-3">
                      {participatedEvents.map((ev) => (
                        <div
                          key={ev.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-[1.5px] border-iste-ink bg-iste-paper p-4 shadow-hard-sm"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className="rounded-full border border-iste-ink px-2.5 py-0.5 font-mono text-[10px] font-bold text-white"
                                style={{ background: ev.accent }}
                              >
                                {ev.result.toUpperCase()}
                              </span>
                              <span className="font-mono text-[11px] font-bold text-iste-indigo">
                                +{ev.points} AICTE pts
                              </span>
                            </div>
                            <p className="mt-1.5 font-display text-lg font-extrabold text-iste-ink">
                              {ev.title}
                            </p>
                          </div>

                          <MagneticButton
                            onClick={() => setCertModal(ev)}
                            variant="navy"
                            size="sm"
                          >
                            Certificate <ArrowUpRight size={15} />
                          </MagneticButton>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
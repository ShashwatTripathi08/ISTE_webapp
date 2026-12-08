import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Bell,
  CheckCircle2,
  Eye,
  EyeOff,
  LogIn,
  LogOut,
  Pencil,
  Printer,
  RotateCw,
  ShieldCheck,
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
  stats,
} from '../data/isteData';
import {
  ArrowUpRight,
  ConfettiBurst,
  GearSeal,
  TCETISTEMonogram,
} from '../components/graphics/BrandVectors';
import MagneticButton from '../components/motion/MagneticButton';
import TiltCard from '../components/motion/TiltCard';

/* Deterministic 7×7 scannable-style QR SVG with finder squares */
function MemberQrSvg({ seed = 'TCET-ISTE-26-0042' }) {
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
      className="h-18 w-18 shrink-0 rounded-xl border-2 border-iste-ink bg-white p-1.5"
      role="img"
      aria-label={`QR code for ${seed}`}
    >
      {cells.map(({ r, c }) => (
        <rect
          key={`${r}-${c}`}
          x={c * 10 + 5}
          y={r * 10 + 5}
          width="8.5"
          height="8.5"
          rx="1.5"
          fill="#0B1248"
        />
      ))}
    </svg>
  );
}

/* ═════════════ FLIPPABLE 3D HOLOGRAPHIC DIGITAL ISTE ID CARD ═════════════ */
function DigitalIdCard({ member }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div>
      <TiltCard holographic maxTilt={11} scale={1.02} cursor="explore" cursorLabel="TILT 3D">
        <AnimatePresence mode="wait" initial={false}>
          {!flipped ? (
            <motion.div
              key="front"
              initial={{ rotateY: -90, opacity: 0 }}
              animate={{ rotateY: 0, opacity: 1 }}
              exit={{ rotateY: 90, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className="relative overflow-hidden rounded-[2rem] border-2 border-iste-ink bg-iste-ink p-6 text-iste-canvas shadow-hard-lg sm:p-8"
            >
              {/* Top strip */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <TCETISTEMonogram size={42} />
                  <div>
                    <p className="font-mono text-[10px] font-bold tracking-[0.22em] text-iste-yellow">
                      OFFICIAL MEMBER PASS
                    </p>
                    <p className="font-display text-base font-extrabold text-white">
                      {chapter.short} · {chapter.term}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-iste-canvas/30 bg-iste-mint px-3 py-1 font-mono text-[10px] font-extrabold text-iste-ink">
                  ACTIVE · ₹{chapter.feeINR}
                </span>
              </div>

              {/* Center Identity + Gold Smart Chip */}
              <div className="mt-7 flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[10px] font-bold tracking-[0.2em] text-white/60">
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
                  <rect x="1" y="1" width="40" height="30" rx="6" fill="#FFE135" stroke="#0B1248" strokeWidth="2" />
                  <path d="M14 1 V31 M28 1 V31 M1 16 H41" stroke="#0B1248" strokeWidth="1.5" />
                </svg>
              </div>

              {/* Bottom ID + QR */}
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
              transition={{ duration: 0.28 }}
              className="relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-[2rem] border-2 border-iste-ink bg-iste-indigo p-6 text-white shadow-hard-lg sm:p-8"
            >
              <div>
                <div className="h-9 -mx-6 -mt-6 mb-5 border-b-2 border-iste-ink bg-iste-ink sm:-mx-8 sm:-mt-8" />
                <p className="font-mono text-[10px] font-bold tracking-[0.22em] text-iste-yellow">
                  MEMBERSHIP TERMS · 4-YEAR VALIDITY
                </p>
                <ul className="mt-3 space-y-1.5 text-xs font-medium text-white/90">
                  <li>• Valid across all TCET-ISTE flagship events, workshops &amp; hackathons.</li>
                  <li>• Present QR at check-in for automated certificate &amp; AICTE logging.</li>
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
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-iste-ink bg-white px-3.5 py-1 font-mono text-[11px] font-bold text-iste-ink shadow-hard-sm hover:bg-iste-yellow"
        >
          <RotateCw size={12} /> {flipped ? 'Show Front Pass' : 'Flip Card Back'}
        </button>
      </div>
    </div>
  );
}

/* ═════════════ PRINTABLE VERIFIED CERTIFICATE MODAL ═════════════ */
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
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="relative z-10 w-full max-w-2xl rounded-[2rem] border-2 border-iste-ink bg-iste-canvas p-5 shadow-hard-lg sm:p-8"
          >
            <div className="relative overflow-hidden rounded-[1.5rem] border-4 border-double border-iste-ink bg-white p-6 text-center sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <TCETISTEMonogram size={44} />
                <span className="rounded-full border-2 border-iste-ink bg-iste-yellow px-3 py-1 font-mono text-[10px] font-bold text-iste-ink">
                  VERIFIED CREDENTIAL
                </span>
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={onClose}
                  className="grid h-9 w-9 place-items-center rounded-full border-2 border-iste-ink bg-iste-canvas"
                >
                  <X size={16} />
                </button>
              </div>

              <p className="mt-5 font-mono text-xs font-bold tracking-[0.25em] text-iste-orange">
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

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border-2 border-iste-ink bg-iste-mint px-4 py-1.5 font-mono text-xs font-bold text-iste-ink">
                <Award size={15} /> +{item.points} AICTE Activity Points Logged
              </div>

              {/* Signatures & Seal */}
              <div className="mt-7 grid grid-cols-3 items-end gap-2 border-t border-iste-ink/15 pt-5 text-center">
                <div>
                  <p className="font-serif text-lg italic text-iste-ink">Dr. Rohit Kumar Singh</p>
                  <p className="font-mono text-[9px] font-bold text-iste-body">BRANCH COUNSELLOR</p>
                </div>
                <div className="flex justify-center">
                  <GearSeal size={58} spin={false} />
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
    <main className="min-h-screen bg-iste-sky/45 px-5 pb-24 pt-32 dot-grid md:px-8 md:pt-40">
      <CertificateModal
        item={certModal}
        member={activeMember}
        onClose={() => setCertModal(null)}
      />

      {loggedIn && <ConfettiBurst key={burstKey} count={38} />}

      <div className="mx-auto max-w-7xl">
        <AnimatePresence mode="wait">
          {!loggedIn ? (
            /* ─── LOGGED-OUT VIEW ─── */
            <motion.div
              key="logged-out"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid gap-10 lg:grid-cols-12 lg:items-center"
            >
              {/* Left: ₹354 Membership & Flippable 3D Pass */}
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border-2 border-iste-ink bg-iste-yellow px-3.5 py-1 font-mono text-xs font-bold text-iste-ink shadow-hard-sm">
                  <Sparkles size={14} /> {stats.paidMembers}+ ACTIVE ₹{chapter.feeINR} MEMBERS
                </span>
                <h1 className="display-lg mt-4 text-iste-ink">
                  YOUR ALL-ACCESS{' '}
                  <span className="serif-italic font-normal normal-case tracking-normal text-iste-orange">
                    Member Vault.
                  </span>
                </h1>
                <p className="mt-4 max-w-xl text-base font-medium leading-relaxed text-iste-body">
                  Every ₹{chapter.feeINR} TCET-ISTE member gets a unique portal ID to track
                  participated events, download verified certificates, monitor AICTE points, and
                  receive live hackathon alerts.
                </p>

                <div className="mt-8 max-w-md">
                  <DigitalIdCard member={demoMember} />
                </div>

                <div className="mt-6 grid max-w-md grid-cols-2 gap-3">
                  {membershipBenefits.map((b) => (
                    <div
                      key={b.id}
                      className="rounded-2xl border-2 border-iste-ink bg-white p-3.5 shadow-hard-sm"
                    >
                      <p className="font-display text-sm font-extrabold text-iste-ink">{b.title}</p>
                      <p className="mt-0.5 text-[11px] font-medium text-iste-body">{b.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Sign-In Card */}
              <div className="lg:col-span-6">
                <div className="mx-auto max-w-md rounded-[2.25rem] border-2 border-iste-ink bg-white p-7 shadow-hard-lg sm:p-9">
                  <div className="flex items-center justify-between">
                    <p className="font-mono text-xs font-bold tracking-[0.2em] text-iste-indigo">
                      MEMBER SIGN IN
                    </p>
                    <ShieldCheck size={22} className="text-iste-mint" />
                  </div>
                  <h2 className="display-md mt-2 text-iste-ink">Welcome back.</h2>
                  <p className="mt-1 text-sm font-medium text-iste-body">
                    Enter the Unique ID sent to your email after joining TCET-ISTE.
                  </p>

                  {/* 1-Click Demo Login Box */}
                  <div className="mt-5 rounded-2xl border-2 border-iste-ink bg-iste-lavender p-4">
                    <p className="font-mono text-[11px] font-bold text-iste-indigo">
                      DEMOING TO COMMITTEE HEADS?
                    </p>
                    <p className="mt-1 text-xs font-medium text-iste-body">
                      Jump straight into the live dashboard with pre-filled member credentials.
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
                    <div className="mt-4 rounded-xl border-2 border-iste-ink bg-iste-pink/35 px-3.5 py-2 text-xs font-bold text-iste-ink">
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
                        className="rounded-2xl border-2 border-iste-ink bg-iste-canvas px-4 py-3 font-mono text-sm font-bold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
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
                          className="w-full rounded-2xl border-2 border-iste-ink bg-iste-canvas py-3 pl-4 pr-11 font-mono text-sm font-bold text-iste-ink focus:outline-none focus:ring-2 focus:ring-iste-indigo"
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
          ) : (
            /* ─── LOGGED-IN DASHBOARD VIEW ─── */
            <motion.div
              key="logged-in"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Dashboard Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border-2 border-iste-ink bg-white p-6 shadow-hard">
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
                        className="rounded-xl border-2 border-iste-ink bg-iste-canvas px-3 py-1.5 font-display text-xl font-extrabold text-iste-ink"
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
                        <span className="serif-italic text-iste-indigo">{activeMember.name}</span> 👋
                      </h1>
                      <button
                        type="button"
                        onClick={() => {
                          setDraftName(activeMember.name);
                          setEditingName(true);
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-iste-ink bg-iste-canvas px-3 py-1 font-mono text-[10px] font-bold text-iste-ink hover:bg-iste-yellow"
                      >
                        <Pencil size={11} /> Personalize Demo Name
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

              {/* Main Dashboard Grid */}
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="flex flex-col gap-6 lg:col-span-5">
                  <DigitalIdCard member={activeMember} />

                  {/* AICTE Points Meter */}
                  <div className="rounded-[2rem] border-2 border-iste-ink bg-iste-yellow p-6 shadow-hard">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold tracking-wider text-iste-ink">
                        AICTE ACTIVITY POINTS
                      </span>
                      <span className="font-mono text-sm font-extrabold text-iste-ink">
                        {activeMember.aictePoints} / {activeMember.aicteTarget} PTS
                      </span>
                    </div>
                    <div className="mt-3 h-5 overflow-hidden rounded-full border-2 border-iste-ink bg-white p-0.5">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${aictePct}%` }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                        className="h-full rounded-full bg-iste-indigo"
                      />
                    </div>
                    <p className="mt-2.5 text-xs font-semibold text-iste-ink/85">
                      Earned across {participatedEvents.length} verified ISTE events this session.
                    </p>
                  </div>
                </div>

                {/* Right Column: Live Notifications + Event Performance Ledger */}
                <div className="flex flex-col gap-6 lg:col-span-7">
                  {/* Live Notifications */}
                  <div className="rounded-[2rem] border-2 border-iste-ink bg-white p-6 shadow-hard">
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
                          className="flex w-full items-start justify-between gap-3 rounded-2xl border-2 border-iste-ink bg-iste-canvas p-4 text-left transition-colors hover:bg-iste-lavender/50"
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

                  {/* Participated Events & Certificates */}
                  <div className="rounded-[2rem] border-2 border-iste-ink bg-iste-lavender p-6 shadow-hard">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Trophy size={18} className="text-iste-indigo" />
                        <h2 className="font-display text-xl font-extrabold text-iste-ink">
                          Participated Events &amp; Credentials
                        </h2>
                      </div>
                      <span className="rounded-full border border-iste-ink bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-iste-ink">
                        {participatedEvents.length} LOGGED
                      </span>
                    </div>

                    <div className="mt-4 space-y-3">
                      {participatedEvents.map((ev) => (
                        <div
                          key={ev.id}
                          className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-iste-ink bg-white p-4 shadow-hard-sm"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className="rounded-full border border-iste-ink px-2.5 py-0.5 font-mono text-[10px] font-bold text-iste-ink"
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
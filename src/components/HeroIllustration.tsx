export default function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-md aspect-[4/5] sm:aspect-square">
      <div className="absolute -top-10 -right-6 h-56 w-56 rounded-full bg-mint/30 blur-3xl" />
      <div className="absolute bottom-0 -left-10 h-64 w-64 rounded-full bg-teal-light blur-3xl" />

      <div className="relative flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-5 shadow-2xl shadow-navy/10">
        <div className="flex items-center gap-2 pb-4 border-b border-slate-100">
          <span className="h-2.5 w-2.5 rounded-full bg-navy/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-teal/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-mint/50" />
          <span className="ml-2 text-xs font-semibold text-slate-400">
            Pharmaistro Assistant
          </span>
        </div>

        <div className="flex-1 flex flex-col gap-3 py-5">
          <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-teal-light px-4 py-2.5 text-sm text-navy-dark">
            Summarize the interaction risk: Warfarin + Amiodarone
          </div>

          <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-mist border border-slate-100 px-4 py-3 text-sm text-slate-600 leading-relaxed">
            Moderate–major interaction via CYP2C9 inhibition — increased
            bleeding risk. Consider INR monitoring within 3–5 days of
            initiation.
          </div>

          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-mint/15 px-3 py-1 text-xs font-semibold text-mint-dark">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M20 6 9 17l-5-5"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Reviewed by a licensed pharmacist
          </span>
        </div>
      </div>

      <div className="absolute -left-6 top-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-white shadow-lg shadow-navy/20">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="9" width="16" height="7" rx="3.5" stroke="currentColor" strokeWidth="1.8" />
          <line x1="12" y1="9" x2="12" y2="16" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </div>

      <div className="absolute -right-4 bottom-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-lg shadow-navy/10 border border-slate-100">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="3" stroke="#0e9594" strokeWidth="1.8" />
          <circle cx="5" cy="6" r="1.6" fill="#2fe6a6" />
          <circle cx="19" cy="6" r="1.6" fill="#2fe6a6" />
          <circle cx="5" cy="18" r="1.6" fill="#2fe6a6" />
          <path d="M9.8 10.2 5 6M14.2 10.2 19 6M9.8 13.8 5 18" stroke="#0e9594" strokeWidth="1.4" />
        </svg>
      </div>
    </div>
  );
}

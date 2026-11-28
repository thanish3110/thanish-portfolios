import { Check, Mic, CalendarDays, KeyRound } from 'lucide-react';

// Illustrations describe the supplied features; these are not app screenshots.
export default function ProjectPreview({ id }) {
  return (
    <figure className="mt-6">
      <div className="relative mx-auto flex h-44 max-w-sm items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-[#080e20]/80 p-4 shadow-xl" aria-hidden="true">
        {id === 'todoflow' && <div className="flex w-full items-center gap-5">
          <div className="flex-1 space-y-2.5"><div className="mb-3 text-xs font-semibold text-blue-200">ToDoFlow / My tasks</div>{['Create a task', 'Voice input', 'Real-time updates'].map((x, i) => <div key={x} className="flex items-center gap-2 rounded-md bg-white/5 p-2 text-[10px] text-slate-300">{i === 1 ? <Mic size={12} className="text-blue-300"/> : <Check size={12} className="text-blue-300"/>}{x}</div>)}</div>
          <div className="hidden w-24 shrink-0 min-[380px]:block"><div className="mx-auto h-20 w-20 rounded-full border-[12px] border-blue-400 border-r-indigo-500 border-b-violet-500"/><div className="mt-3 text-center text-[10px] text-slate-400">Task dashboard</div></div>
        </div>}
        {id === 'bus-booking' && <div className="flex w-full items-center justify-center gap-8"><div><div className="text-xs font-semibold text-violet-200">Seat reservation</div><div className="mt-3 space-y-2 text-[10px] text-slate-400"><p>Choose a seat</p><p>Manage passengers</p><p>Reserve or cancel</p></div></div><div className="grid grid-cols-4 gap-2 rounded-xl border border-white/10 p-3">{Array.from({length:16}, (_, i) => <span key={i} className={`h-4 w-3 rounded-t-sm border ${[2,5,7,10].includes(i) ? 'border-violet-400 bg-violet-500/60' : 'border-white/15 bg-white/5'}`}/>)}</div></div>}
        {id === 'appointment-app' && <div className="w-full"><div className="flex items-center gap-2 text-xs font-semibold text-cyan-200"><CalendarDays size={15}/>Appointment scheduling</div><div className="mt-3 grid grid-cols-7 gap-1.5">{Array.from({length:14}, (_, i) => <div key={i} className={`rounded-md py-1.5 text-center text-[10px] ${i === 9 ? 'bg-cyan-500/60 text-white' : 'bg-white/5 text-slate-400'}`}>{i+1}</div>)}</div><div className="mt-3 flex gap-2 text-[10px] text-slate-300"><span className="rounded border border-cyan-400/30 bg-cyan-400/10 px-2 py-1">Date selection</span><span className="rounded border border-white/10 px-2 py-1">Time slots</span></div></div>}
        {id === 'password-generator' && <div className="w-full max-w-[260px]"><div className="mb-4 flex items-center gap-2 text-xs font-semibold text-fuchsia-200"><KeyRound size={15}/>Password generator</div><div className="rounded-lg border border-fuchsia-400/20 bg-white/5 px-4 py-3 font-mono text-lg tracking-[0.2em] text-fuchsia-300">••••••••••••</div><div className="mt-3 rounded-lg bg-fuchsia-500/20 py-2 text-center text-[10px] text-fuchsia-200">Generate password</div></div>}
      </div>
      <figcaption className="mt-2 text-center font-mono text-[9px] tracking-wider text-slate-400 uppercase">Feature illustration · not an app screenshot</figcaption>
    </figure>
  );
}

import { Lock } from 'lucide-react';

export function TemplateCardPreview({ template }) {
  const isLive = template.status === 'live';

  return (
    <div className="relative h-36 w-full overflow-hidden rounded-xl border border-emerald-400/25 bg-[#070908] p-3">
      <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[10px] text-zinc-400">
        <span>{template.code} · RENDER</span>
        <span className={isLive ? 'text-emerald-400' : 'text-zinc-500'}>
          {isLive ? 'LIVE ROUTE' : 'PLANNED'}
        </span>
      </div>

      {template.previewVariant === 'broker-grid' && (
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          <div className="col-span-2 rounded-lg border border-emerald-400/30 bg-emerald-400/10 p-2">
            <div className="h-2 w-3/4 rounded bg-emerald-300/70" />
            <div className="mt-2 h-10 rounded bg-black/60" />
          </div>
          <div className="space-y-1.5">
            <div className="h-6 rounded bg-zinc-800" />
            <div className="h-6 rounded bg-zinc-900 border border-white/10" />
          </div>
        </div>
      )}

      {template.previewVariant === 'launch-hero' && (
        <div className="mt-2.5 flex h-20 flex-col justify-between rounded-lg border border-white/10 bg-zinc-900/80 p-2.5">
          <div className="h-2 w-1/2 rounded bg-zinc-500" />
          <div className="flex gap-1.5">
            <span className="h-4 flex-1 rounded bg-zinc-800" />
            <span className="h-4 flex-1 rounded bg-zinc-800" />
            <span className="h-4 w-12 rounded bg-emerald-400/30" />
          </div>
        </div>
      )}

      {template.previewVariant === 'portal-filters' && (
        <div className="mt-2.5 space-y-1.5">
          <div className="flex gap-1.5">
            <span className="h-4 flex-1 rounded bg-zinc-800" />
            <span className="h-4 w-14 rounded bg-zinc-900 border border-white/10" />
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="h-12 rounded bg-zinc-900 border border-white/10" />
            <div className="h-12 rounded bg-zinc-900 border border-white/10" />
          </div>
        </div>
      )}

      {template.previewVariant === 'tour-frame' && (
        <div className="mt-2.5 flex h-20 items-center justify-center rounded-lg border border-dashed border-zinc-600 bg-black/50 font-mono text-xs text-zinc-400">
          360° SCENE SPEC
        </div>
      )}

      {!isLive && (
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-center gap-1 rounded-md bg-black/85 py-1 font-mono text-[10px] text-zinc-300 backdrop-blur-sm">
          <Lock size={11} className="text-emerald-400" />
          <span>COMING SOON</span>
        </div>
      )}
    </div>
  );
}

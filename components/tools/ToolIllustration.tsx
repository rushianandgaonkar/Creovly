import type { ReactNode } from 'react';

const camera = '/examples/thumb-camera-640.webp';
const podcast = '/examples/thumb-podcast-640.webp';

function Shot({ src = camera, className = '' }: { src?: string; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" width={640} height={360} loading="lazy" decoding="async" className={`aspect-video object-cover ${className}`} />
  );
}

function Tag({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`art-tag absolute ${className}`}>{children}</span>;
}

/** One example value, set large, with the inputs that produce it. */
function Value({ value, note, children }: { value: string; note: string; children?: ReactNode }) {
  return (
    <div className="art-stack">
      <span className="art-value">{value}</span>
      <div>
        {children}
        <span className="art-note">{note}</span>
      </div>
    </div>
  );
}

function Lines({ rows }: { rows: [string, string][] }) {
  return (
    <div className="art-stack justify-center">
      {rows.map(([lead, rest]) => (
        <span key={lead} className="art-line grid grid-cols-[4.5ch_1fr] gap-[1ch]"><b className="tabular-nums">{lead}</b><span className="truncate">{rest}</span></span>
      ))}
    </div>
  );
}

const art: Record<string, () => ReactNode> = {
  'logo-background-remover': () => (
    <div className="absolute inset-0 grid grid-cols-2">
      {['', '-transparent'].map((suffix) => (
        <div key={suffix} className={`grid place-items-center overflow-clip ${suffix ? 'art-checker' : 'bg-white'}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/examples/sample-gaming-badge${suffix}.png`} alt="" width={800} height={600} loading="lazy" decoding="async" className="w-[115%] max-w-none" />
        </div>
      ))}
    </div>
  ),
  'thumbnail-compressor': () => (<><Shot src={podcast} className="absolute inset-0 h-full w-full" /><Tag className="bottom-[5%] left-[4%]">Under 2 MB</Tag></>),
  'thumbnail-resizer': () => (
    <>
      <Shot className="absolute inset-0 h-full w-full opacity-45" />
      <div className="absolute inset-[13%] overflow-clip outline-2 outline-[var(--field-ink)]"><Shot className="absolute top-1/2 left-1/2 w-[150%] max-w-none -translate-1/2" /></div>
      <Tag className="bottom-[5%] left-[4%]">1280 × 720</Tag>
    </>
  ),
  // Guide proportions follow the 2560 × 1440 canvas: a 1546 × 423 centre.
  'banner-size': () => (
    <div className="absolute inset-0 grid place-items-center bg-[var(--mast-bg)]">
      <div className="relative w-full">
        <Shot className="w-full opacity-40" />
        <div className="absolute inset-x-[19.8%] inset-y-[35.3%] overflow-clip outline-2 outline-[var(--bar-yellow)]"><Shot className="absolute top-1/2 left-1/2 w-[165%] max-w-none -translate-1/2" /></div>
        <Tag className="bottom-[6%] left-[4%]">1546 × 423</Tag>
      </div>
    </div>
  ),
  'shorts-safe-zone': () => (
    <div className="absolute inset-0">
      <div className="absolute inset-y-[5%] left-1/2 aspect-[9/16] -translate-x-1/2 overflow-clip rounded-md bg-[var(--mast-bg)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/examples/shorts-source-360.webp" alt="" width={360} height={640} loading="lazy" decoding="async" className="h-full w-full object-cover" />
        <span className="absolute top-[12%] right-[20%] bottom-[26%] left-[6%] outline-2 outline-[var(--bar-pink)] outline-dashed" />
        <span className="absolute right-[5%] bottom-[26%] grid w-[11%] gap-[35%]">{[0, 1, 2].map((dot) => <i key={dot} className="aspect-square rounded-full bg-white/70" />)}</span>
      </div>
    </div>
  ),
  'thumbnail-tester': () => (
    <div className="absolute inset-0 grid grid-cols-2 items-center gap-[4%] px-[6%]">
      {[camera, podcast].map((src, index) => (
        <div key={src}>
          <div className="relative"><Shot src={src} className="w-full rounded-md" /><Tag className="bottom-[5%] left-[3%]">{index ? 'B' : 'A'}</Tag></div>
          <span className="mt-[6%] block h-[0.45rem] rounded-sm bg-current" />
          <span className="mt-[4%] block h-[0.45rem] w-2/3 rounded-sm bg-current opacity-40" />
        </div>
      ))}
    </div>
  ),
  'thumbnail-downloader': () => (
    <div className="absolute inset-0 flex items-end gap-[3%] p-[6%]">
      {[['56%', '1280 × 720'], ['25%', '320 × 180'], ['13%', '']].map(([width, label]) => (
        <div key={width} style={{ width }} className="min-w-0"><Shot src={podcast} className="w-full rounded-md" /><span className="art-note mt-1 block h-[1.4em] font-mono whitespace-nowrap">{width === '56%' ? label : ''}</span></div>
      ))}
    </div>
  ),
  'thumbnail-readability-checker': () => (
    <div className="absolute inset-0 grid grid-cols-[1fr_24%] items-end gap-[5%] p-[6%]">
      <Shot className="w-full self-center rounded-md" /><Shot className="mb-[45%] w-full rounded-sm" />
    </div>
  ),
  'thumbnail-variant-maker': () => (
    <div className="absolute inset-0 grid grid-cols-3 gap-[2.5%] p-[6%]">
      {['object-left', 'object-center', 'object-right'].map((position, index) => (
        <div key={position} className="relative overflow-clip rounded-md"><Shot src={index === 1 ? podcast : camera} className={`h-full w-full ${position}`} /><Tag className="bottom-[4%] left-[6%]">{'ABC'[index]}</Tag></div>
      ))}
    </div>
  ),
  'thumbnail-size': () => (
    <div className="absolute inset-0 grid place-items-center">
      <div className="grid aspect-video w-[80%] place-items-center border-2 border-current"><span className="text-center"><span className="art-value block">16:9</span><span className="art-note font-mono">3840 × 2160</span></span></div>
    </div>
  ),
  'profile-picture-resizer': () => (
    <div className="absolute inset-0 flex items-end justify-center gap-[5%] pb-[8%]">
      {['42%', '20%', '10%'].map((width) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={width} src="/examples/avatar-vlog.png" alt="" width={128} height={128} loading="lazy" decoding="async" style={{ width }} className="aspect-square rounded-full" />
      ))}
    </div>
  ),
  'banner-maker': () => (
    <div className="absolute inset-0 grid place-items-center p-[6%]">
      <div className="relative grid aspect-video w-full place-items-center bg-[var(--mast-bg)] text-[var(--mast-ink)]">
        <span className="absolute inset-x-[19.8%] inset-y-[35.3%] outline-2 outline-[var(--bar-yellow)] outline-dashed" />
        <span className="art-line font-extrabold [font-stretch:82%]">Your channel</span>
      </div>
    </div>
  ),
  'title-checker': () => (
    <div className="art-stack">
      <span className="art-line text-balance">How I Automated My Video Production (And Saved 15 <span className="opacity-45">Hours)</span></span>
      <div><span className="relative block h-2 rounded-sm bg-[var(--field-rule)]"><i className="absolute inset-y-0 left-0 w-1/2 rounded-sm bg-current" /></span><span className="art-note mt-2 block">Phones cut near 50 characters</span></div>
    </div>
  ),
  'channel-name-generator': () => <Value value="Weekend Woodshop" note="@WeekendWoodshop" />,
  'tag-generator': () => <div className="art-stack justify-center"><span className="art-line">iphone 16, iphone 16 review, camera test, is it worth it</span></div>,
  'hashtag-generator': () => <div className="art-stack justify-center"><span className="art-line">#HomeWorkout #NoEquipment #Workout #Fitness</span></div>,
  'description-generator': () => (
    <div className="art-stack"><span className="art-line">How I film a week of videos in one day.</span><span className="art-note">0:00 Intro<br />2:30 Gear<br />8:15 Schedule</span></div>
  ),
  'timestamp-generator': () => <Lines rows={[['0:00', 'Intro'], ['0:42', 'What you need'], ['2:15', 'Set up the camera'], ['5:30', 'Lighting']]} />,
  'link-generator': () => <Value value="?t=90" note="youtu.be/VIDEO_ID opens at 1:30" />,
  'words-to-minutes-calculator': () => <Value value="10:00" note="Example: 1,500 words at 150 a minute" />,
  'best-time-to-post-on-youtube': () => <Value value="4:00 PM" note="Example: 2 hours before a 6 PM peak" />,
  'revenue-calculator': () => <Value value="$300–750" note="Example: 150,000 views at $2 to $5 RPM" />,
  'rpm-calculator': () => <Value value="$4.40" note="Example: $1,850 from 420,000 views" />,
  'cpm-calculator': () => <Value value="$264" note="Example: 100,000 views at $8 CPM" />,
  'engagement-rate-calculator': () => <Value value="5%" note="Example: 500 actions on 10,000 views" />,
  'watch-hours-calculator': () => (
    <Value value="1,820" note="Example: of a 4,000-hour goal">
      <span className="mb-2 block h-3 rounded-sm bg-[var(--field-rule)]"><i className="block h-full w-[45.5%] rounded-sm bg-current" /></span>
    </Value>
  ),
  'monetization-calculator': () => (
    <Value value="$2,650" note="Example: ads, a sponsor and affiliates, less costs">
      <span className="mb-2 grid h-3 grid-cols-[600fr_2200fr_350fr] gap-1"><i className="bg-current opacity-45" /><i className="bg-current" /><i className="bg-current opacity-70" /></span>
    </Value>
  ),
};

/** Decorative picture of what a tool does. Scales with its box; every value is marked as an example. */
export default function ToolIllustration({ toolId, className = '' }: { toolId: string; className?: string }) {
  const draw = art[toolId.replace('youtube-', '')] ?? art[toolId];
  if (!draw) return null;
  return <div className={`tool-art ${className}`} aria-hidden="true">{draw()}</div>;
}

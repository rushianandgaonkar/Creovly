import Image from 'next/image';

/** The adjacent localized tool name supplies the accessible label. */
export default function ToolIllustration({ toolId, className = '' }: { toolId: string; className?: string }) {
  return (
    <div className={`tool-art ${className}`} aria-hidden="true">
      <Image
        src={`/images/tools/${toolId}.webp`}
        alt=""
        width={512}
        height={320}
        unoptimized
        className="block h-full w-full object-cover"
      />
    </div>
  );
}

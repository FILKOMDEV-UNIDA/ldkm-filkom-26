import { SiteNav } from "@/components/site-nav";

export function ComingSoon({ activeLabel = "" }: { activeLabel?: string }) {
  return (
    <div className="flex min-h-screen w-full flex-col bg-bg">
      <SiteNav activeLabel={activeLabel} />

      <main className="flex flex-1 items-center justify-center px-5 py-14">
        <p className="font-display text-[32px] font-semibold text-ink sm:text-[46px]">
          Coming Soon...
        </p>
      </main>
    </div>
  );
}

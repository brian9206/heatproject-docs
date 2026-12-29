const subtitles: Record<string, string> = {
  en: 'Research Compendium',
  zh: '研究彙編',
};

export function SiteTitle({ locale = 'en' }: { locale?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
      <span aria-hidden="true" className="site-mark">
        H
      </span>
      <span className="font-semibold tracking-tight text-fd-foreground">HEAT Project</span>
      <span className="text-sm font-normal text-fd-muted-foreground">
        {subtitles[locale] ?? subtitles.en}
      </span>
    </span>
  );
}

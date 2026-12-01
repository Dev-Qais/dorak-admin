function StatsCard({ title, value, icon: Icon, subtitle, featured = false }) {
  return (
    <article
      className={`
        flex h-[136px] min-h-[136px] flex-col justify-between rounded-2xl p-5
        shadow-card transition-shadow hover:shadow-lg
        ${
          featured
            ? "bg-text-primary text-white"
            : "border border-border-neutral bg-surface text-text-primary"
        }
      `}
    >
      <div className="flex items-center justify-between gap-2">
        <h3
          className={`text-sm font-semibold ${
            featured ? "text-white" : "text-text-primary"
          }`}
        >
          {title}
        </h3>

        <div
          className={`
            flex size-8 shrink-0 items-center justify-center rounded-full
            ${
              featured
                ? "bg-white text-text-primary"
                : "border border-border-neutral text-text-primary"
            }
          `}
        >
          <Icon size={16} />
        </div>
      </div>

      <p className="text-2xl font-bold">{value}</p>

      <div className="flex justify-start">
        <span
          className={`
            rounded-full px-2.5 py-1 text-xs font-semibold
            ${featured ? "bg-brand-primary text-white" : "text-text-muted"}
          `}
        >
          {subtitle}
        </span>
      </div>
    </article>
  );
}

export default StatsCard;

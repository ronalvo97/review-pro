interface ModuleHighlightProps {
  title: string;
  items: string[];
}

const ModuleHighlight = ({ title, items }: ModuleHighlightProps) => {
  return (
    <div className="highlight-border my-8 rounded-2xl p-8">
      <h3 className="mb-5 text-xl font-bold text-foreground">{title}</h3>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="relative pl-6 text-foreground/90">
            <span className="absolute left-0 font-bold text-primary">▸</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ModuleHighlight;

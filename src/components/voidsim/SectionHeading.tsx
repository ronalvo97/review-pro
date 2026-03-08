interface SectionHeadingProps {
  children: React.ReactNode;
}

const SectionHeading = ({ children }: SectionHeadingProps) => {
  return (
    <h2 className="mb-8 border-b border-primary/20 pb-4 text-3xl font-bold text-foreground md:text-4xl">
      <span className="relative">
        {children}
        <span className="absolute -bottom-[17px] left-0 h-[2px] w-12 bg-gradient-to-r from-regulus-gold to-regulus-gold/0" />
      </span>
    </h2>
  );
};

export default SectionHeading;

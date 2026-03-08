interface SectionHeadingProps {
  children: React.ReactNode;
}

const SectionHeading = ({ children }: SectionHeadingProps) => {
  return (
    <h2 className="mb-8 border-b border-primary/20 pb-4 text-3xl font-bold text-foreground md:text-4xl">
      {children}
    </h2>
  );
};

export default SectionHeading;

function ComingSoon({ title }) {
  return (
    <section className="flex min-h-[80vh] items-center justify-center">
      <div className="glass p-10 text-center">
        <h1 className="gold-text font-display text-3xl">{title}</h1>
        <p className="mt-3 text-silver">This module is coming soon.</p>
      </div>
    </section>
  );
}

export default ComingSoon;

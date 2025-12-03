const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-graphite">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs uppercase tracking-[0.3em] text-mist md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} Reginaldo Portella</p>
        <p>Skate • Rua • Cidade • Natureza</p>
      </div>
    </footer>
  );
};

export default Footer;


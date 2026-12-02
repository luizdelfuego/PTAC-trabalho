export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>Aberta de segunda a sexta, 8h às 18h · sábado, 8h às 12h</p>
        <nav aria-label="Links do rodapé" className="flex gap-4">
          <a href="#" className="hover:text-foreground hover:underline focus:underline focus:outline-none">Regras de empréstimo</a>
          <a href="#" className="hover:text-foreground hover:underline focus:underline focus:outline-none">Contato</a>
        </nav>
      </div>
    </footer>
  );
}

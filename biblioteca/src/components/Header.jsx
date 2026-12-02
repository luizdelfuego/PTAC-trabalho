import { Button } from "@/components/ui/button";

export default function Header({ totalEmprestimos, tema, onAlternarTema }) {
  return (
    <header className="border-b border-stone-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4">
        <div>
          <h1 className="font-serif text-xl font-bold">Biblioteca Digital</h1>
          <p className="hidden text-sm text-muted-foreground sm:inline">
            Escolha um livro e leve para casa
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full bg-teal-700 px-3 py-1 text-sm font-medium text-white dark:bg-teal-300 dark:text-slate-900">
            {`Empréstimos (${totalEmprestimos})`}
          </span>
          <Button variant="outline" size="sm" onClick={onAlternarTema} className="focus:ring-2 focus:ring-ring">
            {tema === "dark" ? "Tema claro" : "Tema escuro"}
          </Button>
        </div>
      </div>
    </header>
  );
}

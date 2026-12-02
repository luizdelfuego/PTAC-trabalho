import { useState } from "react";
import { books, genres } from "@/data/Books";
import { emit } from "@/lib/eventBus";
import Header from "@/components/Header";
import FilterBar from "@/components/FilterBar";
import BookGrid from "@/components/BookGrid";
import LoanPanel from "@/components/LoanPanel";
import ReservationForm from "@/components/ReservationForm";
import ActivityPanel from "@/components/ActivityPanel";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

export default function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);
  const [tema, setTema] = useState("light");
  const [painelAberto, setPainelAberto] = useState(true);

  function escolherGenero(genero) {
    setGeneroAtivo(genero);
    emit({ type: "filtro", message: `Filtro aplicado: ${genero}` });
  }

  function emprestar(book) {
    const { id, title, available } = book;
    if (!available || emprestimos.some((item) => item.id === id)) return;
    setEmprestimos((anteriores) =>
      anteriores.some((item) => item.id === id) ? anteriores : [...anteriores, book],
    );
    emit({ type: "emprestimo", message: `Livro emprestado: ${title}` });
  }

  function devolver(id) {
    const livro = emprestimos.find((item) => item.id === id);
    if (!livro) return;

    setEmprestimos((anteriores) => anteriores.filter((item) => item.id !== id));
    emit({ type: "devolucao", message: `Livro devolvido: ${livro.title}` });
  }

  function alternarTema() {
    setTema((atual) => (atual === "dark" ? "light" : "dark"));
  }

  return (
    <div
      className={`${tema === "dark" ? "dark" : ""} flex min-h-screen flex-col bg-stone-100 text-stone-900 dark:bg-slate-950 dark:text-slate-100`}
    >
      <Header totalEmprestimos={emprestimos.length} tema={tema} onAlternarTema={alternarTema} />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6">
        <FilterBar genres={genres} generoAtivo={generoAtivo} onEscolher={escolherGenero} />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <BookGrid
            books={books}
            generoAtivo={generoAtivo}
            emprestimos={emprestimos}
            onEmprestar={emprestar}
          />

          <aside className="flex flex-col gap-6">
            <LoanPanel emprestimos={emprestimos} onDevolver={devolver} />
            <ReservationForm />
            <Button
              variant="outline"
              onClick={() => setPainelAberto((aberto) => !aberto)}
              aria-expanded={painelAberto}
            >
              {painelAberto ? "Ocultar atividade" : "Mostrar atividade"}
            </Button>
            <div hidden={!painelAberto}>
              <ActivityPanel />
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
}

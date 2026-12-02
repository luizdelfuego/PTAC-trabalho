import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { checkAvailability, logExecutionOrder } from "@/lib/available";
import { emit } from "@/lib/eventBus";

const coverColors = {
  Ficção: "bg-sky-700",
  Fantasia: "bg-purple-700",
  Ciência: "bg-teal-700",
  História: "bg-amber-700",
  Tecnologia: "bg-slate-600",
  Romance: "bg-rose-700",
};

export default function BookCard({ book, emprestado, onEmprestar }) {
  const { title, author, genre, pages, available } = book;
  const [consulta, setConsulta] = useState({ status: "idle", disponivel: null });

  async function consultar() {
    logExecutionOrder();
    setConsulta({ status: "loading", disponivel: null });
    const disponivel = await checkAvailability(book, emprestado);
    setConsulta({ status: "done", disponivel });
    emit({
      type: "consulta",
      message: `Consulta concluída: ${title} (${disponivel ? "disponível" : "indisponível"})`,
    });
  }

  const rotuloEmprestar = emprestado ? "Emprestado" : available ? "Emprestar" : "Indisponível";

  return (
    <Card className="group transition-shadow hover:shadow-lg">
      <CardContent>
        <div className="overflow-hidden rounded-md">
          <div
            className={`${coverColors[genre] ?? "bg-stone-600"} flex h-28 items-center justify-center font-serif text-5xl text-white transition-transform duration-300 group-hover:scale-110`}
            aria-hidden="true"
          >
            {title.charAt(0)}
          </div>
        </div>
      </CardContent>

      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>
          {author} · {genre} · {pages} págs.
        </CardDescription>
      </CardHeader>

      <CardFooter className="flex-col items-stretch gap-2">
        <Button
          onClick={() => onEmprestar(book)}
          disabled={!available || emprestado || consulta.status === "loading"}
        >
          {rotuloEmprestar}
        </Button>
        <Button variant="ghost" size="sm" onClick={consultar} disabled={consulta.status === "loading"}>
          {consulta.status === "loading" ? "Consultando..." : "Consultar disponibilidade"}
        </Button>
        {consulta.status === "done" && (
          <p className="text-center text-sm" role="status">
            {consulta.disponivel ? "Disponível para empréstimo" : "Indisponível no momento"}
          </p>
        )}
      </CardFooter>
    </Card>
  );
}

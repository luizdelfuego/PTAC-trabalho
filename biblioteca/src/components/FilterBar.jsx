import { Button } from "@/components/ui/button";

export default function FilterBar({ genres, generoAtivo, onEscolher }) {
  return (
    <nav aria-label="Filtrar por gênero" className="flex flex-wrap gap-2">
      {genres.map((genre) => {
        const ativo = genre === generoAtivo;
        return (
          <Button
            key={genre}
            variant={ativo ? "default" : "outline"}
            size="sm"
            aria-pressed={ativo}
            onClick={() => onEscolher(genre)}
          >
            {genre}
          </Button>
        );
      })}
    </nav>
  );
}

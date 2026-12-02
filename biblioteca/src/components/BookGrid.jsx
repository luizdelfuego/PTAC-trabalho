import BookCard from "@/components/BookCard";

export default function BookGrid({ books, generoAtivo, emprestimos, onEmprestar }) {
  const visiveis =
    generoAtivo === "Todos" ? books : books.filter((book) => book.genre === generoAtivo);

  if (visiveis.length === 0) {
    return <p className="text-muted-foreground">Nenhum livro neste gênero por enquanto.</p>;
  }

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
      {visiveis.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          emprestado={emprestimos.some((item) => item.id === book.id)}
          onEmprestar={onEmprestar}
        />
      ))}
    </section>
  );
}

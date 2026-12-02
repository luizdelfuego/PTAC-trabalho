import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function LoanPanel({ emprestimos, onDevolver }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Meus empréstimos</CardTitle>
        <CardDescription>Livros que você está com agora.</CardDescription>
      </CardHeader>
      <CardContent>
        {emprestimos.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nenhum livro emprestado. Use "Emprestar" em um livro.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {emprestimos.map(({ id, title, author }) => (
              <li key={id} className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{title}</p>
                  <p className="truncate text-xs text-muted-foreground">{author}</p>
                </div>
                <Button variant="outline" size="sm" onClick={() => onDevolver(id)}>
                  Devolver
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { subscribe } from "@/lib/eventBus";

export default function ActivityPanel() {
  const [atividades, setAtividades] = useState([]); 

  useEffect(() => {
   const unsubscribe = subscribe((evento) => {
      setAtividades((anteriores) => [evento, ...anteriores].slice(0, 5));
    });

     return unsubscribe;
  }, []); 
  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividade recente</CardTitle>
        <CardDescription>Últimas 5 ações.</CardDescription>
      </CardHeader>
      <CardContent>
        {atividades.length === 0 ? (
          <p className="text-sm text-muted-foreground">Nada por aqui ainda.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {atividades.map(({ id, message, at }) => (
              <li key={id} className="text-sm">
                <span className="text-xs text-muted-foreground">{at.toLocaleTimeString("pt-BR")}</span>
                <p>{message}</p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { emit } from "@/lib/eventBus";
import { isValidEmail } from "@/lib/validators";

export default function ReservationForm() {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [confirmacao, setConfirmacao] = useState("");

  function handleChange(event) {
    setEmail(event.target.value);
    setErro("");
    setConfirmacao("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    const valor = email.trim();
    if (valor === "") {
      setErro("Digite seu e-mail para continuar.");
      return;
    }
    if (!isValidEmail(valor)) {
      setErro("Digite um e-mail válido, como nome@dominio.com.");
      return;
    }

    setErro("");
    setConfirmacao(`Reserva registrada! Avisaremos ${valor} quando houver livro disponível.`);
    setEmail("");
    emit({ type: "reserva", message: `Reserva enviada para ${valor}` });
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Reservar por e-mail</CardTitle>
        <CardDescription>Entre na fila e receba um aviso quando o livro voltar.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
          <label htmlFor="reserva-email" className="text-sm font-medium">
            Seu e-mail
          </label>
          <Input
            id="reserva-email"
            type="email"
            value={email}
            onChange={handleChange}
            placeholder="nome@dominio.com"
            aria-invalid={erro !== ""}
            aria-describedby={erro ? "reserva-erro" : undefined}
          />
          {erro && (
            <p id="reserva-erro" role="alert" className="text-sm text-destructive">
              {erro}
            </p>
          )}
          {confirmacao && (
            <p role="status" className="text-sm text-teal-700 dark:text-teal-300">
              {confirmacao}
            </p>
          )}
          <Button type="submit" className="focus:ring-2 focus:ring-ring">
            Reservar
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

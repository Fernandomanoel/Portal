import { useEffect, useRef, useState, type FormEvent } from "react";

import { ErroApi } from "@/lib/apiProvas";
import estilos from "./DialogoRapido.module.css";

export interface PedidoDialogo {
  titulo: string;
  texto?: string;
  /** Caixa de texto (renomear). */
  campo?: { rotulo: string; valor: string };
  /** Lista de escolha (mover). */
  escolha?: { rotulo: string; itens: { valor: string; rotulo: string }[] };
  confirmar: string;
  perigo?: boolean;
  aoConfirmar: (valor: string) => Promise<void>;
}

/** Janelinha de confirmação das ações rápidas: renomear, mover, apagar. */
export function DialogoRapido({ pedido, aoFechar }: { pedido: PedidoDialogo; aoFechar: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [valor, definirValor] = useState(pedido.campo?.valor ?? pedido.escolha?.itens[0]?.valor ?? "");
  const [enviando, definirEnviando] = useState(false);
  const [erro, definirErro] = useState<string | null>(null);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  async function enviar(e: FormEvent) {
    e.preventDefault();
    definirEnviando(true);
    definirErro(null);
    try {
      await pedido.aoConfirmar(valor);
      aoFechar();
    } catch (falha) {
      definirErro(falha instanceof ErroApi ? falha.message : "Não foi possível concluir.");
      definirEnviando(false);
    }
  }

  const vazio = (pedido.campo && valor.trim().length < 2) || (pedido.escolha && !valor);

  return (
    <dialog ref={ref} className={estilos.dialogo} onClose={aoFechar} onCancel={aoFechar}>
      <form onSubmit={enviar}>
        <h2 className={estilos.titulo}>{pedido.titulo}</h2>
        {pedido.texto && <p className={estilos.texto}>{pedido.texto}</p>}
        {pedido.campo && (
          <label className={estilos.rotulo}>
            {pedido.campo.rotulo}
            <input autoFocus value={valor} maxLength={80} onChange={(e) => definirValor(e.target.value)} />
          </label>
        )}
        {pedido.escolha && (
          <label className={estilos.rotulo}>
            {pedido.escolha.rotulo}
            <select value={valor} onChange={(e) => definirValor(e.target.value)}>
              {pedido.escolha.itens.map((i) => (
                <option key={i.valor} value={i.valor}>
                  {i.rotulo}
                </option>
              ))}
            </select>
          </label>
        )}
        {erro && (
          <p className={estilos.erro} role="alert">
            {erro}
          </p>
        )}
        <div className={estilos.acoes}>
          <button type="button" className={estilos.cancelar} onClick={() => ref.current?.close()}>
            Cancelar
          </button>
          <button type="submit" className={pedido.perigo ? estilos.perigo : estilos.confirmar} disabled={enviando || Boolean(vazio)}>
            {enviando ? "Aguarde…" : pedido.confirmar}
          </button>
        </div>
      </form>
    </dialog>
  );
}

import { BotaoFala } from "./BotaoFala";

/** Dois botões de som para o mesmo texto: velocidade normal e devagar. */
export function BotoesVelocidade({ texto, normal, devagar }: { texto: string; normal: string; devagar: string }) {
  return (
    <span style={{ display: "inline-flex", gap: "var(--space-1)", flexShrink: 0 }}>
      <BotaoFala texto={texto} rotulo={normal} velocidade={0.9} />
      <BotaoFala texto={texto} rotulo={devagar} velocidade={0.62} />
    </span>
  );
}

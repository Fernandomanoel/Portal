import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEvent as EventoMouse, type ReactNode } from "react";
import { createPortal } from "react-dom";

import { Icone, type NomeIcone } from "@/components/Icone";
import estilos from "./MenuContexto.module.css";

export interface ItemMenu {
  rotulo: string;
  icone: NomeIcone;
  perigo?: boolean;
  /** Linha fina antes do item, para separar grupos. */
  separar?: boolean;
  aoEscolher: () => void;
}

interface Aberto {
  x: number;
  y: number;
  itens: ItemMenu[];
}

function Popover({ aberto, aoFechar }: { aberto: Aberto; aoFechar: () => void }) {
  const caixa = useRef<HTMLDivElement>(null);
  const [posicao, definirPosicao] = useState({ x: aberto.x, y: aberto.y });

  useLayoutEffect(() => {
    const el = caixa.current;
    if (!el) return;
    const { width, height } = el.getBoundingClientRect();
    definirPosicao({
      x: Math.max(8, Math.min(aberto.x, window.innerWidth - width - 8)),
      y: Math.max(8, Math.min(aberto.y, window.innerHeight - height - 8)),
    });
    el.querySelector<HTMLButtonElement>("button")?.focus();
  }, [aberto]);

  useEffect(() => {
    const fora = (e: PointerEvent) => {
      if (!caixa.current?.contains(e.target as Node)) aoFechar();
    };
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") return aoFechar();
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      const botoes = Array.from(caixa.current?.querySelectorAll<HTMLButtonElement>("button") ?? []);
      const i = botoes.indexOf(document.activeElement as HTMLButtonElement);
      botoes[(i + (e.key === "ArrowDown" ? 1 : -1) + botoes.length) % botoes.length]?.focus();
    };
    document.addEventListener("pointerdown", fora, true);
    document.addEventListener("keydown", tecla);
    window.addEventListener("scroll", aoFechar, true);
    window.addEventListener("resize", aoFechar);
    return () => {
      document.removeEventListener("pointerdown", fora, true);
      document.removeEventListener("keydown", tecla);
      window.removeEventListener("scroll", aoFechar, true);
      window.removeEventListener("resize", aoFechar);
    };
  }, [aoFechar]);

  return createPortal(
    <div ref={caixa} className={estilos.menu} role="menu" style={{ left: posicao.x, top: posicao.y }} onContextMenu={(e) => e.preventDefault()}>
      {aberto.itens.map((item) => (
        <div key={item.rotulo} role="none">
          {item.separar && <hr className={estilos.separador} />}
          <button
            type="button"
            role="menuitem"
            className={`${estilos.item} ${item.perigo ? estilos.perigo : ""}`}
            onClick={() => {
              aoFechar();
              item.aoEscolher();
            }}
          >
            <Icone nome={item.icone} tamanho={16} />
            {item.rotulo}
          </button>
        </div>
      ))}
    </div>,
    document.body,
  );
}

/** Menu de atalhos: abre com o botão direito do mouse ou com o botão «⋯» da linha. */
export function useMenuContexto() {
  const [aberto, definirAberto] = useState<Aberto | null>(null);
  const fechar = useCallback(() => definirAberto(null), []);

  const noPonto = (itens: ItemMenu[]) => (e: EventoMouse) => {
    e.preventDefault();
    definirAberto({ x: e.clientX, y: e.clientY, itens });
  };
  const noBotao = (itens: ItemMenu[]) => (e: EventoMouse<HTMLElement>) => {
    e.stopPropagation();
    const r = e.currentTarget.getBoundingClientRect();
    definirAberto({ x: r.right - 200, y: r.bottom + 4, itens });
  };

  const menu: ReactNode = aberto ? <Popover aberto={aberto} aoFechar={fechar} /> : null;
  return { menu, noPonto, noBotao };
}

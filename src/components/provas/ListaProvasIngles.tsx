import type { CSSProperties } from "react";
import { Link } from "react-router-dom";

import { Icone } from "@/components/Icone";
import { fundoDoTema } from "@/lib/temaProva";
import { rotas } from "@/lib/rotas";
import type { ProvaIngles } from "@/types/ingles";
import estilos from "./ListaProvasIngles.module.css";

/** Provas de Inglês como cartões: cada um já mostra o fundo pastel que a prova tem quando abre. */
export function ListaProvasIngles({ provas }: { provas: ProvaIngles[] }) {
  return (
    <ul className={estilos.grade}>
      {provas.map((prova) => {
        const tema = prova.tema;
        const estilo = tema ? ({ "--destaque": tema.destaque, backgroundImage: fundoDoTema(tema) } as CSSProperties) : undefined;
        const [titulo, subtitulo] = prova.rotulo.split(" · ");
        return (
          <li key={prova.caminho}>
            <Link to={rotas.quiz("ingles", prova.caminho)} className={estilos.cartao} style={tema ? ({ "--destaque": tema.destaque } as CSSProperties) : undefined}>
              <span className={estilos.capa} style={estilo}>
                <span className={estilos.numero}>{prova.numero ?? ""}</span>
              </span>
              <span className={estilos.corpo}>
                <strong className={estilos.titulo}>{titulo}</strong>
                <span className={estilos.meta}>
                  {subtitulo ? `${subtitulo} · ` : ""}
                  {prova.tamanho}
                </span>
                <span className={estilos.acao}>
                  Fazer prova
                  <Icone nome="seta-direita" tamanho={16} />
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

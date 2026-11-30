import type { BlocoDoTipo } from "@/types/aulaIngles";
import estilos from "./VideoYoutube.module.css";

export function VideoYoutube({ bloco }: { bloco: BlocoDoTipo<"video-youtube"> }) {
  return (
    <figure className={estilos.figura}>
      <div className={estilos.moldura}>
        <iframe
          className={estilos.player}
          src={`https://www.youtube-nocookie.com/embed/${bloco.id}`}
          title={bloco.titulo}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      {bloco.fonte && <figcaption className={estilos.fonte}>{bloco.fonte}</figcaption>}
    </figure>
  );
}

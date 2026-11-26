import {
  coresDiurnas,
  coresNoturnas,
  criarPapeis,
  type Paleta,
  type Papeis,
} from './cores';
import { criarTipografia, type Tipografia } from './tipografia';

export type Tema = {
  isDark: boolean;
  cores: Paleta;
  papeis: Papeis;
  tipografia: Tipografia;
};

function montar(isDark: boolean, cores: Paleta): Tema {
  return { isDark, cores, papeis: criarPapeis(cores), tipografia: criarTipografia(cores) };
}

// Os dois temas são construídos uma única vez, no carregamento do módulo.
// Assim `getTema` devolve sempre a MESMA referência para um dado `isDark`, o que
// permite usar o tema como chave de cache de estilos e em `useMemo`.
const DIURNO = montar(false, coresDiurnas);
const NOTURNO = montar(true, coresNoturnas);

export function getTema(isDark: boolean): Tema {
  return isDark ? NOTURNO : DIURNO;
}

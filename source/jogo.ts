export const GRUPOS: Record<string, string[]> = {
  "1": ["A","B","C","D","E"],
  "2": ["F","G","H","I","J"],
  "3": ["K","L","M","N","O"],
  "4": ["P","Q","R","S","T"],
  "5": ["U","V","W","X","Y"],
  "6": ["Z"]
};

export const LETRA_PARA_GRUPO: Record<string, string> = Object.create(null);

for (const [g, letras] of Object.entries(GRUPOS)) {
  for (const l of letras) {
    LETRA_PARA_GRUPO[l] = g;
  }
}

export const BANCO_PALAVRAS: string[] = [
  "SELA","SELO","SULA","SAIA","SUOR",
  "BILI","BOTA","PAPA","PENA","PESO",
  "KIWI","LIMA","MOLA","NOME","PENA",
  "BELA","FADA","FILO","FOTO","FALA",
  "CASA","MESA","RATO","RETA","LAGO",
  "FACA","FACE","FILA","FATO","FALA",
  "BOLA","DEDO","HORA","GATO","PATO",
  "RODA","SALA","TETO","VIDA","FITA",
  "CAMA","FOGO","GELO","LUVA","DADO",
  "PELE","CENA","DUNA","HINO","JATO",
  "LEAO","MEDO","NOVA","PARA","SINA",
  "XUXA","XUXU","XIXI","XAXA","XIXO",
  "UNIR","VOGA","XODO","ZERO","AMOR"
];

export function gerarPalavras(grupos: string[]): string[] {
  const resultado: string[] = [];

  const letras1 = GRUPOS[grupos[0]];
  const letras2 = GRUPOS[grupos[1]];
  const letras3 = GRUPOS[grupos[2]];
  const letras4 = GRUPOS[grupos[3]];

  for (const l1 of letras1) {
    for (const l2 of letras2) {
      for (const l3 of letras3) {
        for (const l4 of letras4) {
          resultado.push(l1 + l2 + l3 + l4);
        }
      }
    }
  }

  return resultado;
}


export function gerarPalavrasReais(grupos: string[]): string[] {
  const combinacoes = gerarPalavras(grupos);

  return combinacoes.filter(p => BANCO_PALAVRAS.includes(p));
}
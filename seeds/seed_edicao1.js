const fs = require("fs");
const path = require("path");

function write(week, title, subtitle, md){
  const base = path.join(__dirname, "..", "content", "edicoes", "1");
  if (!fs.existsSync(base)) fs.mkdirSync(base, { recursive: true });

  fs.writeFileSync(path.join(base, `semana_${week}.md`), md, "utf-8");

  const meta = {
    title,
    subtitle,
    coverImage: "",
    altText: "",
    updatedAt: new Date().toISOString()
  };
  fs.writeFileSync(path.join(base, `semana_${week}.json`), JSON.stringify(meta, null, 2), "utf-8");
}

write(1,"Semana 1 — Ideia, abertura e a primeira taça","Uma revista de amigos, feita com tempo, conversa e uma boa taça.",
`Somos quatro — Alcides, Mafra, Leandro e Marcelo.  
E não estamos aqui pra parecer. Estamos aqui pra lembrar.

Esta revista nasce como as coisas boas sempre nasceram:  
**na mesa, com calma, com gente de verdade.**

## A taça: Cocodrilo Black
O **Cocodrilo Black** entrou em cena sem alarde.  
Na taça, estrutura e equilíbrio. Nada exagerado. Nada inventado.  
A prova final não é a nota — é a mesa.

Na comida, a conversa fechou: **carne gordurosa** e **molho trufado**.  
A gordura pede vinho com coluna. A trufa pede respeito.  
E ali, entre risos e silêncio bom, ele se sustentou.

> Preço que faz sentido. Memória que fica.
`);

write(2,"Semana 2 — A estrada que vira história","Quando a conversa atravessa a madrugada, o quilômetro vira memória.",
`Viagem não é só destino. É o que acontece **no meio**.

Tem um ponto em que o carro deixa de ser carro e vira sala de estar:  
alguém puxa assunto, alguém lembra de um caso antigo, alguém ri de um detalhe pequeno.

## Companhias e mesa farta
A estrada juntou gente.  
E quando juntou gente, juntou também mesa: pão, carne, conversa e aquela sensação de “isso aqui vai ficar”.

Novos amigos não chegam anunciando.  
Eles chegam aos poucos: uma cadeira puxada, um brinde feito sem discurso,  
e pronto — já fazem parte.
`);

write(3,"Semana 3 — Curadoria & Harmonizações","Gordura e trufa: intensidade que conversa.",
`A harmonização aqui não é teoria. É prática.

### Base da edição
- **Carne gordurosa**: pede estrutura, tanino firme e fruta escura.
- **Molho trufado**: pede elegância. Nada que grite.

## Variações honestas
- Troque a trufa por **cogumelos na manteiga**: mantém o clima e funciona.
- Se a carne for mais seca, o vinho pode ser mais macio.
- Se a carne vier bem suculenta, vinho com mais coluna segura o baile.

> Curadoria boa é aquela que não te obriga a concordar — só te guia com honestidade.
`);

write(4,"Semana 4 — Conversa & Memórias","Bastidores, trechos e o que não cabe em ficha técnica.",
`Tem coisa que só aparece quando o vinho já está no fim e ninguém está com pressa.

Aqui entram os bastidores:  
um comentário atravessado, uma risada fora de hora, um silêncio confortável.

## Trechos (para áudio transcrito)
- “O melhor vinho é o que encontra a comida certa… e a companhia certa.”  
- “Estrada boa é a que dá história, não só chegada.”

**Fotos desta semana (reais):**
- 1 foto da mesa (plano geral)
- 1 foto de mãos servindo (com consentimento)
`);
console.log("✅ Seed Edição 1 criada.");

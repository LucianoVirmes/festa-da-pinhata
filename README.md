# Festa da Pinhata

Demonstração educativa de como funcionam os jogos de caça-níquel online e de como quem controla o sistema conseguiria alterar os parâmetros de vitória e derrota.

**Os créditos são fictícios.** Não há depósito, saque, cadastro nem prêmio em dinheiro. O jogo, a arte e o nome são originais, sem ligação com nenhuma empresa de jogos ou casa de apostas.

## O que dá para ver

- **O jogo:** grade 5x3, 20 linhas, cascatas, curingas, rodadas grátis e multiplicadores.
- **O painel de controle:** fica logo abaixo do jogo e permite escolher o resultado dos próximos giros ou mudar as taxas.
- **A sessão:** quanto foi apostado, quanto voltou e o retorno real.

## Como testar a manipulação

1. Abra a página e dê alguns giros com o painel desligado. Os resultados são sorteados.
2. Marque **Controlar os resultados**.
3. Monte uma fila, por exemplo: Derrota, Derrota, Prêmio grande.
4. Gire e veja os resultados saírem na ordem escolhida.
5. Com a fila vazia, mude a chance de vitória, o retorno e a chance de bônus.

Enquanto o controle está ligado, o topo da página mostra "Resultado manipulado".

## O que isso mostra

- **O resultado é decidido antes da animação.** Os símbolos caindo apenas mostram algo que o programa já calculou.
- **A manipulação não aparece na tela.** Um giro sorteado e um giro escolhido têm a mesma aparência. Aqui existe um aviso porque esta é uma demonstração.
- **Ver alguém ganhar não prova nada.** Um vídeo ou uma conta de demonstração pode estar configurado para ganhar sempre.
- **Mesmo sem manipulação, a casa tem vantagem.** Com o painel desligado, o retorno medido em 20 milhões de giros simulados foi de cerca de 95%. Em média, de cada 100 créditos apostados, voltam 95.

## Onde os parâmetros ficam no código

Tudo está em [`index.html`](index.html), no bloco `<script id="engine">`:

| Parte | O que controla |
| --- | --- |
| `E.pay` | Valor pago por símbolo |
| `E.w` | Frequência de cada símbolo |
| `E.pS` | Chance de cair uma pinhata, que abre o bônus |
| `E.pG` | Chance de moldura dourada, que vira curinga |
| `E.pM` e `E.mults` | Chance e valor dos multiplicadores |
| `E.spin` | Giro sorteado |
| `E.force` | Giro com resultado escolhido |
| `E.choose` | Aplica a fila e as taxas do painel |

## Limites desta demonstração

Ela mostra o que é tecnicamente possível para quem controla o programa. Não prova que um jogo ou uma plataforma específica faça isso. Jogos licenciados costumam passar por testes de laboratórios independentes, mas o jogador não consegue conferir o sorteio só olhando a tela.

## Rodar no computador

```bash
python3 -m http.server 8137 --bind 127.0.0.1
```

Depois, abra http://127.0.0.1:8137/.

## Instalar no celular

A página é um PWA. Abra https://lucianovirmes.github.io/festa-da-pinhata/ e:

- **Android:** no Chrome, menu de três pontos e "Instalar app" ou "Adicionar à tela inicial".
- **iPhone:** no Safari, Compartilhar e "Adicionar à Tela de Início".

Depois da primeira abertura com internet, o jogo também abre sem conexão.

## Visitas, apoio e publicidade

O bloco `SITE`, em `index.html`, ativa a contagem de visitas pelo GoatCounter, um apoio por Pix ou link e um espaço identificado como "Publicidade". A contagem de visitas está ligada; o apoio e a publicidade estão desligados. Se você copiar o projeto, troque ou apague o código em `goatcounter`. Este projeto não aceita anúncio nem link de afiliado de casa de aposta.

## Precisa de ajuda?

Se o jogo deixou de ser diversão para você ou para alguém próximo, o CVV atende de graça, 24 horas, pelo telefone 188 e em [cvv.org.br](https://cvv.org.br). O SUS também oferece atendimento em saúde mental nas unidades básicas e nos CAPS.

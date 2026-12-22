# ⚡ Lei Seca TRT 23 — TJAA & AJAJ

Link web leve e 100% focado em **Lei Seca, Súmulas e OJs oficiais** para o concurso do **TRT da 23ª Região (TJAA + AJAJ)** — pensado para usar no celular e no PC sem burocracia, com **Radar Diário automático** consultando exclusivamente portais oficiais (`.gov.br` e `.jus.br`).

## Regras do Projeto
- **100% Fontes Oficiais:** Planalto (`planalto.gov.br`), TST (`tst.jus.br`), TRT-23 (`portal.trt23.jus.br`), STF (`portal.stf.jus.br`) e STJ (`stj.jus.br`). Zero sites aleatórios e nada inventado.
- **Treine só o que você já leu:** todas as matérias do edital (Constitucional, Trabalho/CLT, Processo do Trabalho, Administrativo, Civil/CPC e Súmulas/OJs) começam pendentes — você marca `✓ Já li` conforme conclui cada meta do seu plano.
- **Revisão cirúrgica dos Erros do TEC (`➕ Erros TEC`):** errou uma questão no TEC? Abra a fonte oficial pelos atalhos diretos, cole o artigo/Súmula/OJ literal e treine exatamente aquele dispositivo em Certo ou Errado.
- **Radar Diário Automático (`📡 Radar`):** todo dia às 07h (horário de Brasília), o workflow `.github/workflows/daily-radar.yml` executa `scripts/check_updates.py` nos portais oficiais para alertar alterações legislativas e jurisprudenciais.

---

## Como colocar no ar como um LINK gratuito para usar no celular (3 minutos)

1. Crie uma conta gratuita no [GitHub](https://github.com) (se ainda não tiver) e crie um repositório novo chamado `lei-seca-trt23` (**Público**).
2. Envie os arquivos desta pasta para o repositório na branch `main`.
3. No repositório no GitHub, vá em **Settings → Pages → Build and deployment → Source** e escolha **GitHub Actions**.
4. Vá em **Settings → Actions → General → Workflow permissions** e marque **Read and write permissions** (para o robô salvar o Radar Diário automaticamente).
5. Pronto! Em cerca de 1 minuto o GitHub gera o seu link fixo:
   `https://SEU-USUARIO.github.io/lei-seca-trt23/`
   - Abra esse link no **celular** e toque em **Adicionar à tela inicial** para ficar igual a um aplicativo!
   - Todo dia às **07h**, o robô checa automaticamente Planalto, TST, TRT-23, STF e STJ e atualiza a aba **📡 Radar** no seu link.

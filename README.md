# Agência de viagens Mikael — SPA com React Router

**Aluno:** Mikael Henrik Levi  
**RA:** 26177895  

Aplicação Single Page Application (SPA) desenvolvida em React com React Router para gerenciamento de pacotes de viagem, personalizada conforme os parâmetros gerados a partir do RA.

---

## Meus parâmetros

Dígitos utilizados do RA: `2 6 1 7 7 8 9 5`

| Parâmetro | Cálculo | Resultado |
| :--- | :--- | :--- |
| **A** | Dois últimos dígitos = `95`; `95 ÷ 20 = 4`, resto **15** | Agência de viagens (slug: `pacotes`) |
| **B** | Antepenúltimo dígito = **8** | Campo principal (`Destino`) com no máximo 30 caracteres e contador visível (`ex.: 12/30`) |
| **C** | `2+6+1+7+7+8+9+5 = 45`; `45 ÷ 6 = 7`, resto **3** | Visualização agrupada pelo campo de seleção (`Transporte`) |
| **D** | Quarto dígito do final = `7`; `7 ÷ 4 = 1`, resto **3** | Navbar no topo com nome do sistema à esquerda, links à direita e contador de registros ao lado do link da visualização |
| **Cor** | Três últimos dígitos = `895`; `895 ÷ 360 = 2`, resto **175** | `hsl(175, 60%, 35%)` (`#248f86`) |

---

## Como rodar o projeto

```bash
# 1. Clone o repositório
git clone [https://github.com/MikaelLevi/router-26177895.git](https://github.com/SEU_USUARIO/router-26177895.git)

# 2. Acesse a pasta do projeto
cd router-26177895

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
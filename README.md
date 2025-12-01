# Conecta Acop MVP

## 🌟 Visão Geral e Proposta de Valor

O **Conecta Acop** é uma plataforma digital inovadora, concebida para ser a experiência digital completa e unificada da cidade de Acopiara, Ceará. O projeto surge da necessidade de centralizar informações locais que, atualmente, se encontram dispersas em múltiplas fontes, como redes sociais, sites governamentais e aplicativos de mapas genéricos.

Nossa proposta de valor central é entregar uma forma **moderna, interativa e acessível** de explorar Acopiara, baseada na **integração de dados geográficos, culturais e de eventos** em um único ambiente.

> "A Conecta Acop entrega uma forma moderna, interativa e acessível de explorar Acopiara, reunindo mapa 3D, eventos e história em um só lugar."

---

## 🚀 Tecnologias e Programas Utilizados

O projeto é dividido em duas partes principais: **Client** (Frontend) e **Server** (Backend).

### Frontend (Interface do Usuário)
Desenvolvido com foco em performance e estética moderna.
*   **[React 19](https://react.dev/ )**: Biblioteca JavaScript para construção de interfaces de usuário.
*   **[Vite](https://vitejs.dev/ )**: Ferramenta de build rápida e servidor de desenvolvimento.
*   **[Tailwind CSS 4](https://tailwindcss.com/ )**: Framework CSS utility-first para estilização ágil e responsiva.
*   **[React Router DOM 7](https://reactrouter.com/ )**: Biblioteca para gerenciamento de rotas e navegação entre páginas.
*   **[Leaflet](https://leafletjs.com/ ) & [React-Leaflet](https://react-leaflet.js.org/ )**: Bibliotecas para renderização de mapas interativos.
*   **[Lucide React](https://lucide.dev/ )**: Coleção de ícones vetoriais modernos e leves.

### Backend (Servidor e API)
Responsável por gerenciar dados e requisições.
*   **[Node.js](https://nodejs.org/ )**: Ambiente de execução JavaScript no lado do servidor.
*   **[Express 5](https://expressjs.com/ )**: Framework web minimalista para criação de APIs robustas.
*   **[SQLite3](https://www.sqlite.org/ )**: Banco de dados relacional leve e eficiente, ideal para MVPs e aplicações embarcadas.
*   **CORS**: Middleware para habilitar o compartilhamento de recursos entre origens diferentes (Frontend x Backend).

---

## ⚙️ Funcionalidades do Site (MVP Atual)

1.  **Mapa Interativo (Home)**:
    *   Visualização estilo Google Maps.
    *   Funcionalidades de zoom e marcadores de locais importantes.
    *   Interface limpa e intuitiva.

2.  **Sistema de Eventos**:
    *   **Listagem de Eventos**: Visualização dos próximos eventos da cidade.
    *   **Detalhes do Evento**: Página dedicada com informações completas sobre cada evento.

3.  **História de Acopiara**:
    *   Seção educativa com textos e informações sobre a fundação e evolução da cidade.

4.  **Autenticação e Usuários**:
    *   **Login**: Tela de acesso com ilustração temática.
    *   **Cadastro (Signup)**: Formulário de registro para novos usuários.

5.  **Interface Moderna**:
    *   Design responsivo (adaptável a celulares e computadores).
    *   Barra de navegação lateral com ícones intuitivos.
    *   Identidade visual com paleta de cores personalizada (Branco, Azul, Verde).

---

## 🚀 Visão de Futuro e Roadmap

A Conecta Acop aspira a se tornar a **plataforma digital de referência** sobre Acopiara, transcendendo a função de um simples mapa para se estabelecer como o portal oficial de exploração visual da cidade.

### Objetivos de Longo Prazo
*   **Referência Regional:** Expandir o modelo de sucesso para outras cidades da região.
*   **Portal Oficial:** Ser reconhecida como a fonte primária e mais confiável de informações sobre a cidade.
*   **Apoio ao Desenvolvimento:** Contribuir ativamente para o fomento do turismo, da cultura e do comércio local.

### Próximas Funcionalidades (Roadmap)

O desenvolvimento futuro da plataforma incluirá a integração de tecnologias avançadas para enriquecer a experiência do usuário:

| Módulo | Funcionalidades a Implementar |
| :--- | :--- |
| **Mapa Interativo (Core)** | **Mapa 3D** (substituindo o Leaflet), Rotas Otimizadas (incluindo transporte público e histórico). |
| **Conteúdo** | Pontos Turísticos Detalhados (fichas multimídia), Notícias Locais Integradas. |
| **Comércio Local** | Módulo de Diretório de empresas com geolocalização e perfis detalhados. |
| **Inovação** | **Realidade Aumentada (RA)** para sobrepor informações históricas ou promocionais ao ambiente físico. |

---

## 📦 Como Executar o Projeto

Para rodar o projeto em sua máquina local, siga os passos abaixo:

### Pré-requisitos
*   Ter o **Node.js** instalado no computador.

### 1. Iniciar o Servidor (Backend)
Abra um terminal na pasta raiz do projeto e execute:

```bash
cd server
npm install   # Instala as dependências (apenas na primeira vez)
node index.js # Inicia o servidor


Iniciar o Site (Frontend)
Abra um novo terminal (mantenha o anterior rodando) e execute:
Bash
cd client
npm install   # Instala as dependências (apenas na primeira vez)
npm run dev   # Inicia o site em modo de desenvolvimento
Após isso, o site estará acessível no link fornecido pelo terminal (geralmente http://localhost:5173 ).
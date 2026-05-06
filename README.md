# Monitra

Monitra é uma plataforma SaaS multi-tenant para monitoramento de APIs e serviços.

O sistema permite acompanhar o status das APIs, identificar incidentes, visualizar métricas de desempenho e gerenciar organizações e usuários em um ambiente corporativo moderno.

## Funcionalidades

* Monitoramento de APIs
* Dashboard com métricas em tempo real
* Controle de incidentes
* Monitoramento de tempo de resposta
* Controle de usuários e permissões
* Arquitetura multi-tenant
* Planos de assinatura
* Fluxo de login e seleção de organização
* Interface moderna estilo SaaS

## Perfis de acesso

### SUPER_ADMIN

Responsável pela administração global da plataforma.

Pode:

* Gerenciar organizações
* Criar administradores
* Visualizar métricas globais

Não pertence a nenhuma organização.

---

### ADMIN

Administrador de uma organização.

Pode:

* Gerenciar APIs monitoradas
* Gerenciar usuários
* Configurar notificações
* Visualizar dashboards e incidentes

---

### USER

Usuário operacional.

Pode:

* Visualizar dashboards
* Consultar APIs monitoradas
* Acompanhar incidentes

## Tecnologias

### Frontend

* Angular
* Tailwind CSS
* TypeScript
* Angular Signals

### Backend (futuro)

* Spring Boot
* PostgreSQL
* JWT Authentication

## Arquitetura

O projeto foi estruturado para ser escalável e preparado para integração futura com backend real.

Principais conceitos:

* Multi-tenancy
* Controle de permissões
* DTOs separados dos models
* Mappers
* Services mockados
* Estrutura enterprise

## Objetivo

O objetivo do Monitra é ser uma plataforma moderna de observabilidade e monitoramento, com foco em:

* estabilidade
* organização
* escalabilidade
* experiência SaaS profissional

## Status do projeto

Atualmente o projeto está em desenvolvimento do frontend MVP, utilizando dados mockados e arquitetura preparada para futura integração com backend real.

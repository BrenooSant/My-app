# App de quadras

Aplicativo de reserva de quadras esportivas em React Native.

- Busca de quadras por nome
- Calendário da semana e horários livres de cada quadra
- Confirmação da reserva em modal
- Lista de agendamentos com filtro, e perfil do usuário
- Login e cadastro, com a sessão guardada no aparelho

## Stack

React Native 0.81, Expo 54, Expo Router, TypeScript, NativeWind e Supabase.

## Estrutura

```
app/          telas e rotas (Expo Router)
components/   calendário, seletor de quadra, horários e modais
contexts/     sessão do usuário
lib/          cliente do Supabase
```

## Rodar

```bash
npm install
npx expo start
```

Crie um `.env` com `EXPO_PUBLIC_SUPABASE_URL` e `EXPO_PUBLIC_SUPABASE_ANON_KEY`.

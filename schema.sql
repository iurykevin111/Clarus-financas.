-- Clarus Finance — Schema PostgreSQL para Supabase (com Row Level Security)
-- Cole este código no SQL Editor do seu projeto gratuito no Supabase e clique em "Run".

create extension if not exists "pgcrypto";

create table if not exists public.banks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  provider_item_id text, -- ID retornado pela Pluggy (Open Finance)
  bank_code text not null,
  name text not null,
  account_label text,
  color text default '#10B981',
  balance numeric(14,2) default 0,
  credit_limit numeric(14,2) default 0,
  used_limit numeric(14,2) default 0,
  active boolean default true,
  last_sync timestamptz default now(),
  created_at timestamptz default now()
);

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  bank_id uuid references public.banks(id) on delete set null,
  date date not null,
  description text not null,
  category text not null default 'Outros',
  type text not null check (type in ('entrada', 'saida')),
  amount numeric(14,2) not null check (amount >= 0),
  status text not null default 'Confirmado',
  recurring boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.debts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  bank_id uuid references public.banks(id) on delete set null,
  kind text not null check (kind in ('parcela', 'divida')),
  title text not null,
  monthly_amount numeric(14,2) not null,
  current_installment int not null default 0,
  total_installments int not null default 1,
  interest_rate numeric(6,3) default 0,
  due_date text default 'Dia 15',
  category text default 'Outros',
  created_at timestamptz default now()
);

create table if not exists public.portfolio_assets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  bank_id uuid references public.banks(id) on delete set null,
  ticker text not null,
  name text not null,
  asset_class text not null,
  value numeric(14,2) not null default 0,
  return_pct numeric(8,2) default 0,
  yield_monthly numeric(14,2) default 0,
  created_at timestamptz default now()
);

create table if not exists public.goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  category text default 'Compra',
  icon text default 'target',
  target_amount numeric(14,2) not null,
  current_amount numeric(14,2) not null default 0,
  target_date date not null,
  note text,
  created_at timestamptz default now()
);

-- Ativa Row Level Security (cada usuário vê apenas os próprios dados)
alter table public.banks enable row level security;
alter table public.transactions enable row level security;
alter table public.debts enable row level security;
alter table public.portfolio_assets enable row level security;
alter table public.goals enable row level security;

create policy "users manage own banks" on public.banks for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users manage own transactions" on public.transactions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users manage own debts" on public.debts for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users manage own portfolio" on public.portfolio_assets for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "users manage own goals" on public.goals for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

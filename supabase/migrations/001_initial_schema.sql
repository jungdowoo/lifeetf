create extension if not exists "pgcrypto";

create table assets (
  id uuid primary key default gen_random_uuid(),
  symbol text not null unique,
  name text not null,
  country text not null check (country in ('US', 'KR')),
  currency text not null check (currency in ('USD', 'KRW')),
  asset_type text not null check (asset_type in ('ETF', 'STOCK', 'REIT')),
  category text not null,
  exchange text not null,
  dividend_frequency text not null,
  description text not null default '',
  risk_tag text not null default '',
  popularity_rank integer not null,
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table daily_prices (
  asset_id uuid not null references assets(id) on delete cascade,
  price_date date not null,
  close_price numeric(18, 6) not null check (close_price >= 0),
  adjusted_close numeric(18, 6) check (adjusted_close >= 0),
  currency text not null check (currency in ('USD', 'KRW')),
  source text not null,
  fetched_at timestamptz not null default now(),
  unique(asset_id, price_date)
);

create table dividend_events (
  id uuid primary key default gen_random_uuid(),
  asset_id uuid not null references assets(id) on delete cascade,
  ex_dividend_date date not null,
  payment_date date,
  dividend_amount numeric(18, 6) not null check (dividend_amount >= 0),
  currency text not null check (currency in ('USD', 'KRW')),
  source text not null,
  fetched_at timestamptz not null default now()
);

create table exchange_rates (
  rate_date date not null,
  base_currency text not null,
  quote_currency text not null,
  rate numeric(18, 6) not null check (rate > 0),
  source text not null,
  fetched_at timestamptz not null default now(),
  primary key(rate_date, base_currency, quote_currency)
);

create table asset_metrics (
  asset_id uuid primary key references assets(id) on delete cascade,
  latest_price numeric(18, 6) not null check (latest_price >= 0),
  latest_price_krw numeric(18, 2) not null check (latest_price_krw >= 0),
  annual_dividend_ttm numeric(18, 6) not null check (annual_dividend_ttm >= 0),
  annual_dividend_ttm_krw numeric(18, 2) not null check (annual_dividend_ttm_krw >= 0),
  dividend_yield_ttm numeric(12, 8) not null check (dividend_yield_ttm >= 0),
  monthly_average_dividend_per_share numeric(18, 6) not null check (monthly_average_dividend_per_share >= 0),
  updated_at timestamptz not null default now()
);

create table life_goals (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  emoji text not null,
  monthly_target_amount integer not null check (monthly_target_amount > 0),
  description text not null,
  display_order integer not null,
  is_active boolean not null default true
);

create table goal_asset_snapshots (
  goal_id uuid not null references life_goals(id) on delete cascade,
  asset_id uuid not null references assets(id) on delete cascade,
  required_investment numeric(18, 2) not null check (required_investment >= 0),
  monthly_investment_300k_months integer,
  monthly_investment_500k_months integer,
  calculation_basis_date date not null,
  updated_at timestamptz not null default now(),
  primary key(goal_id, asset_id)
);

create table sync_logs (
  id uuid primary key default gen_random_uuid(),
  sync_type text not null,
  provider text not null,
  status text not null check (status in ('success', 'failed', 'partial')),
  message text,
  started_at timestamptz not null default now(),
  finished_at timestamptz
);

create index assets_country_rank_idx on assets(country, popularity_rank);
create index assets_active_idx on assets(is_active);
create index daily_prices_asset_date_idx on daily_prices(asset_id, price_date desc);
create index dividend_events_asset_ex_date_idx on dividend_events(asset_id, ex_dividend_date desc);

  -- ============================================================================
  -- バジガク (bajigaku-hs) — 管理画面ログイン用 admins テーブル
  -- Supabase の SQL Editor (https://supabase.com/dashboard/project/_/sql/new) に
  -- 貼り付けて実行してください。
  --
  -- 管理者アカウントは `npm run seed:admin`（`npm run dev` 時にも自動実行）で
  -- .env.local の ADMIN_EMAIL / ADMIN_PASSWORD から登録・更新されます。
  -- パスワードは scrypt でハッシュ化して保存するため、平文はここに書きません。
  -- ============================================================================

  create extension if not exists pgcrypto;

  create table if not exists public.admins (
    id uuid primary key default gen_random_uuid(),
    email text not null unique,
    password_hash text not null,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
  );

  drop trigger if exists admins_set_updated_at on public.admins;
  create trigger admins_set_updated_at
    before update on public.admins
    for each row execute function public.set_updated_at();

  -- RLS を有効にし、ポリシーは作らない（anon / authenticated からは一切読めない）。
  -- ログイン API は service_role キー経由でのみアクセスします。
  alter table public.admins enable row level security;

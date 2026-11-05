// Upserts the admin account from ADMIN_EMAIL / ADMIN_PASSWORD into the Supabase `admins` table.
// Runs automatically before `npm run dev`; run manually with `npm run seed:admin`.
// Never fails the calling script: a missing table or env var only prints a warning.
import { createClient } from "@supabase/supabase-js";
import { hashPassword } from "../lib/password.ts";

const {
  NEXT_PUBLIC_SUPABASE_URL: url,
  SUPABASE_SERVICE_ROLE_KEY: serviceKey,
  ADMIN_EMAIL: rawEmail,
  ADMIN_PASSWORD: password,
} = process.env;

function warn(message) {
  console.warn(`[seed:admin] ${message}`);
}

async function main() {
  if (!url || !serviceKey) {
    warn("NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY が未設定のためスキップしました。");
    return;
  }
  if (!rawEmail || !password) {
    warn("ADMIN_EMAIL / ADMIN_PASSWORD が未設定のためスキップしました。");
    return;
  }

  const email = rawEmail.trim().toLowerCase();
  const supabase = createClient(url, serviceKey, { auth: { persistSession: false } });
  const { error } = await supabase
    .from("admins")
    .upsert({ email, password_hash: hashPassword(password) }, { onConflict: "email" });

  if (error) {
    warn(`管理者の登録に失敗しました: ${error.message}`);
    warn("supabase/migrations/0002_admins.sql を Supabase の SQL Editor で実行済みか確認してください。");
    return;
  }
  console.log(`[seed:admin] 管理者 ${email} を登録・更新しました。`);
}

main().catch((err) => warn(`予期しないエラー: ${err?.message ?? err}`));

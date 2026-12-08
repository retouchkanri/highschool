import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Section, SectionTitle } from "@/components/Section";
import { FadeUp, Stagger, StaggerItem } from "@/components/motion";
import CTABand from "@/components/CTABand";
import Accordion from "@/components/Accordion";
import { faqs } from "@/lib/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/admissions" },
  title: {
    absolute: "馬の学校／学費で比較！馬の高校の入学・学費・募集要項｜馬の学校 比較",
  },
  description:
    "馬の高校・東関東馬事高等学院の募集要項。入学資格、学費、寮生活、出願方法などをご案内。乗馬未経験からでも馬を学び、馬業界への進路を目指せる全寮制の馬の高校です。関東・関西で人気の馬事学院では、引退馬支援団体Retouchとの連携で120頭を超える馬たちが在籍しています。",
  keywords: [
    "JRA",
    "競馬学校",
    "騎手",
    "厩務員",
    "合格",
    "中学校",
    "千葉",
    "馬の高校 学費",
    "馬の学校 学費",
    "乗馬高校 学費",
    "馬の高校 入学",
    "馬の学校 募集",
  ],
};

/* ── 入学までの流れ（6ステップ） ───────────────────── */
const flowSteps: {
  no: string;
  title: string;
  desc: string;
  link: { label: string; href: string; external?: boolean };
}[] = [
  {
    no: "01",
    title: "資料請求",
    desc: "学校案内・募集要項を無料でお届けします。学校の特色や学習内容、進路実績など、バジガクでの3年間を知ることから始めましょう。",
    link: { label: "資料請求フォームへ", href: site.forms.shiryo, external: true },
  },
  {
    no: "02",
    title: "学校見学・オープンキャンパス",
    desc: "校舎・厩舎・学生寮の見学を通じて、馬と共に過ごす高校生活を体感してください。JR東京駅からの無料送迎もご利用いただけます。（完全予約制）",
    link: { label: "学校見学の詳細へ", href: "/opencampus" },
  },
  {
    no: "03",
    title: "出願",
    desc: "入校申込書（願書）を郵送、またはWeb出願フォームからご提出ください。出願にあたっての費用は一切かかりません。",
    link: { label: "募集要項を確認する", href: "#boshu" },
  },
  {
    no: "04",
    title: "入学選考（書類・面談）",
    desc: "願書の到着順に随時選考を行います。学力試験はありません。これまでの成績よりも、これからの学ぶ意欲や挑戦する気持ちを大切にします。",
    link: { label: "選考方法を確認する", href: "#boshu" },
  },
  {
    no: "05",
    title: "合格通知（約1週間）",
    desc: "出願から約1週間を目安に、選考結果を郵送にてお知らせします。合格された方には、入学手続きに関するご案内を同封します。",
    link: { label: "合格後の手続きへ", href: "#tetsuzuki" },
  },
  {
    no: "06",
    title: "入学手続き",
    desc: "入学金の納付をもって入学が確定します。学費の納付や入学準備を進め、新しい高校生活のスタートを迎えましょう。",
    link: { label: "手続きの詳細へ", href: "#tetsuzuki" },
  },
];

/* ── 募集要項（定義テーブル） ─────────────────────── */
const boshuRows: { label: string; value: ReactNode }[] = [
  {
    label: "募集対象",
    value:
      "令和9年4月入学希望者。一般高校乗馬コースまたは騎手受験特別コースを入学時に選択します。なお、競走馬厩務員コースは2年次10月以降の選択となります。",
  },
  {
    label: "募集人数",
    value: "20名程度（定員に達し次第、募集を締め切ります）",
  },
  {
    label: "出願資格",
    value: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li>入学時点で中学校卒業以上、18歳以下の方。</li>
        <li>騎乗や馬の飼養管理を行ううえで支障のない健康状態であること。</li>
        <li>
          騎手受験特別コースは体重45kg以下、その他のコースは65kg以下であること。
        </li>
      </ul>
    ),
  },
  {
    label: "出願締切",
    value: (
      <>
        令和9年2月15日（月）
        <span className="mt-1 block text-xs text-ink-500">
          ※募集期間中は随時出願を受け付け、順次入学選考を行います。
        </span>
      </>
    ),
  },
  {
    label: "選考方法",
    value:
      "出願順に随時選考を行います。学力試験は実施せず、出願書類の内容や見学・面談での様子、ご本人の学ぶ意欲などを総合的に判断します。",
  },
  {
    label: "合否通知",
    value: "出願から約1週間を目安に、選考結果を郵送にてお知らせします。",
  },
  {
    label: "出願費用",
    value: "無料（受験料・選考料は一切いただいておりません）",
  },
  {
    label: "必要書類",
    value: (
      <ul className="list-disc space-y-1.5 pl-5">
        <li>入校申込書（様式1）　Web出願フォームからの提出も可能です。</li>
        <li>健康診断書（様式2）　入学内定後にご提出ください。</li>
        <li>
          住民票　発行から3ヶ月以内で、家族構成が確認できるもの。入学内定後にご提出ください。
        </li>
      </ul>
    ),
  },
  {
    label: "出願の前提",
    value:
      "体験入学または学校見学への参加が必要となります。実際の学習環境や馬たち、在校生の様子をご確認いただいたうえでご出願ください。個別見学・個別面談にも対応しております。",
  },
];

const boshuNotes = [
  "※転入学・10月入学　他校からの転入学や10月からの新規入学についても、随時ご相談を承っております。学年や在籍状況等に応じて個別にご案内いたします。",
  "※乗馬経験の有無は問いません。未経験の方から乗馬経験者まで、幅広く募集しています。",
  "※ご提出いただいた応募書類は、合否の結果を問わずお返しできません。お預かりした個人情報は厳重に管理いたします。",
  "※出願期間・選考方法は変更となる場合があります。最新の情報は資料請求またはお電話でご確認ください。",
];

/* ── 合格後の入学手続き（3ステップ） ─────────────── */
const steps = [
  {
    no: "1",
    title: "合格通知（入学手続き案内書）の受け取り",
    desc: "出願からおよそ1週間を目安に、合否の結果を郵送でお知らせします。合格された方には、次の手続きをまとめた入学手続き案内書を同封しています。",
  },
  {
    no: "2",
    title: "入学申込の手続き（入学金の納入）",
    desc: "入学金を納めていただいた時点で、入学申込の手続きが完了となります。納付の目安は合格通知の到着からおおむね2週間程度。定員を満たした場合は、入学金の納付順とさせていただきます。",
  },
  {
    no: "3",
    title: "学費・各種諸経費の納入",
    desc: "学費・入寮費・教育充実費・食堂運営諸経費は、2027年1月中旬頃までのご納付をお願いしています。生活諸経費は2027年3月18日までに4月・5月分をご入金いただき、6月分以降は毎月25日前後の口座引き落としとなります。",
  },
];

/* ── 奨学金・学費サポート ─────────────────────────── */
const supports = [
  {
    en: "INSTALLMENT",
    title: "分納・分割払い制度",
    desc: "授業費は、本校が独自に連携する保証会社を通じた分割払いにも対応しています。ご利用には所定の審査があり、本校への直接の分割納付とは異なります。一括での納付が難しい場合も、まずはお気軽にご相談ください。",
  },
  {
    en: "FLEXIBLE",
    title: "納付時期の柔軟な対応",
    desc: "教育ローンの審査待ちなど、ご家庭の事情により期限内の納付が難しい場合には、納付時期の調整など柔軟に対応いたします。ご事情をお伺いしたうえで個別にご案内しますので、事前に事務局までご相談ください。",
  },
  {
    en: "RELIEF",
    title: "災害等による学費の救済措置",
    desc: "自然災害などの影響により、ご家庭の経済状況が急変した場合には、学費の納付や救済措置について個別に検討いたします。ご家庭の状況を丁寧にお伺いし、安心して学びを継続できる方法を一緒に考えていきます。",
  },
  {
    en: "SUBSIDY",
    title: "高等学校等就学支援金制度",
    desc: "連携する広域通信制・中央国際高等学校の学費については、高等学校等就学支援金の対象となる場合があります。受給資格や支給額、申請方法などの詳細については、本校事務局または関係窓口へご確認ください。",
  },
];

/* ── よくある質問（出願・学費・転入学） ───────────── */
const faqPicks = [
  "誰でも入学できますか？入学の条件はありますか？",
  "乗馬の未経験者でも合格できますか？",
  "中学校の成績が良くないのですが、合否に影響しますか？",
  "いま通っている高校から転入学（転校）はできますか？",
  "願書の提出時期と合格発表のタイミングを教えてください。",
  "合格通知が届いた後の流れを教えてください。",
  "納付金の入金が遅れてしまった場合はどうなりますか？",
];

const boshuFaqs = faqPicks.flatMap((q) => {
  const hit = faqs.find((f) => f.q === q);
  return hit ? [{ q: hit.q, a: hit.a }] : [];
});

export default function BoshuPage() {
  return (
    <>
      <PageHero
        image="/images/DSC_0026-4.jpg"
        en="ADMISSION"
        title="令和9年4月入学生 最終募集（転入学も歓迎）"
        lead="「馬が好き」から始まる、新しい高校生活。馬と共に高校3年間を過ごし、自分らしい未来を見つけたい皆さんへ。出願資格や学費、入学までの流れなど、募集に関する情報をご案内します。他校からの転入学や10月からの新規入学も受け付けています。まずはお気軽にお電話でご相談ください。"
        crumbs={[{ label: "HOME", href: "/" }, { label: "募集要項" }]}
      />

      {/* 入学までの流れ */}
      <Section className="texture-paper" id="flow">
        <SectionTitle
          en="ROAD TO BAJIGAKU"
          align="center"
          title="入学までの流れ"
          lead="資料請求から入学までの6つのステップをご紹介します。本校では、体験入学または学校見学への参加が出願の条件となります。まずは実際に学校を訪れ、馬たちや在校生の姿を見ながら、新しい高校生活をイメージしてみてください。"
        />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {flowSteps.map((s) => (
            <StaggerItem key={s.no} className="h-full">
              <div className="flex h-full flex-col bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="flex items-baseline gap-3">
                  <p className="font-serif text-3xl font-bold text-gold-500">
                    {s.no}
                  </p>
                  <p className="text-[10px] font-bold tracking-[0.3em] text-ink-500">
                    STEP
                  </p>
                </div>
                <div className="mt-3 h-[3px] w-10 rule-gold" />
                <h3 className="mt-5 font-serif text-lg font-bold leading-snug text-pine-950">
                  {s.title}
                </h3>
                <p className="mt-4 flex-1 text-[13px] leading-7 text-ink-700">
                  {s.desc}
                </p>
                <div className="mt-5">
                  {s.link.external ? (
                    <a
                      href={s.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold text-pine-700 transition hover:text-gold-600"
                    >
                      {s.link.label}
                      <span aria-hidden>→</span>
                    </a>
                  ) : s.link.href.startsWith("#") ? (
                    <a
                      href={s.link.href}
                      className="inline-flex items-center gap-2 text-xs font-bold text-pine-700 transition hover:text-gold-600"
                    >
                      {s.link.label}
                      <span aria-hidden>→</span>
                    </a>
                  ) : (
                    <Link
                      href={s.link.href}
                      className="inline-flex items-center gap-2 text-xs font-bold text-pine-700 transition hover:text-gold-600"
                    >
                      {s.link.label}
                      <span aria-hidden>→</span>
                    </Link>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <FadeUp delay={0.15} className="mt-8">
          <div className="border border-gold-500/40 bg-white p-6 shadow-soft md:p-7">
            <p className="text-[10px] font-bold tracking-[0.3em] text-gold-600">
              IMPORTANT
            </p>
            <p className="mt-2 font-serif text-sm font-bold text-pine-950">
              学校見学・個別相談について
            </p>
            <p className="mt-3 text-[13px] leading-7 text-ink-700">
              出願には、体験入学または学校見学へのご参加が前提となります。実際の学習環境や馬たち、在校生の様子を知ったうえで、納得して進路を決めていただきたいという本校の想いによるものです。日程が合わない方はもちろん、中学校生活において、さまざまな事情から学校に通うことが難しかった方や、発達特性などにより学習面・生活面で個別の配慮を必要とされる方、高校進学や集団生活に不安を抱えている方には、個別見学・個別面談にも対応しております。
            </p>
            <p className="mt-3 text-[13px] leading-7 text-ink-700">
              これまでの学校生活やご本人の特性、ご家庭での状況などを丁寧にお伺いし、本校での学習環境や馬との関わり、寮生活、対応可能なサポートについて具体的にご説明いたします。「馬が好き」という気持ちを、新たな一歩につなげるために。まずはお気軽にご相談ください。
            </p>
          </div>
        </FadeUp>
      </Section>

      {/* 募集要項 */}
      <Section className="bg-white" id="boshu">
        <SectionTitle
          en="APPLICATION GUIDELINES"
          align="center"
          title="令和9年4月入学生 最終募集要項"
          lead="乗馬経験の有無は問いません。願書の到着順に審査を行う随時選考方式のため、定員を満たした時点で受付終了となります。早めの見学・出願をおすすめします。"
        />
        <FadeUp className="mx-auto mt-12 max-w-4xl">
          <div className="overflow-x-auto border border-cream-300 bg-white shadow-soft">
            <table className="w-full min-w-[560px] text-left">
              <tbody>
                {boshuRows.map((r, i) => (
                  <tr
                    key={r.label}
                    className={i > 0 ? "border-t border-cream-300" : ""}
                  >
                    <th
                      scope="row"
                      className="w-36 whitespace-nowrap bg-pine-50 px-6 py-5 align-top font-serif text-sm font-bold text-pine-900"
                    >
                      {r.label}
                    </th>
                    <td className="px-6 py-5 text-sm leading-7 text-ink-700">
                      {r.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-4 space-y-1.5 text-xs leading-6 text-ink-500">
            {boshuNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </FadeUp>

        {/* 学校見学 開催日 */}
        <FadeUp delay={0.1} className="mx-auto mt-10 max-w-4xl">
          <div className="bg-pine-900 p-6 md:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-[10px] font-bold tracking-[0.35em] text-gold-400">
                  SCHOOL VISIT
                </p>
                <p className="mt-2 font-serif text-lg font-bold text-white">
                  学校見学オープンキャンパス開催日
                </p>
                <p className="mt-2 text-xs leading-6 text-white/60">
                  完全予約制。JR東京駅からの無料送迎つきで、キャンパスと馬たちの日常をご覧いただけます。
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {["1月9日（土）", "1月24日（日）", "2月7日（日）"].map((d) => (
                  <span
                    key={d}
                    className="rounded-full bg-sun-500 px-5 py-2.5 text-sm font-bold text-pine-950"
                  >
                    {d}
                  </span>
                ))}
                <Link
                  href="/opencampus"
                  className="rounded-full border-2 border-white/40 px-5 py-2 text-sm font-bold text-white transition hover:border-sun-400 hover:text-sun-400"
                >
                  詳細を見る
                </Link>
              </div>
            </div>
            <p className="mt-5 border-t border-white/10 pt-5 text-xs leading-6 text-white/60">
              ※開催日は変更となる場合があります。※転入学や個別見学は随時ご相談を承っています。お気軽に
              <a
                href={`tel:${site.tel}`}
                className="mx-1 font-bold tracking-wider text-sun-400 hover:underline"
              >
                {site.tel}
              </a>
              までお電話ください。
            </p>
          </div>
        </FadeUp>
      </Section>

      {/* 学費 */}
      <Section className="texture-paper" id="gakuhi">
        <SectionTitle
          en="TUITION & FEES"
          align="center"
          title="学費の詳細"
          lead="入学金は各コース共通で480,000円（48万円）。授業費はコースにより異なり、別途、連携する通信制高校の学費と寮生活の諸経費が必要です。納付時期や分割払いのご相談も承っていますので、不安な点は遠慮なくお問い合わせください。"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* 一般高校乗馬コース／競走馬厩務員コース */}
          <FadeUp className="h-full">
            <div className="flex h-full flex-col overflow-hidden bg-white shadow-soft">
              <div className="bg-pine-800 px-7 py-5">
                <p className="text-[10px] font-bold tracking-[0.35em] text-gold-300">
                  COURSE A
                </p>
                <h3 className="mt-1 font-serif text-lg font-bold text-white md:text-xl">
                  一般高校乗馬コース／競走馬厩務員コース
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] text-left">
                  <tbody>
                    <tr className="border-b border-cream-300">
                      <th
                        scope="row"
                        className="w-44 whitespace-nowrap bg-pine-50 px-6 py-4 font-serif text-sm font-bold text-pine-900"
                      >
                        入学金
                      </th>
                      <td className="px-6 py-4 text-sm text-ink-700">
                        <span className="font-serif text-lg font-bold text-pine-950">
                          480,000円
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-cream-300">
                      <th
                        scope="row"
                        className="whitespace-nowrap bg-pine-50 px-6 py-4 font-serif text-sm font-bold text-pine-900"
                      >
                        授業費（前期）
                      </th>
                      <td className="px-6 py-4 text-sm text-ink-700">
                        <span className="font-serif text-lg font-bold text-pine-950">
                          658,000円
                        </span>
                        <span className="ml-2 text-xs text-ink-500">
                          （1月中旬頃まで）
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-cream-300">
                      <th
                        scope="row"
                        className="whitespace-nowrap bg-pine-50 px-6 py-4 font-serif text-sm font-bold text-pine-900"
                      >
                        授業費（後期）
                      </th>
                      <td className="px-6 py-4 text-sm text-ink-700">
                        <span className="font-serif text-lg font-bold text-pine-950">
                          658,000円
                        </span>
                        <span className="ml-2 text-xs text-ink-500">
                          （7月中旬頃まで）
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-cream-300">
                      <th
                        scope="row"
                        className="whitespace-nowrap bg-pine-50 px-6 py-4 font-serif text-sm font-bold text-pine-900"
                      >
                        年間授業費
                      </th>
                      <td className="px-6 py-4">
                        <span className="font-serif text-lg font-bold text-pine-950">
                          1,316,000円
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="whitespace-nowrap bg-pine-800 px-6 py-4 font-serif text-sm font-bold text-white"
                      >
                        初年度合計（入学金＋授業費）
                      </th>
                      <td className="bg-pine-800 px-6 py-4">
                        <span className="font-serif text-xl font-bold text-sun-400">
                          1,796,000円
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex-1 px-7 py-6">
                <ul className="space-y-2 text-xs leading-6 text-ink-500">
                  <li>
                    授業費は前期・後期の年2回、銀行振込にて納付いただきます。
                  </li>
                  <li>
                    1年次は一般高校乗馬コースで馬術や馬の管理の基礎を学び、2年次10月以降、希望に応じて競走馬厩務員コースへ進むことができます。希望者は高校3年次に、在学したままJRA競馬学校厩務員課程の受験に挑戦できます。
                  </li>
                </ul>
              </div>
            </div>
          </FadeUp>

          {/* 騎手受験特別コース */}
          <FadeUp delay={0.1} className="h-full">
            <div className="flex h-full flex-col overflow-hidden bg-white shadow-soft">
              <div className="bg-pine-950 px-7 py-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold tracking-[0.35em] text-gold-300">
                      COURSE B
                    </p>
                    <h3 className="mt-1 font-serif text-lg font-bold text-white md:text-xl">
                      騎手受験特別コース
                    </h3>
                  </div>
                  <span className="rounded-full bg-sun-500 px-4 py-1.5 text-[11px] font-bold text-pine-950">
                    騎手課程受験 合格保証制度対象
                  </span>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[420px] text-left">
                  <tbody>
                    <tr className="border-b border-cream-300">
                      <th
                        scope="row"
                        className="w-44 whitespace-nowrap bg-pine-50 px-6 py-4 font-serif text-sm font-bold text-pine-900"
                      >
                        入学金
                      </th>
                      <td className="px-6 py-4 text-sm text-ink-700">
                        <span className="font-serif text-lg font-bold text-pine-950">
                          480,000円
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-cream-300">
                      <th
                        scope="row"
                        className="whitespace-nowrap bg-pine-50 px-6 py-4 font-serif text-sm font-bold text-pine-900"
                      >
                        授業費（全期）
                      </th>
                      <td className="px-6 py-4">
                        <span className="font-serif text-lg font-bold text-pine-950">
                          1,690,000円
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-cream-300">
                      <th
                        scope="row"
                        className="whitespace-nowrap bg-pine-50 px-6 py-4 font-serif text-sm font-bold text-pine-900"
                      >
                        年間授業費
                      </th>
                      <td className="px-6 py-4">
                        <span className="font-serif text-lg font-bold text-pine-950">
                          1,690,000円
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="whitespace-nowrap bg-pine-800 px-6 py-4 font-serif text-sm font-bold text-white"
                      >
                        初年度合計（入学金＋授業費）
                      </th>
                      <td className="bg-pine-800 px-6 py-4">
                        <span className="font-serif text-xl font-bold text-sun-400">
                          2,170,000円
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex-1 px-7 py-6">
                <div className="border border-gold-500/40 bg-cream-100 p-5">
                  <p className="text-[10px] font-bold tracking-[0.3em] text-gold-600">
                    GUARANTEE
                  </p>
                  <p className="mt-2 font-serif text-sm font-bold text-pine-950">
                    騎手受験 合格保証制度
                  </p>
                  <p className="mt-2 text-xs leading-6 text-ink-700">
                    騎手を目指す生徒と、その挑戦を支えるご家族のために。
                  </p>
                  <p className="mt-2 text-xs leading-6 text-ink-700">
                    1年次の8月にJRA競馬学校、1月に地方競馬教養センターの騎手課程受験に挑戦できます。万が一、いずれの騎手課程にも合格できず、2年目以降も本校で学びを継続される場合には、1年目の授業費を全額返金いたします。
                  </p>
                  <p className="mt-3 text-sm font-bold text-pine-950">
                    制度適用時の返金額 1,690,000円
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-ink-500">
                    ※返金対象は初年度の授業費です。入学金やその他の諸経費は含まれません。
                  </p>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>

        <FadeUp delay={0.15} className="mt-8">
          <div className="border border-cream-300 bg-white p-6 shadow-soft md:p-8">
            <ul className="space-y-3 text-xs leading-6 text-ink-700 md:text-[13px] md:leading-7">
              <li>
                <span className="font-bold text-pine-950">※通信制高校の学費</span>
                <br />
                上記学費とは別に、連携する中央国際高等学校への学費等が3年間で約120万円必要となります。
              </li>
              <li>
                <span className="font-bold text-pine-950">※寮生活・その他の諸経費</span>
                <br />
                入寮費・教育充実費・食堂運営諸経費・生活諸経費などが別途必要となります。詳細は「合格後の入学手続き」をご確認ください。
              </li>
              <li>
                <span className="font-bold text-pine-950">※入学金の納付期限</span>
                <br />
                合格通知の発送から約2週間以内となります。
              </li>
              <li>
                <span className="font-bold text-pine-950">※授業費の分割払い</span>
                <br />
                本校が提携する保証会社を通じた分割払いにも対応しております。ご利用には所定の審査があり、本校への直接の分割納付とは異なります。ご希望の方はお気軽にご相談ください。
              </li>
            </ul>
          </div>
        </FadeUp>
      </Section>

      {/* 合格後の入学手続き */}
      <Section className="bg-white" id="tetsuzuki">
        <SectionTitle
          en="AFTER PASSING"
          align="center"
          title="合格後の入学手続き"
          lead="合格通知を受け取ってから入学までの手続きは、大きく3つのステップ。わからないことがあれば、その都度お電話でサポートします。"
        />
        <div className="mx-auto mt-12 max-w-3xl">
          <Stagger className="relative space-y-8">
            <div
              aria-hidden
              className="absolute bottom-6 left-6 top-6 w-px bg-cream-300 md:left-7"
            />
            {steps.map((s) => (
              <StaggerItem key={s.no} className="relative">
                <div className="flex gap-5 md:gap-7">
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pine-800 font-serif text-lg font-bold text-sun-400 shadow-soft md:h-14 md:w-14 md:text-xl">
                    {s.no}
                  </div>
                  <div className="flex-1 border border-cream-300 bg-cream-100 p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift md:p-7">
                    <h3 className="font-serif text-base font-bold text-pine-950 md:text-lg">
                      {s.title}
                    </h3>
                    <p className="mt-3 text-[13px] leading-7 text-ink-700">
                      {s.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <FadeUp delay={0.2}>
            <p className="mt-8 text-xs leading-6 text-ink-500">
              ※騎手受験特別コースを除き、前期授業費は1月中旬、後期授業費は7月中旬までのご納付をお願いしています。※納付時期・金額は変更となる場合があります。詳細は合格通知に同封する入学手続き案内書でご確認ください。
            </p>
          </FadeUp>
        </div>
      </Section>

      {/* 奨学金・学費サポート */}
      <Section className="bg-pine-900" id="support">
        <SectionTitle
          dark
          en="FINANCIAL SUPPORT"
          align="center"
          title="奨学金・学費サポート"
          lead="「学費のことが気がかりで、一歩を踏み出せない」──そんなご家庭の声に、本校は制度とご相談の両面でお応えしています。まずは事情をお聞かせください。"
        />
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2">
          {supports.map((s) => (
            <StaggerItem key={s.en} className="h-full">
              <div className="flex h-full flex-col bg-white/5 p-7 ring-1 ring-white/10 transition duration-300 hover:-translate-y-1.5 hover:bg-white/10">
                <p className="text-[10px] font-bold tracking-[0.35em] text-gold-400">
                  {s.en}
                </p>
                <h3 className="mt-3 font-serif text-lg font-bold leading-snug text-white">
                  {s.title}
                </h3>
                <div className="mt-4 h-[3px] w-10 rule-gold" />
                <p className="mt-4 flex-1 text-[13px] leading-7 text-white/70">
                  {s.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <FadeUp delay={0.15} className="mt-8">
          <p className="text-xs leading-6 text-white/60">
            ※各制度の内容・対象条件は変更となる場合があります。高等学校等就学支援金の対象範囲や申請方法など、最新の情報は本校事務局（
            <a
              href={`tel:${site.tel}`}
              className="mx-1 font-bold tracking-wider text-sun-400 hover:underline"
            >
              {site.tel}
            </a>
            ）およびお住まいの自治体にご確認ください。
          </p>
        </FadeUp>
      </Section>

      {/* よくある質問 */}
      <Section className="bg-white" id="faq">
        <SectionTitle
          en="FAQ"
          align="center"
          title="出願・学費のよくある質問"
          lead="出願を考えはじめたご家庭からよく寄せられる質問をまとめました。ここにない疑問は、Q&Aページやお電話でお気軽にどうぞ。"
        />
        <FadeUp className="mx-auto mt-12 max-w-3xl">
          <Accordion items={boshuFaqs} />
        </FadeUp>
        <FadeUp delay={0.1} className="mt-10 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-2 rounded-full border-2 border-pine-800 px-8 py-3.5 text-sm font-bold text-pine-800 transition hover:bg-pine-800 hover:text-white"
          >
            よくある質問をすべて見る
            <span aria-hidden>→</span>
          </Link>
        </FadeUp>
      </Section>

      {/* ダウンロード・資料 */}
      <Section className="texture-paper" id="download">
        <SectionTitle
          en="DOCUMENTS"
          align="center"
          title="募集要項"
          lead={
            <>
              <span className="mb-3 block font-serif text-lg font-bold text-pine-950 md:text-xl">
                学校案内・募集要項のお取り寄せについて
              </span>
              馬の高校　東関東馬事高等学院の中身をしっかりとご判断いただける資料をお届けいたします。以下の資料請求フォームよりご請求ください。
              <br className="hidden md:block" />
              資料請求フォームより送信後、本校のオープンキャンパスにご参加頂くことができます。オープンキャンパスにご参加いただいた後に出願が可能です。
            </>
          }
        />
        <FadeUp delay={0.1} className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={site.forms.shiryo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-pine-800 px-8 py-3.5 text-sm font-bold text-white transition hover:bg-pine-700"
          >
            学校案内の資料請求フォームへ
            <span aria-hidden>→</span>
          </a>
          <a
            href={site.forms.taiken}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-pine-800 px-8 py-3 text-sm font-bold text-pine-800 transition hover:bg-pine-800 hover:text-white"
          >
            オープンキャンパスへのお申込み
            <span aria-hidden>→</span>
          </a>
        </FadeUp>
        <FadeUp delay={0.15} className="mx-auto mt-8 max-w-4xl">
          <p className="text-center text-xs leading-6 text-ink-500">
            ※資料はすべて無料です。ご不明な点がある方は、事務局（
            <a
              href={`tel:${site.tel}`}
              className="mx-1 font-bold tracking-wider text-pine-800 hover:underline"
            >
              {site.tel}
            </a>
            ）までお気軽にお問い合わせください。
          </p>
        </FadeUp>
      </Section>

      <CTABand />
    </>
  );
}

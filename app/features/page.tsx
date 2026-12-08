import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Section, SectionTitle } from "@/components/Section";
import { FadeUp, ScaleIn, SlideIn, Stagger, StaggerItem } from "@/components/motion";
import Counter from "@/components/Counter";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/features" },
  title: {
    absolute: "【騎手・厩務員になるには】馬の学校・馬の高校比較。人気の学校なら",
  },
  description:
    "騎手・厩務員になるには、中学卒業後は、馬と毎日過ごしながら高校の卒業を目指せるバジガク（東関東馬事高等学院）が評判。口コミ。120頭以上の馬たちが過ごす人気の馬の学校・馬の高校です。馬の高校ならではの実践教育をご紹介します。【騎手・厩務員・競走馬を学ぶならココ】",
  keywords: [
    "馬の高校",
    "馬の学校",
    "馬と学ぶ高校",
    "乗馬高校",
    "馬の授業",
    "馬専門高校",
    "人気",
    "資料請求",
    "千葉県",
    "関東",
    "関西",
    "大阪",
    "通信制高校",
    "乗馬クラブ",
    "千葉県",
    "騎手",
    "騎手になるには",
  ],
};

const iconCls = "h-4 w-4 md:h-6 md:w-6";

const whys = [
  {
    no: "01",
    en: "PRACTICE",
    img: "/%E6%9C%AC%E6%A0%A1%E3%81%8C%E9%81%B8%E3%81%B0%E3%82%8C%E3%82%8B%E7%90%86%E7%94%B1/01.JPG",
    title: "実践中心の「馬が真ん中」の教育",
    desc: "騎乗授業はほぼ毎日。約120頭の多彩な馬たちから学び、担当馬を持って世話をする。教科書だけでは学べない、馬が先生になる3年間です。",
  },
  {
    no: "02",
    en: "SMALL CLASS",
    img: "/%E6%9C%AC%E6%A0%A1%E3%81%8C%E9%81%B8%E3%81%B0%E3%82%8C%E3%82%8B%E7%90%86%E7%94%B1/02.JPG",
    title: "少人数だから、一人ひとりに届く指導",
    desc: "在校生は約50名。騎乗レベルや成長に合わせて授業を組み、必要に応じて個人レッスンも実施。「みんな同じ」ではなく、一人ひとりを尊重して成長を支えます。",
  },
  {
    no: "03",
    en: "REAL FIELD",
    img: "/%E6%9C%AC%E6%A0%A1%E3%81%8C%E9%81%B8%E3%81%B0%E3%82%8C%E3%82%8B%E7%90%86%E7%94%B1/03.JPG",
    title: "「本物の現場」で積む業界経験",
    desc: "乗馬クラブや競走馬の生産・育成牧場などで校外研修を経験。在学中から騎手・JRA厩務員試験にも挑戦でき、高校3年次でのJRA厩務員合格者も輩出しています。",
  },
  {
    no: "04",
    en: "BEGINNER",
    img: "/%E6%9C%AC%E6%A0%A1%E3%81%8C%E9%81%B8%E3%81%B0%E3%82%8C%E3%82%8B%E7%90%86%E7%94%B1/04.JPG",
    title: "未経験から、馬に乗れる自分へ",
    desc: "入学者の多くが乗馬未経験からのスタート。レベルに合った馬と段階的な騎乗指導で、基礎から着実にステップアップ。毎日の経験が自信と技術に変わります。",
  },
  {
    no: "05",
    en: "LICENSE",
    img: "/%E6%9C%AC%E6%A0%A1%E3%81%8C%E9%81%B8%E3%81%B0%E3%82%8C%E3%82%8B%E7%90%86%E7%94%B1/05.jpg",
    title: "高校生活で資格・競技にも挑戦",
    desc: "高校授業として乗馬ライセンスや騎乗者資格の取得を目指せます。馬術大会にも挑戦でき、全日本ジュニア選手権大会へ5年連続出場するなど、本格的な経験を積めます。",
  },
  {
    no: "06",
    en: "CAREER",
    img: "/%E6%9C%AC%E6%A0%A1%E3%81%8C%E9%81%B8%E3%81%B0%E3%82%8C%E3%82%8B%E7%90%86%E7%94%B1/06.JPG",
    title: "「馬と生きる」未来までサポート",
    desc: "馬関連企業への就職から、JRA競馬学校・地方競馬教養センターへの挑戦、大学進学、一般企業への就職まで。一人ひとりが描く卒業後の進路をサポートします。",
  },
];

const studentTypes = [
  {
    title: "とにかく、馬が大好きな人",
    desc: "「馬が好き！」それが一番の入学理由。大好きな馬と毎日過ごし、馬を中心とした高校生活を送りたい生徒が集まっています。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconCls} aria-hidden>
        <path d="M12 20s-7-4.6-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.4-9 9-9 9z" />
      </svg>
    ),
  },
  {
    title: "乗馬初心者・未経験の人",
    desc: "入学者の多くが乗馬未経験からスタート。馬に触った経験が少なくても、基礎から自分のペースで成長できる環境があります。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconCls} aria-hidden>
        <path d="M12 21V11" />
        <path d="M12 11c0-4 2.5-7 7-7 0 4.5-3 7-7 7z" />
        <path d="M12 14c0-3-2-5.5-5.5-5.5 0 3.5 2.5 5.5 5.5 5.5z" />
      </svg>
    ),
  },
  {
    title: "新しい挑戦をしたい人",
    desc: "勉強が苦手、不登校を経験した、今の高校が合わない、転校したい。そんな生徒も大丈夫。環境を変えて、新しい高校生活に挑戦！",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconCls} aria-hidden>
        <path d="M5 21V4" />
        <path d="M5 4h11l-2 4 2 4H5" />
      </svg>
    ),
  },
  {
    title: "馬の仕事に就きたい人",
    desc: "騎手・厩務員・牧場スタッフ・乗馬クラブなど、「将来は馬と働きたい」という夢を持つ生徒たち。高校生から夢に向かって一直線！",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconCls} aria-hidden>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "乗馬を上達させたい人",
    desc: "乗馬経験者や他の馬の学校からの転入も歓迎。騎乗技術の向上や馬術大会での活躍など、一人ひとりの目標に合わせて挑戦できます。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconCls} aria-hidden>
        <path d="M7 11V6a2 2 0 014 0v5" />
        <path d="M11 11V4.5a2 2 0 014 0V11" />
        <path d="M15 11V6a2 2 0 014 0v7a7 7 0 01-7 7h-1a7 7 0 01-7-7v-3a2 2 0 014 0v1" />
      </svg>
    ),
  },
];

const eightPowers = [
  { title: "乗る力", desc: "騎乗技術・馬術競技・障害飛越・馬場馬術" },
  { title: "扱う力", desc: "馬との接し方・引き馬・馬具装着・手入れ" },
  { title: "育てる力", desc: "飼養管理・健康管理・日常管理・馬のケア" },
  { title: "見抜く力", desc: "馬の気持ちや体調・行動の変化を読み取る" },
  { title: "調教する力", desc: "馬の運動・調教・引退競走馬の再調教実習" },
  { title: "仕事する力", desc: "牧場や乗馬クラブでの実習・職業体験活動" },
  { title: "生活する力", desc: "全寮制で培う自立心・協調性・自己管理力" },
  { title: "未来を選ぶ力", desc: "競馬・馬術・就職・進学などの進路選択肢" },
];

const learnings = [
  {
    en: "RIDING",
    img: "/%E6%96%B0%E3%81%97%E3%81%84%E3%83%95%E3%82%A9%E3%83%AB%E3%83%80%E3%83%BC%20(2)/%E9%A8%8E%E4%B9%97%E6%8E%88%E6%A5%AD.jpg",
    title: "騎乗授業",
    desc: "ほぼ毎日、個々のレベルに応じた騎乗授業を実施。初心者から競技・騎手・厩務員を目指す生徒まで幅広く学べる馬たちが在厩しています。",
  },
  {
    en: "HORSE CARE",
    img: "/%E6%96%B0%E3%81%97%E3%81%84%E3%83%95%E3%82%A9%E3%83%AB%E3%83%80%E3%83%BC%20(2)/%E9%A6%AC%E3%81%AE%E3%81%8A%E4%B8%96%E8%A9%B1.JPG",
    title: "馬のお世話・飼養管理",
    desc: "一人ひとりが担当馬を持ち、飼付や手入れ、馬房清掃を経験。毎日向き合いながら「命を預かる責任」を学べる最高の学習環境です。",
  },
  {
    en: "CLASSROOM",
    img: "/%E6%96%B0%E3%81%97%E3%81%84%E3%83%95%E3%82%A9%E3%83%AB%E3%83%80%E3%83%BC%20(2)/%E9%AB%98%E6%A0%A1%E5%BA%A7%E5%AD%A6.JPG",
    title: "高校授業（座学）",
    desc: "高校学習は1日2〜3時間。卒業資格を目指しながら、大好きな「馬」にたっぷり時間を使えます。勉強が苦手な生徒もしっかりサポート。",
  },
  {
    en: "FIELDWORK",
    img: "/%E6%96%B0%E3%81%97%E3%81%84%E3%83%95%E3%82%A9%E3%83%AB%E3%83%80%E3%83%BC%20(2)/%E5%AE%9F%E7%BF%92%E7%A0%94%E4%BF%AE.JPG",
    title: "実習・研修（校外学習）",
    desc: "全国の競走馬・生産牧場や育成牧場や乗馬クラブなどで現場研修。本物の仕事を経験し、将来につながる力を身につけます。",
  },
  {
    en: "LICENSE",
    img: "/%E6%96%B0%E3%81%97%E3%81%84%E3%83%95%E3%82%A9%E3%83%AB%E3%83%80%E3%83%BC%20(2)/%E8%B3%87%E6%A0%BC%E5%8F%96%E5%BE%97.JPG",
    title: "資格取得・受験サポート",
    desc: "高校卒業資格の取得はもちろん、乗馬ライセンスや騎乗者資格の取得をサポート。在学中から騎手・厩務員試験にも挑戦できます。",
  },
  {
    en: "DORMITORY",
    img: "/%E6%96%B0%E3%81%97%E3%81%84%E3%83%95%E3%82%A9%E3%83%AB%E3%83%80%E3%83%BC%20(2)/%E5%85%A8%E5%AF%AE%E5%88%B6%E3%81%AE%E5%AD%A6%E6%A0%A1%E7%94%9F%E6%B4%BB.JPG",
    title: "全寮制の学校生活",
    desc: "はじめてのひとり暮らしも安心の全室個室・Wi-Fi完備。全国から集まる仲間と暮らしながら、自立心と規則正しい生活習慣を育てます。",
  },
];

const careerSteps = [
  { en: "STEP 01", title: "入学", desc: "未経験歓迎。馬と暮らす毎日へ" },
  { en: "STEP 02", title: "実践の3年間", desc: "騎乗・馬学・高校授業・資格取得" },
  { en: "STEP 03", title: "実習・受験対策", desc: "職場実習と進路指導で仕上げる" },
  { en: "GOAL", title: "馬業界へ", desc: "騎手・厩務員・牧場・乗馬クラブ" },
];

const supports = [
  {
    en: "JOB NETWORK",
    title: "全国の馬施設とのネットワーク",
    desc: "全国の生産牧場や育成牧場、乗馬クラブ・観光牧場などから多数の求人が集結。豊富な選択肢から、自分に合った就職先を目指せます。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconCls} aria-hidden>
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 12h18" />
      </svg>
    ),
  },
  {
    en: "EXAM SUPPORT",
    title: "JRA・地方競馬の受験対策",
    desc: "JRA騎手・厩務員、地方競馬の受験を徹底サポート。騎乗技術から体力・体重管理まで実践的に指導します。JRA厩務員合格実績も多数。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconCls} aria-hidden>
        <path d="M4 19.5A2.5 2.5 0 016.5 17H20V3H6.5A2.5 2.5 0 004 5.5v14z" />
        <path d="M4 19.5A2.5 2.5 0 006.5 22H20v-5" />
      </svg>
    ),
  },
  {
    en: "INTERNSHIP",
    title: "職場実習から内定へ",
    desc: "3年生の在学中から牧場や乗馬クラブなどで職場実習を経験。自分に合う仕事を見極め、そのまま内定につなげているので定着率も非常に高い。",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={iconCls} aria-hidden>
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-4h6v4M9 12h.01M15 12h.01M12 9h.01" />
      </svg>
    ),
  },
];

const futures = [
  { img: "/images/top_future_001-1.jpg", title: "JRA騎手", desc: "高校1年次に騎手課程受験へ挑戦" },
  { img: "/images/top_future_002.jpg", title: "NAR 地方競馬騎手", desc: "高い合格実績を誇る受験指導" },
  { img: "/images/top_future_003.jpg", title: "JRA厩務員", desc: "高校3年次に競馬学校受験が可能" },
  { img: "/images/top_future_004.jpg", title: "生産牧場", desc: "在学中に北海道で馬生産を経験" },
  { img: "/images/top_future_005.jpg", title: "育成牧場", desc: "育てた馬が競馬場を駆け抜ける" },
  { img: "/images/top_future_006.jpg", title: "乗馬クラブ", desc: "乗馬・馬術の舞台で活躍する" },
  { img: "/images/top_future_007.jpg", title: "観光牧場", desc: "馬の魅力を多くの人へ届ける" },
  { img: "/images/top_future_008.jpg", title: "養老牧場", desc: "引退馬・養老馬に寄り添う仕事" },
];

const achievementsText =
  "ＪＲＡ騎手、地方競馬の騎手、ＪＲＡ厩務員、地方競馬の厩務員、ノーザンファーム、社台ファーム、追分ファーム、ビックレッドファーム、グリーンウッドパーク、大山ヒルズ、坂東牧場、宇治田原優駿ステーブル、チャンピオンズファーム、白井牧場をはじめ全国の競走馬関連の牧場、乗馬クラブ・観光牧場・養老牧場・繁殖牧場、馬具屋、馬の輸送会社、出版・マスコミ関係、ＪＲＡ日本中央競馬会、競馬の誘導馬・日本馬術連盟・審判員・装蹄師、その他、動物園（飼育管理・業務内容）福祉関連、一般企業（アパレル・各種店舗・宿泊施設・携帯ショップ）専門学校への進学、大学への進学等を含む";

const stats = [
  { value: 18, suffix: "年目", label: "本校設立からの年", note: "信頼と実績の継続年" },
  { value: 293, suffix: "名", label: "過去の入学生徒数", note: "令和８年現在入学数" },
  { value: 118, suffix: "頭", label: "本校の管理馬の数", note: "当社３施設の在籍馬" },
  { value: 681, suffix: "日", label: "３年間で学べる日", note: "休日除の概算の日数" },
];

export default function TokuchoPage() {
  return (
    <>
      <PageHero
        image="/images/tokucho_001_1.jpg"
        en="FEATURES"
        title="本校の特徴"
        lead="馬と共に暮らし、馬と共に学ぶ。入口から出口まで——バジガクだからできる高校生活のすべてをご紹介します。"
        crumbs={[{ label: "HOME", href: "/" }, { label: "本校の特徴" }]}
      />

      {/* INTRO */}
      <Section className="relative overflow-hidden bg-white">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionTitle
              en="OUR PHILOSOPHY"
              title={
                <>
                  「馬と人」「人と馬」が
                  <br />
                  共に育つ、共育の環境。
                </>
              }
            />
            <FadeUp delay={0.15}>
              <p className="mt-8 text-sm leading-8 text-ink-700 md:text-[15px]">
                馬たちが安心して暮らせる環境と、生徒たちが充実した高校生活を送れる環境。そのどちらも大切にした学習環境こそが、馬の学校 東関東馬事高等学院の魅力です。私たちはこれを、馬と人が互いに育て合う「共育」と呼んでいます。
              </p>
              <p className="mt-4 text-sm leading-8 text-ink-700 md:text-[15px]">
                豊かなみどりに抱かれたキャンパスで、心ゆくまで馬たちと触れ合いながら、自分の中に眠る「新たな可能性」と次々に出会っていく——。馬が好き。そんなあなたにぴったりの高校です。
              </p>
            </FadeUp>
          </div>
          <div className="relative">
            <ScaleIn className="relative z-10 overflow-hidden shadow-lift">
              <Image
                src="/images/tokucho_001_2.jpg"
                alt="緑豊かなキャンパスで馬と過ごす生徒たち"
                width={1200}
                height={800}
                className="h-full w-full object-cover"
              />
            </ScaleIn>
            <SlideIn
              direction={-1}
              delay={0.25}
              className="relative z-20 -mt-14 ml-auto w-2/3 overflow-hidden border-4 border-white shadow-lift md:-mt-20"
            >
              <Image
                src="/images/tokucho_001_3.jpg"
                alt="馬と心を通わせる生徒"
                width={800}
                height={560}
                className="h-full w-full object-cover"
              />
            </SlideIn>
            <div
              aria-hidden
              className="absolute -left-10 -top-10 -z-0 h-48 w-48 rounded-full bg-gold-300/30 blur-2xl"
            />
          </div>
        </div>
      </Section>

      {/* WHY CHOSEN */}
      <Section id="why" className="texture-paper">
        <SectionTitle
          en="WHY BAJIGAKU"
          align="center"
          title="本校が選ばれる理由"
          lead="実践中心の馬教育、少人数指導、本物の業界経験、未経験でも安心の環境、そして手厚い進路サポート。全国から生徒が集まる6つの理由をご紹介します。"
        />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-7">
          {whys.map((w) => (
            <StaggerItem key={w.no} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden bg-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="relative h-48 overflow-hidden md:h-52">
                  <Image
                    src={w.img}
                    alt={w.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-pine-950/70 via-pine-950/10 to-transparent"
                  />
                  <div className="absolute bottom-4 left-6 flex items-end gap-3">
                    <span
                      aria-hidden
                      className="font-serif text-5xl font-bold leading-none tracking-tight text-white drop-shadow-md md:text-6xl"
                    >
                      {w.no}
                    </span>
                    <span className="mb-1 border-l-2 border-gold-400 pl-3 text-[10px] font-bold tracking-[0.3em] text-gold-300">
                      REASON
                      <br />
                      {w.en}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-serif text-lg font-bold leading-relaxed text-pine-950">
                    {w.title}
                  </h3>
                  <div className="mt-4 h-[2px] w-10 rule-gold" />
                  <p className="mt-4 flex-1 text-[13px] leading-7 text-ink-700">
                    {w.desc}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* WHO ENROLLS (ENTRY) */}
      <Section id="students" className="bg-white">
        <SectionTitle
          en="STUDENTS"
          align="center"
          title="どんな生徒が入学しているの？"
          lead="バジガクに集まるのは、こんな生徒たち。馬が大好き。乗馬をやってみたい。馬の仕事に就きたい。勉強はちょっと苦手。今の学校が自分には合わない。入学する理由は、一人ひとり違って大丈夫です。ひとつでも「自分かも」と思ったら、バジガクが新しい一歩になるかもしれません。"
        />
        <Stagger gap={0.06} className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {studentTypes.map((s, i) => (
            <StaggerItem key={s.title} className="h-full">
              <div className="group flex h-full flex-col items-start border border-cream-300 bg-cream-50 p-6 text-left transition duration-300 hover:-translate-y-1.5 hover:border-gold-400 hover:shadow-lift">
                <span className="text-[10px] font-bold tracking-[0.3em] text-gold-600">
                  TYPE {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mt-4 flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-pine-50 text-pine-800 transition duration-300 group-hover:bg-pine-800 group-hover:text-sun-400 md:h-14 md:w-14">
                    {s.icon}
                  </span>
                  <h3 className="font-serif text-[15px] font-bold leading-snug text-pine-950">
                    {s.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-6 tracking-[-0.01em] text-ink-700 text-pretty">
                  {s.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <FadeUp delay={0.1} className="mt-10 text-center">
          <p className="text-sm leading-7 text-ink-700">
            入学のきっかけは、みんな違っていい。乗馬の経験がなくても、勉強が得意じゃなくても、今までの学校生活がうまくいかなかったとしても。大切なのは、これまでの自分よりも、これから何をやってみたいかという気持ちです。馬と過ごす毎日の中で、新しい仲間と出会い、さまざまな経験を重ねながら、自分の可能性を広げていく。「馬が好き」から始まる新しい高校生活。バジガクで、夢や目標を見つけながら、自分らしく輝ける3年間を過ごしてみませんか。
          </p>
          <Link
            href="/school-refusal-support"
            className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-gold-600 transition hover:text-gold-500"
          >
            不登校からの高校・転入について
            <span aria-hidden>→</span>
          </Link>
        </FadeUp>
      </Section>

      {/* LEARNING (MIDDLE) */}
      <Section id="learning" className="bg-cream-100">
        <SectionTitle
          en="LEARNING"
          align="center"
          title="本校での学び"
          lead="騎乗技術の習得、馬のお世話、高校授業、専門実習、資格取得、そして仲間と過ごす寮生活。馬を中心とした毎日の中で、知識や技術はもちろん、責任感や協調性、人としての成長も育んでいきます。一般的な高校とはひと味違う、バジガクならではの学びをご紹介します。"
        />

        {/* 8 powers */}
        <FadeUp delay={0.1} className="mt-12">
          <div className="bg-white p-6 shadow-soft md:p-10">
            <p className="text-center text-[11px] font-bold tracking-[0.3em] text-gold-600">
              EIGHT POWERS
            </p>
            <p className="mt-2 text-center font-serif text-xl font-bold text-pine-950 md:text-2xl">
              3年間で身につく「8つの力」
            </p>
            <div className="mx-auto mt-5 h-[2px] w-12 rule-gold" />
            <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {eightPowers.map((power, i) => (
                <StaggerItem key={power.title}>
                  <div className="h-full border border-cream-300 bg-cream-50 px-3.5 py-5 transition duration-300 hover:border-gold-400 hover:shadow-soft sm:px-4">
                    <p className="text-[10px] font-bold tracking-[0.25em] text-gold-600">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-2 font-serif text-base font-bold text-pine-950 md:text-lg">
                      {power.title}
                    </p>
                    <div className="mt-2 h-[2px] w-8 rule-gold" />
                    <p className="mt-3 whitespace-nowrap text-[11px] leading-5 tracking-tight text-ink-700">
                      {power.desc}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </FadeUp>

        {/* Learning cards */}
        <Stagger className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {learnings.map((l) => (
            <StaggerItem key={l.title} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden bg-white shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="relative h-44 overflow-hidden md:h-48">
                  <Image
                    src={l.img}
                    alt={l.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-pine-950/80 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.25em] text-gold-300 backdrop-blur-sm">
                    {l.en}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-base font-bold text-pine-950 md:text-lg">
                    {l.title}
                  </h3>
                  <div className="mt-3 h-[2px] w-10 rule-gold" />
                  <p className="mt-3 flex-1 text-[13px] leading-7 text-ink-700">
                    {l.desc}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
        <FadeUp delay={0.1} className="mt-12 text-center">
          <Link
            href="/course"
            className="group inline-flex items-center gap-3 rounded-full bg-pine-800 px-8 py-4 text-sm font-bold text-white shadow-soft transition hover:bg-pine-700 hover:shadow-lift"
          >
            3つのコースをくわしく見る
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </Link>
        </FadeUp>
      </Section>

      {/* PRINCIPAL MESSAGE */}
      <section className="relative overflow-hidden bg-pine-950 py-16 md:py-24">
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url(/images/DSC_2533.jpg)" }}
        />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_400px]">
            <div>
              <SectionTitle
                dark
                en="MESSAGE"
                title="入学をご検討の皆さまへ"
              />
              <FadeUp delay={0.15}>
                <p className="mt-8 font-serif text-xl font-bold leading-relaxed text-sun-400 md:text-2xl">
                  「好きなこと」が、人生を変えるきっかけになる。
                </p>
                <p className="mt-8 text-sm leading-8 text-white/85 md:text-[15px]">
                  学校長の野口です。勉強が苦手でも、これまでの学校生活がうまくいかなかったとしても、15歳で自分の可能性を決めつけないでほしいと思っています。
                </p>
                <p className="mt-4 text-sm leading-8 text-white/85 md:text-[15px]">
                  バジガクでは、中央国際高等学校との連携により、高校授業を1日2〜3時間に凝縮。従来の高校教育の枠にとらわれず、好きな「馬」に思う存分打ち込める環境を整えています。馬と向き合い、仲間と支え合い、昨日までできなかったことができるようになる。その一つひとつの経験が、自信となり、生きていく力へとつながります。
                </p>
                <p className="mt-4 text-sm leading-8 text-white/85 md:text-[15px]">
                  私が願うのは、卒業するときに「この学校に来てよかった」「自分にもできることがあった」と、心から思ってもらえることです。
                </p>
                <p className="mt-4 text-sm leading-8 text-white/85 md:text-[15px]">
                  今はまだ、夢や目標がなくても構いません。「馬が好き」という気持ちから、新しい人生の可能性を見つけてほしいと思います。
                </p>
                <p className="mt-4 text-sm leading-8 text-white/85 md:text-[15px]">
                  人生に一度しかない高校生活を、心から夢中になれる3年間に。
                  <br />
                  皆さんの挑戦を、私たちは全力で応援します。
                </p>
                <p className="mt-8 text-right text-sm text-white/85">
                  東関東馬事高等学院
                  <br />
                  学校長　
                  <span className="font-serif text-lg font-bold text-white">
                    野口 佳槻
                  </span>
                </p>
              </FadeUp>
            </div>
            <SlideIn delay={0.2} className="relative">
              <div className="overflow-hidden border-4 border-white/10 shadow-lift">
                <Image
                  src="/images/%E9%AB%98%E6%A9%8B%E7%BE%BD%E3%80%802%E5%B9%B4%20(4).JPG"
                  alt="生徒と馬が向き合うバジガクの日常"
                  width={900}
                  height={1100}
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                aria-hidden
                className="absolute -bottom-8 -right-8 -z-0 h-40 w-40 rounded-full bg-gold-400/20 blur-2xl"
              />
            </SlideIn>
          </div>
        </div>
      </section>

      {/* CAREER (EXIT) */}
      <Section id="career" className="texture-paper">
        <SectionTitle
          en="CAREER"
          align="center"
          title="卒業後の進路・就職実績"
          lead="高校卒業資格と、現場で通用する実践力。その両方を手にした卒業生たちが、馬業界の第一線で活躍しています。"
        />

        {/* Career flow */}
        <FadeUp delay={0.1} className="mt-12">
          <div className="flex flex-col items-stretch gap-2 md:flex-row md:items-center md:justify-center md:gap-3">
            {careerSteps.map((s, i) => (
              <div key={s.en} className="contents">
                <div
                  className={`flex-1 border p-4 text-center md:max-w-[240px] ${
                    i === careerSteps.length - 1
                      ? "border-gold-500 bg-pine-900"
                      : "border-cream-300 bg-white"
                  }`}
                >
                  <p
                    className={`text-[9px] font-bold tracking-[0.3em] ${
                      i === careerSteps.length - 1 ? "text-gold-400" : "text-gold-600"
                    }`}
                  >
                    {s.en}
                  </p>
                  <p
                    className={`mt-1 font-serif text-base font-bold ${
                      i === careerSteps.length - 1 ? "text-sun-400" : "text-pine-950"
                    }`}
                  >
                    {s.title}
                  </p>
                  <p
                    className={`mt-1 text-[10px] leading-4 ${
                      i === careerSteps.length - 1 ? "text-white/75" : "text-ink-500"
                    }`}
                  >
                    {s.desc}
                  </p>
                </div>
                {i < careerSteps.length - 1 && (
                  <span
                    aria-hidden
                    className="self-center text-lg font-bold text-gold-500 rotate-90 md:rotate-0"
                  >
                    →
                  </span>
                )}
              </div>
            ))}
          </div>
        </FadeUp>

        {/* Support system */}
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {supports.map((s) => (
            <StaggerItem key={s.title} className="h-full">
              <div className="flex h-full flex-col bg-white p-7 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-pine-50 text-pine-800">
                    {s.icon}
                  </span>
                  <div>
                    <p className="text-[9px] font-bold tracking-[0.25em] text-gold-600">
                      {s.en}
                    </p>
                    <h3 className="mt-1 font-serif text-[15px] font-bold text-pine-950 md:text-base">
                      {s.title}
                    </h3>
                  </div>
                </div>
                <p className="mt-5 flex-1 text-[13px] leading-7 text-ink-700">
                  {s.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Achievements */}
        <FadeUp delay={0.1} className="mt-10">
          <div className="border-l-4 border-gold-500 bg-white px-7 py-6 shadow-soft md:px-9 md:py-7">
            <p className="text-[10px] font-bold tracking-[0.35em] text-gold-600">
              ACHIEVEMENTS
            </p>
            <p className="mt-2 font-serif text-lg font-bold text-pine-950 md:text-xl">
              卒業生・修了生の主な実績
            </p>
            <p className="mt-4 text-[13px] leading-7 tracking-[-0.01em] text-ink-700 text-pretty">
              {achievementsText}
            </p>
          </div>
        </FadeUp>

        {/* Major employers / paths */}
        <FadeUp delay={0.1} className="mt-14 text-center">
          <p className="font-serif text-xl font-bold text-pine-950 md:text-2xl">
            主な就職先・目指せる進路
          </p>
        </FadeUp>
        <Stagger gap={0.06} className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {futures.map((f) => (
            <StaggerItem key={f.title}>
              <div className="group relative h-44 overflow-hidden shadow-soft md:h-56">
                <Image
                  src={f.img}
                  alt={f.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine-950/90 via-pine-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-serif text-base font-bold text-white md:text-lg">
                    {f.title}
                  </p>
                  <p className="mt-1 text-[10px] leading-4 text-white/75 md:text-[11px]">
                    {f.desc}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <FadeUp delay={0.1} className="mt-12 text-center">
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/stable-staff"
              className="group inline-flex items-center gap-3 rounded-full bg-pine-800 px-7 py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-pine-700 hover:shadow-lift"
            >
              JRA厩務員を目指す方へ
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </Link>
            <Link
              href="/jockey"
              className="group inline-flex items-center gap-3 rounded-full border-2 border-pine-800 px-7 py-3.5 text-sm font-bold text-pine-800 transition hover:bg-pine-50"
            >
              騎手を目指す方へ
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
            </Link>
          </div>
        </FadeUp>
      </Section>


      {/* BAJIGAKU IN NUMBERS */}
      <section id="numbers" className="relative overflow-hidden bg-black py-16 md:py-24">
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/DSC_2533.jpg)" }}
        />
        <div aria-hidden className="absolute inset-0 bg-black/35" />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionTitle
            dark
            en="BAJIGAKU IN NUMBERS"
            align="center"
            title="数字で見るバジガク"
          />
          <Stagger className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {stats.map((s) => (
              <StaggerItem key={s.label} className="text-center">
                <p className="font-serif text-4xl font-bold text-sun-400 md:text-5xl">
                  <Counter to={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm font-bold text-white">{s.label}</p>
                <p className="mt-1 text-[11px] text-white/60">{s.note}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <FadeUp delay={0.1}>
            <p className="mt-10 text-center text-[11px] text-white/50">
              ※在籍馬数・入学者数などは時期により変動します。
            </p>
          </FadeUp>
        </div>
      </section>

      {/* BIG CTA */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/DSC_0047-2.jpg)" }}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-pine-950/85 via-pine-950/75 to-pine-950/90"
        />
        <div className="relative mx-auto max-w-7xl px-6">
          <FadeUp className="text-center">
            <p className="text-[11px] font-bold tracking-[0.4em] text-gold-400">
              GET STARTED
            </p>
            <h2 className="mt-4 font-serif text-2xl font-bold leading-snug text-white md:text-4xl">
              気になったら、
              <br className="md:hidden" />
              まずは資料とオープンキャンパスへ。
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/85 md:text-[15px]">
              バジガクの空気は、来て、見て、馬に触れてみるのがいちばん伝わります。資料請求は1分程度で完了。オープンキャンパスは定期開催、JR東京駅からの無料送迎つきです。
            </p>
          </FadeUp>
          <Stagger className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
            <StaggerItem>
              <a
                href={site.forms.shiryo}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full bg-sun-500 p-8 text-pine-950 shadow-lift transition-transform duration-300 hover:-translate-y-1.5 md:p-9"
              >
                <p className="text-[10px] font-bold tracking-[0.35em] opacity-70">
                  PAMPHLET
                </p>
                <p className="mt-3 font-serif text-xl font-bold md:text-2xl">
                  学校案内・資料請求（無料）
                </p>
                <p className="mt-3 text-xs leading-6 opacity-80 md:text-[13px]">
                  学校案内や募集要項を最短3日でお届け。入力は1分程度で完了します。
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold">
                  資料を請求する
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </span>
              </a>
            </StaggerItem>
            <StaggerItem>
              <Link
                href="/opencampus"
                className="group block h-full bg-white p-8 text-pine-950 shadow-lift transition-transform duration-300 hover:-translate-y-1.5 md:p-9"
              >
                <p className="text-[10px] font-bold tracking-[0.35em] text-gold-600">
                  OPEN CAMPUS
                </p>
                <p className="mt-3 font-serif text-xl font-bold md:text-2xl">
                  学校見学・オープンキャンパス
                </p>
                <p className="mt-3 text-xs leading-6 text-ink-700 md:text-[13px]">
                  施設見学から乗馬体験までまるごと1日。定期開催・完全予約制です。
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-gold-600">
                  見学を予約する
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                </span>
              </Link>
            </StaggerItem>
          </Stagger>
          <FadeUp delay={0.15}>
            <p className="mt-10 text-center text-sm leading-7 text-white/75">
              お電話でのご相談は
              <a
                href={`tel:${site.tel}`}
                className="mx-2 font-bold tracking-wider text-sun-400 hover:underline"
              >
                {site.tel}
              </a>
              まで。
              <a
                href={site.forms.contact}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 underline decoration-white/40 underline-offset-4 transition hover:text-white"
              >
                お問い合わせフォーム
              </a>
              は24時間受付です。
            </p>
          </FadeUp>
        </div>
      </section>
    </>
  );
}

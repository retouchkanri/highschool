import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { Section, SectionTitle } from "@/components/Section";
import { FadeUp, ScaleIn, SlideIn, Stagger, StaggerItem } from "@/components/motion";
import Counter from "@/components/Counter";
import CTABand from "@/components/CTABand";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/course" },
  title: {
    absolute: "学校紹介｜乗馬・JRA厩務員・騎手｜東関東馬事高等学院（通称：バジガク）",
  },
  description:
    "関東・関西で有名な馬事学院では、「乗馬、競走馬、JRA厩務員、騎手を目指せる馬の高校」として、千葉県山武市にある馬の高校。通信制高校との連携で、全寮制で毎日馬を学べる馬の高校です。一人ひとりの目標に合わせて馬の仕事や進学を目指せるコースをご紹介します。",
  keywords: [
    "馬を学べる高校",
    "馬の高校",
    "乗馬高校",
    "JRA厩務員",
    "騎手",
    "競走馬",
    "馬の仕事",
    "リタッチ",
    "馬",
    "引退馬",
    "保護",
    "担当馬",
    "農業高校",
    "馬術部",
    "厩務員になるには",
  ],
};

/* ── コース比較テーブル ───────────────────── */

const compareCourses = [
  {
    icon: "/images/course_icon_green.png",
    en: "RIDING",
    title: "一般高校乗馬コース",
    anchor: "#ippan",
  },
  {
    icon: "/images/course_icon_brown.png",
    en: "GROOM",
    title: "競走馬厩務員コース",
    anchor: "#kyumuin",
  },
  {
    icon: "/images/course_icon_orange-2.png",
    en: "JOCKEY",
    title: "騎手受験特別コース",
    anchor: "#jockey",
  },
];

const compareRows = [
  {
    label: "こんな人に",
    cells: [
      "馬が好き、乗馬を楽しみたい、馬に関わる将来を見つけたい方",
      "競走馬に関わる仕事がしたい、厩務員や牧場スタッフを目指す方",
      "JRA競馬学校・地方競馬の騎手課程受験合格を本気で目指したい方",
    ],
  },
  {
    label: "選択できる時期",
    cells: [
      "入学時に自動選択（騎手以外）",
      "2年次に希望選択（進路面談）",
      "入学時に選択（出願時に審査あり）",
    ],
  },
  {
    label: "学びの中心",
    cells: [
      "基礎・応用馬術、馬術大会への出場、引退競走馬の再調教など",
      "飼養管理・馬匹管理・騎乗運動管理、（引退）競走馬の騎乗訓練など",
      "筆記・面接・運動機能・騎乗適性などのJRA・地方競馬の騎手受験対策",
    ],
  },
  {
    label: "目指せる主な進路",
    cells: [
      "乗馬クラブ・観光牧場・養老牧場・大学進学・一般就職",
      "JRA厩務員・地方厩務員生産牧場・育成牧場・競走馬関連施設",
      "JRA日本中央競馬会騎手・NAR地方競馬騎手（各競馬場所属）",
    ],
  },
  {
    label: "資格取得・受験",
    cells: [
      "乗馬ライセンス・騎乗者資格・家畜商免許・馬術選手としての活躍",
      "3年次にJRA競馬学校厩務員課程を受験（希望や面談により相談可能）",
      "1年次の夏にJRA競馬学校騎手課程を受験・地方競馬教養センターへの挑戦",
    ],
  },
];

/* ── 一般高校乗馬コース ───────────────────── */

const ippanFeatures = [
  {
    no: "01",
    img: "/images/ippan_001_1.jpg",
    alt: "担当馬と触れ合う生徒",
    title: (
      <>
        まったくの未経験でも大丈夫。
        <br />
        「担当馬」と一緒に、自分のペースで。
      </>
    ),
    body: (
      <>
        <p>
          入学者の多くは、乗馬未経験からのスタート。一人ひとりの経験や目標に合わせて学ぶため、初めてでも安心です。入学後は自分の「担当馬」を持ち、毎日のお世話や騎乗を通して、馬との信頼関係を育んでいきます。
        </p>
        <p className="mt-4">
          1歳の若馬から養老馬まで、さまざまな馬と出会えるのも本校ならでは。「将来はまだ決まっていない」でも大丈夫。馬と過ごす3年間の中で、好きなこと、得意なこと、そして自分らしい未来を見つけていきます。
        </p>
      </>
    ),
  },
  {
    no: "02",
    img: "/images/ippan_002_1.jpg",
    alt: "馬術大会に出場する生徒と馬",
    title: (
      <>
        馬術大会に何度でも挑戦。
        <br />
        大会出場費用は、学校が全額負担。
      </>
    ),
    body: (
      <>
        <p>
          本校では、日々の騎乗授業で身につけた技術を試す場として、さまざまな馬術大会への出場機会を設けています。エントリー費・登録費・馬の輸送費など、大会出場にかかる諸経費は学校が全額負担。技術の成長に合わせて、積極的に挑戦できます。
        </p>
        <p className="mt-4">
          入学時は未経験だった生徒も、成長に応じて大会出場を目指すことができ、全国高校生馬術選手権大会への出場実績もあります。また、騎乗レベルに応じた乗馬ライセンスの取得も可能です。大会への出場や成績は高校の履修科目として単位認定。馬術への挑戦が、高校卒業の学びにもつながります。
        </p>
      </>
    ),
  },
  {
    no: "03",
    img: "/images/ippan_003_1-2.jpg",
    alt: "引退競走馬のリトレーニングに取り組む生徒",
    title: (
      <>
        引退競走馬に、新しい未来を。
        <br />
        Retouchと連携し「リトレーニング」を学ぶ。
      </>
    ),
    body: (
      <>
        <p>
          本校では、引退馬支援団体Retouchと連携し、数多くの引退競走馬と関わりながら、競走馬から乗用馬へと転用する「リトレーニング」を実践的に学びます。速く走ることを仕事としてきた競走馬に、人との新しい関わり方や乗用馬として必要なことを一つずつ教えていく。生徒自身が日々の手入れや運動、騎乗を重ね、馬とともに成長していきます。
        </p>
        <p className="mt-4">
          リトレーニングした馬と馬術大会への出場を目指すことも。学んだ技術が、引退競走馬の新たな活躍の場と未来をつくる。それも、本校だからこそ経験できる学びです。
        </p>
      </>
    ),
  },
  {
    no: "04",
    img: "/images/ippan_001_3.jpg",
    alt: "馬場での騎乗練習",
    title: (
      <>
        3年間の経験を、そのまま進学・就職へ。
        <br />
        大学進学から、全国の馬業界まで幅広い進路。
      </>
    ),
    body: (
      <>
        <p>
          3年間で馬術大会への出場や競技実績を積み重ね、大学馬術部へのスポーツ推薦進学を目指すこともできます。実際に推薦で大学へ進学し、卒業後も馬術を続けている卒業生がいます。
        </p>
        <p className="mt-4">
          就職を希望する生徒は、在学中に複数の乗馬クラブ・観光牧場・生産牧場・育成牧場などでインターンシップを経験。実際の仕事や職場環境を確かめながら、自分に合った就職先を見つけていきます。高校3年間で積み重ねた「馬の経験」を、大学進学にも、馬業界への就職にもつなげられる。一人ひとりの希望に合わせて、その先の進路までサポートします。
        </p>
      </>
    ),
  },
];

const ippanDay = [
  {
    slot: "朝",
    title: "飼付と馬房管理",
    desc: "担当馬の朝ごはんや健康チェック、馬房掃除から一日が始まります。馬の小さな変化にも気を配りながら、命を預かる責任感を養います。",
  },
  {
    slot: "午前",
    title: "高校授業",
    desc: "中央国際高等学校との連携による高校授業を実施。1日2〜3時間の授業に集中し、高校卒業資格に必要な単位の修得を目指します。",
  },
  {
    slot: "午後",
    title: "騎乗レッスンと実習",
    desc: "一人ひとりの経験や技術レベルに応じた騎乗レッスンを実施。馬術技術を磨くとともに、馬装や騎乗後の手入れなども学びます。",
  },
  {
    slot: "夕方",
    title: "飼付と馬のケア",
    desc: "夕方の飼付や馬房掃除、馬の健康チェックを行います。「また明日ね」のあいさつで、馬と過ごした充実の一日を締めくくります。",
  },
];

const ippanSkills = [
  "基礎・応用馬術（馬場・障害）",
  "馬の手入れ・馬装技術",
  "飼養管理・健康管理の知識",
  "引退競走馬の転用調教技術",
  "馬術大会への出場経験",
  "乗馬ライセンス・騎乗者資格",
  "馬の行動を読み取る観察力",
  "責任感・協調性・自己管理力",
];

/* ── 競走馬厩務員コース（概要） ─────────────── */

const kyumuinSteps = [
  {
    no: "01",
    en: "CURRICULUM",
    title: "「3つの管理」を実践で学ぶ",
    desc: "飼養管理（エサと健康）・馬匹管理（手入れと馬房）・騎乗運動管理（調教騎乗）。学校所有の現役競走馬「バジガク」たち約20頭とともに、厩務員の仕事をまるごと実践で身につけます。",
  },
  {
    no: "02",
    en: "TRAINING",
    title: "トレセン近郊・北海道での実習",
    desc: "トレーニングセンター近郊での実習や、北海道の牧場での研修も。競走馬の現場の空気を肌で感じながら、教室では身につかない実践力と、現場ならではの判断力を磨いていきます。",
  },
  {
    no: "03",
    en: "CHALLENGE",
    title: "3年次、JRA競馬学校へ挑戦",
    desc: "2年次10月にコースを選択し、実践経験を重ねたうえで、希望者は3年次にJRA競馬学校 厩務員課程を受験。日々の積み重ねが、そのまま受験への最短ルートになります。",
  },
];

/* ── 騎手受験特別コース（概要） ─────────────── */

const jockeyPoints = [
  {
    no: "01",
    en: "EXAM PREP",
    title: "一人ひとりに合わせた騎手受験対策",
    desc: "筆記・面接・運動機能検査・騎乗適性など、騎手課程の試験内容に合わせて対策。一人ひとりの得意・不得意を把握し、必要な力を段階的に伸ばしていきます。",
  },
  {
    no: "02",
    en: "DAILY TRAINING",
    title: "毎日の生活が、騎手になるためのトレーニング",
    desc: "毎日の騎乗に加え、フィジカルトレーニングや体重管理も実施。全寮制だからこそ、食事・運動・生活習慣まで含めて、騎手受験に向けた自己管理能力を身につけます。",
  },
  {
    no: "03",
    en: "CHALLENGE",
    title: "1年次から、JRA競馬学校へ挑戦",
    desc: "入学後から受験準備を重ね、1年次の夏にはJRA競馬学校 騎手課程の受験に挑戦。JRAだけでなく、地方競馬の騎手という進路も視野に入れながら、一人ひとりの可能性を広げます。",
  },
];

/* ── 共通カリキュラム ─────────────────────── */

const kyotsuItems = [
  {
    no: "01",
    en: "LICENSE",
    title: "在学中に挑戦できる\n資格取得",
    desc: "乗馬ライセンス（全国乗馬倶楽部振興協会）、騎乗者資格（日本馬術連盟）、家畜商免許など、騎乗レベルや目標に合わせて資格取得に挑戦できます。",
  },
  {
    no: "02",
    en: "FIELD LEARNING",
    title: "現場で学ぶ\n実習・校外学習",
    desc: "競馬場や牧場など、学校を飛び出して学ぶ機会も大切な授業のひとつ。実際の馬業界や仕事に触れ、教室だけでは得られない経験を積みます。",
  },
  {
    no: "03",
    en: "INTERNSHIP",
    title: "全国の馬業界で\nインターンシップ",
    desc: "全国の牧場・乗馬クラブなどとのネットワークを活かし、在学中に複数の現場でインターンシップを経験。自分に合った仕事や職場を見極めます。",
  },
  {
    no: "04",
    en: "HIGH SCHOOL STUDY",
    title: "馬を学びながら、\n高校卒業資格を取得",
    desc: "連携する中央国際高等学校の高校授業と、馬に関する専門的な学びを両立。卒業に必要な学習を進めながら、思う存分馬に向き合えます。",
  },
];

const highSchoolClasses = [
  {
    no: "01",
    en: "ONLINE CLASSES",
    title: "1日約2.5時間の高校授業",
    desc: "本校の高校授業は、連携する中央国際高等学校のインターネット授業が中心。1日約2.5時間で高校の学びを進め、残りの時間はすべて馬にあてられます。",
  },
  {
    no: "02",
    en: "LEARNING-BASED CREDIT",
    title: "単位取得しやすい履修科目",
    desc: "高校授業そのものが学習の負担にならないよう、目的に合わせた履修科目を選定できるため、勉強が苦手でも単位をスムーズに取得できます。",
  },
  {
    no: "03",
    en: "TEACHER SUPPORT",
    title: "スタッフによる各サポート",
    desc: "ネット授業のサポートはもちろん、レポート指導や学習の進め方についてもスタッフが指導。卒業までの3年間、一人ひとりの学びにしっかり伴走します。",
  },
  {
    no: "04",
    en: "SCHOOLING",
    title: "年1回のスクーリングへ",
    desc: "連携校により実施されるスクーリング授業を実施。千葉県の「御宿」にて、宿泊型のスクーリング合宿は、まるで修学旅行のような雰囲気で楽しく学べます。",
  },
];

/** Keep the last N Japanese characters from wrapping alone (orphan prevention). */
function keepTail(text: string, n = 4) {
  if (text.length <= n) return text;
  return (
    <>
      {text.slice(0, -n)}
      <span className="whitespace-nowrap">{text.slice(-n)}</span>
    </>
  );
}

const lifeSkills = [
  {
    no: "01",
    en: "MONEY",
    title: "お金を「使う・貯める・守る・増やす」の学び",
    desc: "給与明細の見方から、貯蓄、金利（単利・複利）・利息、金融、投資、不動産のことまで、社会人になって必要になる「お金の基本」を学び、自分で考えて判断する力を身につけられるようお金の授業を実施。",
  },
  {
    no: "02",
    en: "BUSINESS",
    title: "「働く側」から「経営する側」まで考える力を育む",
    desc: "労働者・経営者・投資家、それぞれの立場や役割を学習。牧場や乗馬クラブなどを題材にした「バーチャル経営」にも挑戦し、売上・経費・利益・給与など、仕事と経営の仕組みをしっかりと学んでいきます。",
  },
  {
    no: "03",
    en: "LAW & COMPLIANCE",
    title: "知らなかったでは済まされない、法律の基本と解釈",
    desc: "民法・刑法・コンプライアンスなど、社会生活に関わる法律の基礎を学びます。契約・解約、未成年者契約、トラブルや犯罪に関する基本的な仕組み等、社会人として自身を守れる知識の備えをしっかり学ぶ。",
  },
  {
    no: "04",
    en: "CONTRACT",
    title: "契約書を「読んで考える」本質の理解力の向上",
    desc: "就職、賃貸、自動車、携帯電話、ローンなど、社会に出ればさまざまな契約と関わります。契約・解約・解除の違いや、実印・認印・押印・捺印・割印など、社会生活で必ず必要となる契約の仕組みを学ぶ。",
  },
  {
    no: "05",
    en: "TAX & SOCIAL INSURANCE",
    title: "「給料支給額からなぜ引かれる？」を理解する",
    desc: "住民税・消費税・源泉税・自動車税などの税金から、健康保険・年金などの社会保険まで。給与明細を題材に、「働いたら、実際にいくら手元に残るのか」を理解できる力。社会保険や給料の仕組みを理解。",
  },
  {
    no: "06",
    en: "INSURANCE & RISK",
    title: "もしもの時、自分を守る仕組みの構築に備える",
    desc: "生命保険・損害保険・自動車保険・車両保険・賠償責任など、身近な保険の役割を学習。「何となく加入する」のではなく、必要性や補償内容を自分で考えられる保険の基礎知識を身につけ理解し契約をする。",
  },
  {
    no: "07",
    en: "SOCIAL RESPONSIBILITY",
    title: "社会のルールを理解し、社会を歩む力と判断力",
    desc: "法令遵守、SNSの使い方、反社会的勢力との関係など、社会人として知っておくべきルールやリスクについて学びます。正しい知識を持ち、「していいこと・いけないこと」を自分で判断できる力を養います。",
  },
  {
    no: "08",
    en: "MANNERS & HUMANITY",
    title: "最後に大切なのは、「人としての魅力」を養う。",
    desc: "挨拶、言葉遣い、礼儀、時間を守ること、感謝すること、約束を守ること。そして、周囲の人から「かわいがられる人間性」全寮制での共同生活を通して、社会から信頼される人へと促す本校での道徳学習。",
  },
];

function FlowArrow() {
  return (
    <div
      aria-hidden
      className="flex items-center justify-center text-2xl font-bold text-gold-500 lg:px-1"
    >
      <span className="rotate-90 lg:rotate-0">→</span>
    </div>
  );
}

export default function CoursePage() {
  return (
    <>
      <PageHero
        image="/images/course_001_1-2.jpg"
        en="COURSES"
        title="コース紹介"
        lead="乗馬も、競走馬も、騎手への夢も。「馬が好き」の先に、3つの道。高校卒業資格を取りながら、夢中をまっすぐ究められるコースをご案内します。"
        crumbs={[{ label: "HOME", href: "/" }, { label: "コース紹介" }]}
      />

      {/* コース比較 */}
      <Section id="hikaku" className="scroll-mt-20 texture-paper">
        <SectionTitle
          en="COURSE COMPARISON"
          align="center"
          title="3つのコースを、ひと目で。"
          lead={
            <>
              入学時に、将来を決めていなくても大丈夫。
              <br />
              馬と過ごす高校生活の中で、自分の得意なことや、本当にやりたいことを見つけていく。馬術競技への挑戦、競馬業界への就職、騎手への挑戦、大学進学など、一人ひとりの可能性を広げ、自分らしい未来へとつなげていきます。（※騎手希望の場合は、入学1年目より騎手受験特別コースの選択が必須です。）
            </>
          }
        />
        <FadeUp delay={0.1} className="mt-12">
          <p className="mb-5 text-center text-[11px] font-bold tracking-[0.3em] text-gold-600">
            3つのコース比較
          </p>
          <div className="overflow-x-auto bg-white shadow-soft">
            <table className="w-full min-w-[860px] border-collapse text-left">
              <thead>
                <tr className="bg-pine-800 text-white">
                  <th scope="col" className="w-36 px-5 py-5 align-bottom">
                    <span className="text-[10px] font-bold tracking-[0.3em] text-gold-300">
                      比較項目
                    </span>
                  </th>
                  {compareCourses.map((c) => (
                    <th key={c.title} scope="col" className="px-5 py-5 align-top">
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white">
                          <Image
                            src={c.icon}
                            alt=""
                            width={30}
                            height={30}
                            className="h-[30px] w-[30px] object-contain"
                          />
                        </span>
                        <span>
                          <span className="block text-[10px] font-bold tracking-[0.3em] text-gold-300">
                            {c.en}
                          </span>
                          <span className="mt-1 block font-serif text-sm font-bold md:text-[15px]">
                            {c.title}
                          </span>
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row, i) => (
                  <tr
                    key={row.label}
                    className={i % 2 === 0 ? "bg-white" : "bg-cream-100/60"}
                  >
                    <th
                      scope="row"
                      className="whitespace-nowrap border-t border-cream-300 px-5 py-5 align-top font-serif text-sm font-bold text-pine-950"
                    >
                      {row.label}
                    </th>
                    {row.cells.map((cell, j) => (
                      <td
                        key={j}
                        className="border-t border-cream-300 px-5 py-5 align-top text-[13px] leading-6 text-ink-700"
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr className="bg-white">
                  <th scope="row" className="border-t border-cream-300 px-5 py-5" />
                  {compareCourses.map((c) => (
                    <td key={c.title} className="border-t border-cream-300 px-5 py-5">
                      <Link
                        href={c.anchor}
                        className="group inline-flex items-center gap-2 text-xs font-bold text-gold-600"
                      >
                        このページで詳しく見る
                        <span className="transition-transform duration-300 group-hover:translate-y-1">
                          ↓
                        </span>
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </FadeUp>
        <FadeUp delay={0.15}>
          <div className="mx-auto mt-8 flex max-w-3xl flex-col items-center gap-3 border border-gold-500/40 bg-white px-6 py-6 text-center shadow-soft md:flex-row md:gap-5 md:text-left">
            <span className="shrink-0 rounded-full bg-pine-800 px-4 py-1.5 text-[11px] font-bold tracking-widest text-gold-300">
              3コース共通
            </span>
            <p className="text-[13px] leading-6 text-ink-700 md:text-sm">
              どのコースを選んでも、中央国際高等学校との連携により
              <span className="font-bold text-pine-950">高校卒業資格</span>
              を取得できます。高校授業は1日2〜3時間だから、残りの時間はまるごと馬の学びへ。
            </p>
          </div>
        </FadeUp>
      </Section>

      {/* 一般高校乗馬コース */}
      <Section id="ippan" className="scroll-mt-20 bg-cream-100">
        <div className="mx-auto max-w-3xl text-center">
          <SectionTitle
            en="GENERAL RIDING COURSE"
            align="center"
            title="一般高校乗馬コース"
            lead="馬と高校生活を楽しみながら、自分らしい進路を見つけていく3年間。馬とともに過ごし、毎日、馬たちとたっぷりの時間を過ごせるコースです。"
          />
        </div>

        {/* photo strip */}
        <Stagger className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            {
              img: "/images/ippan_001_1.jpg",
              cap: "入学したらひとりに1頭、「担当馬」がつきます",
            },
            {
              img: "/images/ippan_001_2.jpg",
              cap: "毎日たっぷり、馬と過ごす時間があります",
            },
            {
              img: "/images/ippan_001_3.jpg",
              cap: "1歳の若馬から養老馬まで、多彩な馬たちと",
            },
          ].map((p) => (
            <StaggerItem key={p.img}>
              <figure className="overflow-hidden bg-white shadow-soft">
                <div className="relative h-52 overflow-hidden md:h-56">
                  <Image
                    src={p.img}
                    alt={p.cap}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <figcaption className="px-5 py-4 text-[12px] font-medium leading-5 text-ink-700">
                  {p.cap}
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>

        {/* features */}
        <div className="mt-20 space-y-16 md:space-y-24">
          {ippanFeatures.map((f, i) => (
            <div
              key={f.no}
              className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16"
            >
              <SlideIn
                direction={i % 2 === 0 ? -1 : 1}
                className={i % 2 === 0 ? "" : "lg:order-2"}
              >
                <div className="relative overflow-hidden shadow-lift">
                  <Image
                    src={f.img}
                    alt={f.alt}
                    width={1200}
                    height={800}
                    className="h-72 w-full object-cover md:h-96"
                  />
                  <span className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-pine-950/85 font-serif text-sm font-bold text-gold-300 backdrop-blur-sm">
                    {f.no}
                  </span>
                </div>
              </SlideIn>
              <FadeUp
                delay={0.1}
                className={i % 2 === 0 ? "" : "lg:order-1"}
              >
                <p className="text-[11px] font-bold tracking-[0.4em] text-gold-600">
                  FEATURE {f.no}
                </p>
                <h3 className="mt-3 font-serif text-xl font-bold leading-relaxed text-pine-950 md:text-2xl">
                  {f.title}
                </h3>
                <div className="mt-3 h-[3px] w-16 rule-gold" />
                <div className="mt-6 text-sm leading-8 text-ink-700 md:text-[15px]">
                  {f.body}
                </div>
              </FadeUp>
            </div>
          ))}
        </div>

        {/* 一日の学び */}
        <div className="mt-20 md:mt-24">
          <FadeUp className="text-center">
            <p className="text-[11px] font-bold tracking-[0.4em] text-gold-600">
              DAILY LEARNING
            </p>
            <h3 className="mt-3 font-serif text-xl font-bold text-pine-950 md:text-2xl">
              一般高校乗馬コースの「一日の学び」
            </h3>
            <div className="mx-auto mt-4 h-[3px] w-16 rule-gold" />
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-ink-700">
              一日は、馬に始まり、馬に終わります。騎乗・馬の管理・高校授業・実践学習など、馬を中心とした充実した毎日の中で、一人ひとりの目標や成長に合わせた学びを実践します。
            </p>
          </FadeUp>
          <Stagger className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {ippanDay.map((d, i) => (
              <StaggerItem key={d.title} className="h-full">
                <div className="flex h-full flex-col border-t-[3px] border-gold-500 bg-white p-5 shadow-soft">
                  <div className="flex items-baseline justify-between">
                    <span className="font-serif text-sm font-bold text-gold-600">
                      {d.slot}
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.25em] text-ink-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h4 className="mt-2 font-serif text-[15px] font-bold text-pine-950">
                    {d.title}
                  </h4>
                  <p className="mt-2 flex-1 text-[12px] leading-5 text-ink-700">
                    {d.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <FadeUp delay={0.1}>
            <p className="mt-4 text-center text-[11px] text-ink-500">
              ※一日の流れは一例です。学年・時期・目標により異なります。
            </p>
          </FadeUp>
        </div>

        {/* 身につくスキル */}
        <FadeUp delay={0.1} className="mt-14 text-center">
          <p className="text-[11px] font-bold tracking-[0.4em] text-gold-600">SKILLS</p>
          <h3 className="mt-3 font-serif text-lg font-bold text-pine-950 md:text-xl">
            3年間で身につくスキル
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {ippanSkills.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gold-500/50 bg-white px-4 py-1.5 text-[11px] font-bold text-pine-800"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="mx-auto mt-4 max-w-3xl text-[11px] leading-6 text-ink-500">
            ※身につくスキルの一例です。一人ひとりの経験や目標に応じた学習プランで、着実な成長をサポートします。馬に乗るだけではなく、馬を理解し、馬を育て、人としても成長する。そんな3年間が、バジガクにはあります。
          </p>
        </FadeUp>
      </Section>

      {/* 競走馬厩務員コース（概要） */}
      <Section id="kyumuin" className="scroll-mt-20 bg-white">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionTitle
              en="RACEHORSE GROOM COURSE"
              title="競走馬厩務員コース"
              lead="1年次は「一般高校乗馬コース」で学び、2年次より「競走馬厩務員コース」を選択可能です。競走馬の取り扱いを学び、実際の牧場でのインターンシップに出向き、高校3年生次には、前期・後期の2回、JRA競馬学校の厩務員課程受験合格を目指すことができます。また万が一の不合格でもそのまま競走馬の牧場への就職が可能です。"
            />
            <FadeUp delay={0.1}>
              <div className="mt-8 flex items-center gap-6 border-l-[3px] border-gold-500 bg-cream-100 px-6 py-5">
                <div>
                  <Counter
                    to={72}
                    suffix="名"
                    className="font-serif text-4xl font-bold text-pine-950"
                  />
                  <p className="mt-1 text-[11px] font-bold text-ink-700">
                    JRA競馬学校合格実績
                  </p>
                </div>
                <p className="text-[12px] leading-5 text-ink-700">
                  平成28年以降、高校部門・専門部門の在学生ならびに卒業生におけるJRA競馬学校の厩務員課程合格実績数となります。
                </p>
              </div>
            </FadeUp>
          </div>
          <ScaleIn className="overflow-hidden shadow-lift">
            <Image
              src="/images/kyumuin_002_1.jpg"
              alt="現役競走馬の騎乗訓練に取り組む生徒"
              width={1200}
              height={800}
              className="h-72 w-full object-cover md:h-96"
            />
          </ScaleIn>
        </div>

        <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {kyumuinSteps.map((s) => (
            <StaggerItem key={s.no} className="h-full">
              <div className="flex h-full flex-col border border-cream-300 bg-cream-100 p-7 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-2xl font-bold text-gold-500">
                    {s.no}
                  </span>
                  <span className="text-[10px] font-bold tracking-[0.3em] text-gold-600">
                    {s.en}
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-lg font-bold text-pine-950">
                  {s.title}
                </h3>
                <p className="mt-4 flex-1 text-[13px] leading-7 text-ink-700">
                  {s.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <FadeUp delay={0.15} className="mt-12 text-center">
          <Link
            href="/stable-staff"
            className="group inline-flex items-center gap-3 rounded-full bg-pine-800 px-9 py-4 text-sm font-bold text-white shadow-soft transition hover:bg-pine-700 hover:shadow-lift md:text-base"
          >
            競走馬厩務員コースを詳しく見る
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">
              →
            </span>
          </Link>
        </FadeUp>
      </Section>

      {/* 騎手受験特別コース（概要） */}
      <section
        id="jockey"
        className="relative scroll-mt-20 overflow-hidden bg-pine-950 py-16 md:py-24"
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url(/images/tokubetsu_001_1.jpg)" }}
        />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionTitle
            dark
            en="JOCKEY COURSE"
            align="center"
            title="騎手受験特別コース"
            lead={
              <>
                「騎手になりたい。」その夢に、本気で挑める学習環境。最短で本校の1年次にJRA・地方競馬の騎手を目指せるよう、入学時から騎手受験を見据え、騎乗技術はもちろん、体力・学力・面接・体重管理まで、一人ひとりに合わせた徹底した受験対策を行います。
                <br />
                <br />
                入学後、最初の大きな目標となるのが、1年次のJRA競馬学校
                騎手課程への挑戦。学校生活そのものを、騎手になるための成長につなげていきます。
              </>
            }
          />

          <FadeUp delay={0.1} className="mx-auto mt-12 max-w-md text-center">
            <div className="flex items-baseline justify-center gap-1">
              <Counter
                to={38}
                className="font-serif text-6xl font-bold text-white md:text-7xl"
              />
              <span className="font-serif text-2xl font-bold text-gold-400">
                名
              </span>
            </div>
            <p className="mt-2 text-sm font-bold text-white">騎手課程 合格実績</p>
            <p className="mt-1 text-[11px] text-white/60">
              ※実績はJRA・地方競馬合算
            </p>
          </FadeUp>

          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {jockeyPoints.map((p) => (
              <StaggerItem key={p.title} className="h-full">
                <div className="flex h-full flex-col border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
                  <p className="text-[10px] font-bold tracking-[0.35em] text-gold-400">
                    {p.no}｜{p.en}
                  </p>
                  <h3 className="mt-3 font-serif text-lg font-bold text-white">
                    {p.title}
                  </h3>
                  <div className="mt-4 h-[3px] w-10 rule-gold" />
                  <p className="mt-5 flex-1 text-[13px] leading-7 text-white/80">
                    {p.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <FadeUp delay={0.15}>
            <div className="mx-auto mt-14 max-w-4xl">
              <p className="text-center text-sm leading-8 text-white/80 md:text-[15px]">
                一人で挑ませない。学校全体で夢を支える。騎乗技術、受験勉強、体力づくり、体重管理。騎手になるために必要なことは、一つではありません。担任・騎乗講師・寮スタッフが連携し、日々の学校生活から受験当日まで一人ひとりをサポート。「騎手になりたい」という夢に、学校全体で向き合います。
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Link
                  href="/jockey"
                  className="group inline-flex items-center gap-3 rounded-full bg-sun-500 px-7 py-3.5 text-sm font-bold text-pine-950 shadow-soft transition hover:bg-sun-400 hover:shadow-lift"
                >
                  騎手受験特別コースを詳しく見る
                  <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                    →
                  </span>
                </Link>
                <Link
                  href="/jockey-camp"
                  className="inline-flex items-center gap-3 rounded-full border-2 border-white/70 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  騎手受験事前合宿（中3対象）
                </Link>
              </div>
              <p className="mt-4 text-center text-[11px] leading-5 text-white/60">
                ※出願には体重45kg以下などの条件があります。詳しくは募集要項・専用ページをご確認ください。
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 共通カリキュラム */}
      <Section id="kyotsu" className="scroll-mt-20 texture-paper">
        <SectionTitle
          en="COMMON CURRICULUM"
          align="center"
          title="どのコースでも、共通で学べること。"
          lead="選ぶコースや目指す進路は違っても、学びの土台は同じです。資格取得、校外実習、インターンシップ、高校授業、そして社会に出るための学びまで。3年間を通して、将来につながる力を身につけます。"
        />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {kyotsuItems.map((item) => (
            <StaggerItem key={item.no} className="h-full">
              <div className="flex h-full flex-col bg-white px-6 py-7 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                <span className="text-[10px] font-bold tracking-[0.25em] text-gold-600">
                  {item.no}｜{item.en}
                </span>
                <h3 className="mt-3 min-h-[3.25rem] font-serif text-lg font-bold leading-snug text-pine-950 whitespace-pre-line">
                  {item.title}
                </h3>
                <div className="mt-3 h-[3px] w-10 rule-gold" />
                <p className="mt-4 flex-1 text-[13px] leading-[1.7] tracking-[-0.02em] text-ink-700 text-pretty">
                  {keepTail(item.desc)}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        {/* 本校の高校授業について */}
        <div className="mt-20 md:mt-24">
          <SectionTitle
            en="HIGH SCHOOL STUDY"
            align="center"
            title="本校で行う高校授業について"
            lead="高校卒業に必要な学習は、連携する中央国際高等学校のしくみで進めます。全日制のような重い時間割ではなく、馬にたっぷり向き合えるように設計された学びのスタイルです。"
          />
          <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {highSchoolClasses.map((c) => (
              <StaggerItem key={c.no} className="h-full">
                <div className="flex h-full flex-col bg-white px-6 py-7 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
                  <span className="text-[10px] font-bold tracking-[0.25em] text-gold-600">
                    {c.no}｜{c.en}
                  </span>
                  <h3 className="mt-3 font-serif text-lg font-bold text-pine-950">
                    {c.title}
                  </h3>
                  <div className="mt-3 h-[3px] w-10 rule-gold" />
                  <p className="mt-4 flex-1 text-[13px] leading-[1.7] tracking-[-0.02em] text-ink-700 text-pretty">
                    {keepTail(c.desc)}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* LIFE & SOCIAL SKILLS */}
      <section className="relative overflow-hidden bg-pine-950 py-16 md:py-24">
        <div
          aria-hidden
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{ backgroundImage: "url(/images/DSC_0028.jpg)" }}
        />
        <div className="relative mx-auto max-w-7xl px-6">
          <SectionTitle
            dark
            en="LIFE & SOCIAL SKILLS"
            align="center"
            title={
              <>
                馬の技術だけではない。
                <br />
                「社会で生きる力」まで学ぶ。
              </>
            }
            lead="高校を卒業すれば、その先には大学進学、就職、そして一人の社会人としての生活が待っています。本校が育てたいのは、「馬に乗れる人」だけではありません。お金、契約、税金、保険、法律、仕事、人との関わり方——。社会に出てから「知らなかった」で困らないために、学校生活の中で社会の仕組みを実践的に学ぶ、独自の特別授業を行います。"
          />

          <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {lifeSkills.map((s) => (
              <StaggerItem key={s.no} className="h-full">
                <div className="flex h-full flex-col border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition duration-300 hover:border-gold-400/40">
                  <p className="text-[10px] font-bold tracking-[0.3em] text-gold-400">
                    {s.no}｜{s.en}
                  </p>
                  <h3 className="mt-3 font-serif text-base font-bold leading-snug text-white">
                    {s.title}
                  </h3>
                  <div className="mt-3 h-[2px] w-8 rule-gold" />
                  <p className="mt-4 flex-1 text-[13px] leading-6 text-white/75">
                    {s.desc}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <FadeUp delay={0.15}>
            <div className="mx-auto mt-16 max-w-3xl text-center">
              <p className="text-sm font-bold leading-8 text-white md:text-base">
                馬から学び、社会を学ぶ。
                <br />
                馬の技術は、将来の武器に。
                <br />
                社会の知識は、自分を守る力に。
                <br />
                人としての魅力は、一生の財産に。
              </p>
              <p className="mt-6 text-sm leading-8 text-white/75">
                本校の3年間は、高校を卒業するためだけの3年間ではありません。
                <br />
                卒業後、自分で考え、自分で選び、自分の人生を歩んでいくための3年間です。
              </p>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* コース選択の流れ */}
      <Section id="flow" className="scroll-mt-20 bg-white">
        <SectionTitle
          en="HOW TO CHOOSE"
          align="center"
          title="コース選択の流れ"
          lead="入口の選択は、たった2つ。あとは馬と過ごしながら、担任と一緒に少しずつ道を決めていけば大丈夫です。"
        />
        <Stagger className="mt-14 grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-2">
          {/* STEP 1 */}
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col border border-cream-300 bg-white p-7 shadow-soft">
              <p className="text-[10px] font-bold tracking-[0.35em] text-gold-600">
                STEP 01
              </p>
              <h3 className="mt-2 font-serif text-lg font-bold text-pine-950">
                入学時に、2つから選ぶ
              </h3>
              <p className="mt-3 text-[13px] leading-6 text-ink-700">
                在学中に騎手（JRA・地方競馬）を目指すなら「騎手受験特別コース」、それ以外の方は「一般高校乗馬コース」からのスタートです。
              </p>
              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3 bg-pine-50 px-4 py-3">
                  <Image
                    src="/images/course_icon_green.png"
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                  <div>
                    <p className="text-[13px] font-bold text-pine-950">
                      一般高校乗馬コース
                    </p>
                    <p className="text-[11px] text-ink-500">
                      馬に親しむことから、焦らず騎乗を始める
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-cream-100 px-4 py-3">
                  <Image
                    src="/images/course_icon_orange-2.png"
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                  <div>
                    <p className="text-[13px] font-bold text-pine-950">
                      騎手受験特別コース
                    </p>
                    <p className="text-[11px] text-ink-500">
                      1年目の夏、JRA競馬学校 騎手課程受験に挑戦
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </StaggerItem>

          <FlowArrow />

          {/* STEP 2 */}
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col border border-cream-300 bg-white p-7 shadow-soft">
              <p className="text-[10px] font-bold tracking-[0.35em] text-gold-600">
                STEP 02
              </p>
              <h3 className="mt-2 font-serif text-lg font-bold text-pine-950">
                2年次以降、道を広げる
              </h3>
              <p className="mt-3 text-[13px] leading-6 text-ink-700">
                競走馬に関わりたくなったら、2年次10月以降に「競走馬厩務員コース」へ。乗馬コースを続けて馬術を深めるのも、もちろん王道です。
              </p>
              <div className="mt-5 space-y-3">
                <div className="flex items-center gap-3 bg-cream-100 px-4 py-3">
                  <Image
                    src="/images/course_icon_brown.png"
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                  <div>
                    <p className="text-[13px] font-bold text-pine-950">
                      競走馬厩務員コース
                    </p>
                    <p className="text-[11px] text-ink-500">
                      1年次で磨いた乗馬を土台に、競走馬の騎乗訓練へ
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-pine-50 px-4 py-3">
                  <Image
                    src="/images/course_icon_green.png"
                    alt=""
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                  <div>
                    <p className="text-[13px] font-bold text-pine-950">
                      一般高校乗馬コースを継続
                    </p>
                    <p className="text-[11px] text-ink-500">
                      馬術大会への挑戦や、引退馬の転用調教へ
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </StaggerItem>

          <FlowArrow />

          {/* STEP 3 */}
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col border border-cream-300 bg-white p-7 shadow-soft">
              <p className="text-[10px] font-bold tracking-[0.35em] text-gold-600">
                STEP 03
              </p>
              <h3 className="mt-2 font-serif text-lg font-bold text-pine-950">
                3年次、挑戦と進路決定
              </h3>
              <p className="mt-3 text-[13px] leading-6 text-ink-700">
                競走馬厩務員コースの希望者は、3年次にJRA競馬学校 厩務員課程の受験へ。牧場・乗馬クラブへの就職や、進学・一般就職を選ぶ生徒もいます。
              </p>
              <ul className="mt-5 space-y-2.5">
                {[
                  "JRA競馬学校 厩務員課程受験合格（2回の挑戦）",
                  "全国を対象とした地方競馬の厩務員への直接就職",
                  "生産牧場や育成牧場など、競走馬に関連する牧場",
                  "全国の乗馬クラブや観光牧場、養老牧場への就職",
                  "大学、短大、専門学校への進学や一般就職の活動",
                  "当社関連の会社における優先雇用契約、就職内定",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[13px] font-medium leading-6 text-ink-900"
                  >
                    <span
                      aria-hidden
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-gold-500"
                    />
                    {item}
                  </li>
                ))}
                <li className="pl-[18px] text-[13px] font-medium leading-6 text-ink-700">
                  など
                </li>
              </ul>
            </div>
          </StaggerItem>
        </Stagger>

        {/* closing */}
        <div className="mt-20 grid items-center gap-10 lg:grid-cols-2">
          <ScaleIn className="overflow-hidden shadow-lift">
            <Image
              src="/images/ippan_002_1.jpg"
              alt="仲間と馬と過ごすバジガクの高校生活"
              width={1200}
              height={800}
              className="h-64 w-full object-cover md:h-72"
            />
          </ScaleIn>
          <FadeUp delay={0.1}>
            <h3 className="font-serif text-xl font-bold leading-relaxed text-pine-950 md:text-2xl">
              将来のことは、
              <br />
              馬と過ごしながら決めればいい。
            </h3>
            <div className="mt-4 h-[3px] w-16 rule-gold" />
            <p className="mt-6 text-sm leading-8 text-ink-700 md:text-[15px]">
              入学の時点で、将来の答えを用意しておく必要はありません。馬と仲間と先生に囲まれた3年間が、進みたい道を少しずつ照らしてくれます。進路選びは焦らず、一緒に考えていきましょう。
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
              <Link
                href="/admissions"
                className="group inline-flex items-center gap-3 rounded-full bg-pine-800 px-7 py-3.5 text-sm font-bold text-white shadow-soft transition hover:bg-pine-700 hover:shadow-lift"
              >
                募集要項を見る
                <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                  →
                </span>
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center gap-3 rounded-full border-2 border-pine-800 px-7 py-3.5 text-sm font-bold text-pine-800 transition hover:bg-pine-50"
              >
                本校の特徴を見る
              </Link>
            </div>
          </FadeUp>
        </div>
      </Section>

      {/* 資料請求・オープンキャンパス slim banner */}
      <section id="shiryo" className="scroll-mt-20 bg-cream-100 py-10 md:py-12">
        <div className="mx-auto max-w-7xl px-6">
          <FadeUp>
            <div className="flex flex-col items-center justify-between gap-6 border border-gold-500/40 bg-white px-7 py-7 shadow-soft md:flex-row md:px-10">
              <div className="text-center md:text-left">
                <p className="text-[10px] font-bold tracking-[0.35em] text-gold-600">
                  NEXT STEP
                </p>
                <p className="mt-2 font-serif text-lg font-bold text-pine-950 md:text-xl">
                  まずは、バジガクの空気にふれてみませんか。
                </p>
                <p className="mt-1 text-[12px] text-ink-700">
                  資料請求は無料。オープンキャンパスでは、馬たちが待っています。
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={site.forms.shiryo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-sun-500 px-6 py-3 text-sm font-bold text-pine-950 shadow-soft transition hover:bg-sun-400 hover:shadow-lift"
                >
                  無料で資料請求
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
                <Link
                  href="/opencampus"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-pine-800 px-6 py-3 text-sm font-bold text-pine-800 transition hover:bg-pine-50"
                >
                  オープンキャンパスを見る
                </Link>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <CTABand />
    </>
  );
}

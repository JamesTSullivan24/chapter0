export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-[#080808] to-black text-white">
      {/* HEADER */}
      <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between border-b border-[#ff7a00]/20 bg-black/80 px-8 py-5 backdrop-blur">
        <div>
          <h1 className="text-2xl font-black tracking-[0.25em]">
            CHAPTER:0
          </h1>
          <p className="mt-1 text-xs tracking-[0.3em] text-[#ff7a00]">
            STUDENT MUSIC MEDIA
          </p>
        </div>

        <nav className="hidden gap-8 text-sm font-bold md:flex">
          <a href="#news" className="hover:text-[#ff7a00]">NEWS</a>
          <a href="#pickup" className="hover:text-[#ff7a00]">PICK UP</a>
          <a href="#programs" className="hover:text-[#ff7a00]">PROGRAMS</a>
          <a href="#artists" className="hover:text-[#ff7a00]">ARTISTS</a>
          <a href="#event" className="hover:text-[#ff7a00]">EVENT</a>
        </nav>
      </header>

      {/* HERO */}
      <section className="relative flex h-screen items-end overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>

<div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
<div className="absolute inset-0 bg-[#ff7a00]/10 mix-blend-overlay" />

        <div className="relative z-10 max-w-6xl px-8 pb-24">
          <p className="mb-4 text-sm font-black tracking-[0.5em] text-[#ff7a00]">
            STUDENT CULTURE MEDIA
          </p>

          <h2 className="text-5xl font-black leading-none tracking-[0.15em] md:text-8xl">
            CHAPTER
            <br />
            ZERO
          </h2>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/75">
            若手アーティスト・学生クリエイター・インディーズカルチャーを発信する、
            次世代型音楽メディア。
          </p>
        </div>

      </section>

      {/* NEWS */}
      <section id="news" className="px-8 py-24">
        <SectionTitle label="NEWS" title="Latest Updates" />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <NewsCard
            date="2026.02.28"
            category="EVENT"
            title="美陵音際2026 開催決定"
            text="学生主体でつくる音楽フェスが、2026年11月15日に藤井寺パープルホールで開催決定。"
          />
          <NewsCard
            date="2026.03.29"
            category="ARTIST"
            title="第一弾アーティスト発表"
            text="TRAinnovation、Wa Yo Setの出演が決定。フェスを彩る第一弾ラインナップを公開。"
          />
          <NewsCard
            date="2026.04.18"
            category="CROWDFUNDING"
            title="クラウドファンディング開始"
            text="超早割チケットや限定リストバンドなど、特別なリターンを用意して挑戦開始。"
          />
        </div>
      </section>

      {/* PICK UP */}
      <section id="pickup" className="px-8 py-24">
        <SectionTitle label="PICK UP" title="Feature" />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
          <article className="overflow-hidden rounded-[2rem] border border-orange-500/20 bg-[#050505]">
            <img
              src="/Music.png"
              alt=""
              className="h-[420px] w-full object-cover"
            />

            <div className="p-8">
              <p className="text-sm font-black tracking-[0.35em] text-[#ff7a00]">
                SPECIAL FEATURE
              </p>

              <h4 className="mt-4 text-4xl font-black leading-tight">
                学生がつくる、
                <br />
                新しい音楽フェスのかたち。
              </h4>

              <p className="mt-6 max-w-3xl leading-8 text-white/70">
                Chapter:0は、学生アーティスト・学生クリエイター・インディーズカルチャーの
                “今”を記録し、音楽とメディアの中間地点として発信していくプロジェクトです。
              </p>
            </div>
          </article>

          <div className="space-y-6">
            <SideCard title="美陵音際2026とは" text="学生主体で企画する音楽フェス。" />
            <SideCard title="ライブハウスとメディアの中間地点" text="映像・記事・SNSでカルチャーを届ける。" />
            <SideCard title="インディーズシーンの入口" text="若手アーティストと出会う場所をつくる。" />
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="px-8 py-24">
        <SectionTitle label="PROGRAMS" title="Original Programs" />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <ProgramCard
            title="若者よ、かき鳴らせ"
            text="学生アーティストのライブパフォーマンスを届ける音楽番組。"
          />
          <ProgramCard
            title="放課後jam"
            text="放課後のセッション感や学生の日常を切り取る番組企画。"
          />
          <ProgramCard
            title="関西青春合唱部"
            text="青春と合唱をテーマにした、学生発の音楽コンテンツ。"
          />
        </div>
      </section>

      {/* ARTISTS */}
      <section id="artists" className="px-8 py-24">
  <div className="mb-12">
    <p className="text-sm tracking-[0.4em] text-[#ff7a00]">
      ARTISTS
    </p>

    <h3 className="mt-3 text-6xl font-black">
      Line Up
    </h3>
  </div>

  {/* TRAinnovation */}
  <div className="mb-12 rounded-[2rem] border border-white/10 bg-[#050505] p-8">
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">

      <div className="overflow-hidden rounded-3xl">
        <img
          src="/TRA.jpg"
          alt="TRAinnovation"
          className="h-[700px] w-full object-cover object-[center_10%] transition duration-500 hover:scale-105"
        />
      </div>

      <div>
        <span className="border border-orange-500 px-3 py-2 text-sm font-bold text-[#ff7a00]">
          和楽器ユニット
        </span>

        <h4 className="mt-6 text-5xl font-black">
          TRAinnovation
        </h4>

        <p className="mt-6 text-lg leading-9 text-white/70">
          和をアップデートする和楽器ユニット。
          力強い演奏と圧倒的なライブパフォーマンスで、
          美陵音際2026のステージを彩る。
        </p>

        <a
          href="https://www.instagram.com/trainnovation_official/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block font-bold tracking-[0.3em] text-[#ff7a00]"
        >
          INSTAGRAM →
        </a>

        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10">
          <iframe
            className="aspect-video w-full"
            src="https://www.youtube.com/embed/nHPWis1CI4c"
            title="TRAinnovation"
            allowFullScreen
          />
        </div>
      </div>

    </div>
  </div>

  {/* Wa Yo Set */}
  <div className="rounded-[2rem] border border-white/10 bg-[#050505] p-8">
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">

      <div className="overflow-hidden rounded-3xl">
        <img
          src="/wayo.jpg"
          alt="Wa Yo Set"
          className="h-[700px] w-full object-cover object-[center_5%] transition duration-500 hover:scale-105"
        />
      </div>

      <div>
        <span className="border border-orange-500 px-3 py-2 text-sm font-bold text-[#ff7a00]">
          Jazz / Street Band
        </span>

        <h4 className="mt-6 text-5xl font-black">
          Wa Yo Set
        </h4>

        <p className="mt-6 text-lg leading-9 text-white/70">
          hipでjazzyなストリートバンド。
          独自のグルーヴと世界観で、
          フェスに洗練された音楽体験を生み出す。
        </p>

        <a
          href="https://www.instagram.com/wayoset_jp/"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block font-bold tracking-[0.3em] text-[#ff7a00]"
        >
          INSTAGRAM →
        </a>

        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10">
          <iframe
            className="aspect-video w-full"
            src="https://www.youtube.com/embed/00vG6fadRgA"
            title="Wa Yo Set"
            allowFullScreen
          />
        </div>
      </div>

    </div>
  </div>
</section>
<section className="px-8 py-32">
  <div className="mx-auto max-w-6xl">

    <p className="text-sm font-black tracking-[0.4em] text-[#ff7a00]">
      ABOUT
    </p>

    <h2 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
      WE DOCUMENT
      <br />
      THE NEXT CULTURE.
    </h2>

    <p className="mt-10 max-w-3xl text-lg leading-9 text-white/70">
      Chapter:0は、
      学生アーティスト、学生クリエイター、
      インディーズカルチャーの「今」を記録し、
      発信する音楽メディアです。

      ライブ、映像、イベント、SNS。

      様々な表現を通じて、
      次のカルチャーの入口をつくります。
    </p>
  </div>
</section>
      {/* EVENT */}
      <section id="event" className="px-8 py-24">
        <div className="rounded-[2rem] border border-orange-500/40 bg-[#050505] p-10 md:p-16">
          <p className="text-sm font-black tracking-[0.4em] text-[#ff7a00]">
            EVENT
          </p>

          <h3 className="mt-4 text-5xl font-black leading-tight md:text-7xl">
            美陵音際
            <br />
            2026
          </h3>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            <Info title="DATE" text="2026.11.15 SUN" />
            <Info title="PLACE" text="藤井寺パープルホール" />
            <Info title="PRESENTED BY" text="NOBISHIRO企画 & Chapter:0" />
          </div>

          <button className="mt-12 rounded-full bg-[#ff7a00] px-8 py-4 font-black tracking-[0.15em] text-black transition hover:scale-105 hover:bg-[#ff9c42]">
            TICKET INFO COMING SOON
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-8 py-10 text-white/50">
        <p>© CHAPTER:0</p>
        <p className="mt-2">Student Music Culture Media</p>
      </footer>
    </main>
  );
}

function SectionTitle({ label, title }: { label: string; title: string }) {
  return (
    <div>
      <p className="text-sm font-black tracking-[0.4em] text-[#ff7a00]">
        {label}
      </p>
      <h3 className="mt-3 text-4xl font-black md:text-5xl">{title}</h3>
    </div>
  );
}

function NewsCard({
  date,
  category,
  title,
  text,
}: {
  date: string;
  category: string;
  title: string;
  text: string;
}) {
  return (
<article className="rounded-[2rem] border border-white/10 bg-[#050505] p-7 transition duration-300 hover:-translate-y-2 hover:border-[#ff7a00] hover:shadow-[0_0_40px_rgba(255,122,0,0.2)]">      <p className="text-sm text-white/45">{date}</p>
      <p className="mt-4 text-sm font-black tracking-[0.25em] text-[#ff7a00]">
        {category}
      </p>
      <h4 className="mt-4 text-2xl font-black leading-tight">{title}</h4>
      <p className="mt-4 leading-7 text-white/65">{text}</p>
    </article>
  );
}

function SideCard({ title, text }: { title: string; text: string }) {
  return (
    <article className="rounded-[2rem] border border-white/10 bg-[#050505] p-7 transition-all duration-300  hover:-translate-y-2 hover:border-[#ff7a00] hover:shadow-[0_0_40px_rgba(255,122,0,0.15)]">
      <p className="text-sm font-black tracking-[0.3em] text-[#ff7a00]">
        FEATURE
      </p>
      <h4 className="mt-4 text-2xl font-black">{title}</h4>
      <p className="mt-4 leading-7 text-white/60">{text}</p>
    </article>
  );
}

function ProgramCard({ title, text }: { title: string; text: string }) {
  return (
    <article className="rounded-[2rem] border border-white/10 bg-[#050505] p-8 transition-all duration-300  hover:-translate-y-2 hover:border-[#ff7a00] hover:shadow-[0_0_40px_rgba(255,122,0,0.15)]">
      <p className="text-sm font-black tracking-[0.3em] text-[#ff7a00]">
        PROGRAM
      </p>
      <h4 className="mt-4 text-3xl font-black leading-tight">{title}</h4>
      <p className="mt-5 leading-7 text-white/65">{text}</p>
    </article>
  );
}

function ArtistFeature({
  image,
  name,
  tag,
  text,
  instagram,
  youtubeId,
  imagePosition = "center",
  reverse = false,
}: {
  image: string;
  name: string;
  tag: string;
  text: string;
  instagram: string;
  youtubeId: string;
  imagePosition?: string;
  reverse?: boolean;
}) {
  return (
    <article
      className={`grid gap-8 rounded-[2rem] border border-white/10 bg-[#050505] p-6 md:grid-cols-2 md:p-8 ${
        reverse ? "md:[&>div:first-child]:order-2" : ""
      }`}
    >
      <a
        href={instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="group overflow-hidden rounded-[1.5rem]"
      >
<img
  src={image}
  alt={name}
  className={`h-[420px] w-full object-cover transition duration-500 group-hover:scale-110 ${imagePosition === "top" ? "object-top" : "object-center"}`}
/>
      </a>

      <div className="flex flex-col justify-between gap-6">
        <div>
          <p className="inline-block border border-orange-500 px-3 py-1 text-sm font-bold text-[#ff7a00]">
            {tag}
          </p>

          <h4 className="mt-5 text-4xl font-black">{name}</h4>

          <p className="mt-5 leading-8 text-white/70">{text}</p>

          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block text-sm font-bold tracking-[0.2em] text-[#ff7a00] hover:text-orange-300"
          >
            INSTAGRAM →
          </a>
        </div>

        <div className="overflow-hidden rounded-[1.5rem] border border-white/10">
          <iframe
            className="aspect-video w-full"
            src={`https://www.youtube.com/embed/${youtubeId}`}
            title={name}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </article>
  );
}

function Info({ title, text }: { title: string; text: string }) {
  return (
    <div>
      <p className="text-sm font-black tracking-[0.3em] text-[#ff7a00]">
        {title}
      </p>
      <p className="mt-3 text-xl font-bold">{text}</p>
    </div>
  );
}
import { ArrowRight, BookOpen, Car, ChevronUp, Clock, Mail, MapPin, Phone, Printer } from "lucide-react";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { BookList } from "@/components/BookList";
import { Icon } from "@/components/icons";
import { genres, hero, navItems, news, services, shop } from "@/data/site";

const telLink = `tel:${shop.tel.replace(/-/g, "")}`;
const mapQuery = encodeURIComponent(`${shop.address} ${shop.name}`);

function SectionTitle({ en, ja, light = false }: { en: string; ja: string; light?: boolean }) {
  return (
    <div className="mb-10 text-center lg:mb-14">
      <p className={`text-sm font-bold tracking-[0.3em] ${light ? "text-white/80" : "text-brand"}`}>{en}</p>
      <h2 className={`mt-2 text-2xl font-bold tracking-wider lg:text-4xl ${light ? "text-white" : "text-brand-dark"}`}>{ja}</h2>
      <span className={`mx-auto mt-4 block h-1 w-12 rounded-full ${light ? "bg-white" : "bg-brand"}`} aria-hidden="true" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2">
        本文へスキップ
      </a>
      <Header />

      <main id="main">
        {/* ============ メインビジュアル ============ */}
        <section id="top" className="relative flex min-h-[88svh] items-center overflow-hidden bg-brand-dark lg:min-h-svh">
          {/* 写真差し替え：public/images/hero.svg（写真なら hero.jpg にして data/site.ts も変更） */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hero.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-brand-dark/75 lg:bg-transparent lg:bg-gradient-to-r lg:from-brand-dark/90 lg:via-brand-dark/60 lg:to-brand-dark/10" aria-hidden="true" />
          <div className="relative mx-auto w-full max-w-6xl px-5 pt-16">
            <Reveal>
              <p className="mb-4 inline-block rounded-full border border-white/60 px-4 py-1 text-sm tracking-widest text-white">
                島根県松江市の本屋さん
              </p>
              <h1 className="whitespace-pre-line text-[2.15rem] font-bold leading-tight tracking-wider text-white sm:text-5xl lg:text-7xl">
                {hero.catchcopy}
              </h1>
              <p className="mt-6 whitespace-pre-line text-base leading-loose text-white/90 lg:text-lg">{hero.lead}</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#genres"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-brand-dark shadow-lg transition hover:bg-brand-light"
                >
                  ジャンルから探す <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href="#access"
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-white px-8 py-4 font-bold text-white transition hover:bg-white/10"
                >
                  店舗案内 <MapPin className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ============ お知らせ ============ */}
        <section id="news" className="px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-4xl">
            <Reveal>
              <SectionTitle en="NEWS" ja="お知らせ" />
              <ul className="divide-y divide-slate-200 border-y border-slate-200">
                {news.map((n) => (
                  <li key={n.title} className="flex flex-col gap-1 py-5 sm:flex-row sm:items-center sm:gap-6">
                    <div className="flex items-center gap-3">
                      <time className="font-medium text-slate-600" dateTime={n.date.replace(/\./g, "-")}>
                        {n.date}
                      </time>
                      <span className="w-24 rounded bg-brand-light px-2 py-0.5 text-center text-xs font-bold text-brand-dark">{n.category}</span>
                    </div>
                    <p className="text-ink">{n.title}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* ============ ジャンルから探す ============ */}
        <section id="genres" className="bg-brand-light px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionTitle en="GENRE" ja="ジャンルから探す" />
              <p className="-mt-4 mb-10 text-center text-slate-700">
                店内はジャンルごとに色分けしています。
                <br className="sm:hidden" />
                お探しの本の目印にどうぞ。
              </p>
            </Reveal>
            <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
              {genres.map((g, i) => (
                <li key={g.id}>
                  <Reveal delay={(i % 4) * 100} className="h-full">
                    <div
                      className="flex h-full flex-col items-center rounded-2xl bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg lg:p-7"
                      style={{ borderTop: `6px solid ${g.color}` }}
                    >
                      <span className="grid h-16 w-16 place-items-center rounded-full" style={{ background: `${g.color}22` }}>
                        <Icon name={g.icon} className="h-8 w-8" color={g.dark} />
                      </span>
                      <h3 className="mt-4 text-base font-bold lg:text-lg" style={{ color: g.dark }}>
                        {g.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">{g.description}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ 新刊・店長のおすすめ ============ */}
        <section id="books" className="px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionTitle en="RECOMMEND" ja="新刊・店長のおすすめ" />
              <BookList />
            </Reveal>
          </div>
        </section>

        {/* ============ サービス紹介 ============ */}
        <section id="services" className="bg-brand-dark px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionTitle en="SERVICE" ja="サービス紹介" light />
            </Reveal>
            <ul className="grid gap-6 sm:grid-cols-2">
              {services.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={(i % 2) * 120} className="h-full">
                    <div className="flex h-full gap-5 rounded-2xl bg-white p-6 lg:p-8">
                      <span className="grid h-14 w-14 flex-none place-items-center rounded-full bg-brand text-white">
                        <Icon name={s.icon} className="h-7 w-7" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-brand-dark lg:text-xl">{s.title}</h3>
                        <p className="mt-2 text-slate-700">{s.description}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============ 店舗案内 ============ */}
        <section id="access" className="px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <SectionTitle en="ACCESS" ja="店舗案内" />
            </Reveal>
            <div className="grid gap-8 lg:grid-cols-2">
              <Reveal>
                <table className="w-full text-left">
                  <caption className="sr-only">店舗情報</caption>
                  <tbody className="divide-y divide-slate-200 border-y border-slate-200">
                    {[
                      { icon: <BookOpen />, th: "店名", td: shop.name },
                      { icon: <MapPin />, th: "住所", td: `${shop.postalCode}\n${shop.address}` },
                      { icon: <Phone />, th: "TEL", td: <a href={telLink} className="text-brand underline underline-offset-4">{shop.tel}</a> },
                      { icon: <Printer />, th: "FAX", td: shop.fax },
                      { icon: <Clock />, th: "営業時間", td: shop.hours },
                      { icon: <Clock />, th: "定休日", td: shop.holiday },
                      { icon: <Car />, th: "駐車場", td: shop.parking },
                    ].map((row) => (
                      <tr key={row.th}>
                        <th scope="row" className="w-32 whitespace-nowrap py-4 pr-4 align-top font-bold text-brand-dark">
                          <span className="flex items-center gap-2 [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-brand" aria-hidden="false">
                            {row.icon}
                            {row.th}
                          </span>
                        </th>
                        <td className="whitespace-pre-line py-4">{row.td}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
              <Reveal delay={150}>
                <div className="overflow-hidden rounded-2xl shadow-md">
                  <iframe
                    title="ちどり書店の地図（Googleマップ）"
                    src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
                    className="h-80 w-full border-0 lg:h-[26rem]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand underline underline-offset-4"
                >
                  Googleマップで開く <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ============ お問い合わせ ============ */}
        <section id="contact" className="bg-brand-light px-5 py-20 lg:py-28">
          <div className="mx-auto max-w-5xl">
            <Reveal>
              <SectionTitle en="CONTACT" ja="お問い合わせ" />
              <p className="-mt-4 mb-10 text-center text-slate-700">
                本のお取り寄せ・在庫の確認など、
                <br className="sm:hidden" />
                お気軽にお問い合わせください。
              </p>
              <div className="grid gap-4 md:grid-cols-3">
                <a href={telLink} className="group flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-sm transition hover:shadow-lg">
                  <Phone className="h-9 w-9 text-brand" aria-hidden="true" />
                  <span className="mt-3 text-sm font-bold text-slate-600">お電話</span>
                  <span className="mt-1 text-2xl font-bold tracking-wider text-brand-dark group-hover:underline">{shop.tel}</span>
                  <span className="mt-1 text-xs text-slate-600">スマホはタップで発信できます</span>
                </a>
                <div className="flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-sm">
                  <Printer className="h-9 w-9 text-brand" aria-hidden="true" />
                  <span className="mt-3 text-sm font-bold text-slate-600">FAX</span>
                  <span className="mt-1 text-2xl font-bold tracking-wider text-brand-dark">{shop.fax}</span>
                </div>
                <a
                  href={`mailto:${shop.email}`}
                  className="group flex flex-col items-center rounded-2xl bg-white p-8 text-center shadow-sm transition hover:shadow-lg"
                >
                  <Mail className="h-9 w-9 text-brand" aria-hidden="true" />
                  <span className="mt-3 text-sm font-bold text-slate-600">メール</span>
                  <span className="mt-1 break-all text-lg font-bold text-brand-dark group-hover:underline">{shop.email}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ============ フッター ============ */}
      <footer className="bg-brand-dark px-5 pb-8 pt-14 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
          <div>
            <p className="flex items-center gap-2 text-2xl font-bold tracking-widest">
              <BookOpen className="h-6 w-6" aria-hidden="true" />
              {shop.name}
            </p>
            <address className="mt-4 not-italic leading-loose text-white/90">
              {shop.postalCode} {shop.address}
              <br />
              TEL {shop.tel}　FAX {shop.fax}
              <br />
              <a href={`mailto:${shop.email}`} className="underline underline-offset-4">
                {shop.email}
              </a>
              <br />
              <a href={shop.url} className="underline underline-offset-4" target="_blank" rel="noopener noreferrer">
                {shop.url}
              </a>
            </address>
          </div>
          <nav aria-label="フッターメニュー">
            <ul className="grid grid-cols-2 gap-3 md:flex md:flex-wrap md:justify-end md:gap-x-8">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-white/90 hover:text-white hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mx-auto mt-12 max-w-6xl border-t border-white/20 pt-6 text-center text-sm text-white/80">© {shop.name}</p>
      </footer>

      <a
        href="#top"
        className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-brand text-white shadow-lg transition hover:bg-brand-dark"
        aria-label="ページの先頭へ戻る"
      >
        <ChevronUp className="h-6 w-6" aria-hidden="true" />
      </a>
    </>
  );
}

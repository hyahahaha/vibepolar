import Link from "next/link";
import { SiteShell } from "./site-shell";

const description = "身近な二択に投票して、全国や地域ごとの回答傾向を地図で楽しむ。";
const title = "みんなちがう。だから、おもしろい。 | VibePolar";
const image = "https://vibepolar.app/assets/og-home.png";

export const metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "https://vibepolar.app/" },
  openGraph: {
    type: "website", locale: "ja_JP", siteName: "VibePolar", title, description,
    url: "https://vibepolar.app/",
    images: [{ url: image, width: 1200, height: 630, alt: "VibePolar - みんなちがう。だから、おもしろい。" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function Home() {
  return (
    <SiteShell>
      <section className="acquisition-hero" aria-labelledby="hero-title">
        <div className="acquisition-copy">
          <p className="eyebrow">VibePolar · iPhone app</p>
          <h1 id="hero-title">みんなちがう。<br />だから、おもしろい。</h1>
          <p className="acquisition-lead">二択で投票。地図で発見。</p>
          <p className="acquisition-description">身近な二択に投票して、全国や地域ごとの回答傾向を地図で楽しむ。</p>
          <a className="primary-link store-link" href="https://apps.apple.com/jp/app/vibepolar/id6791248388">App Storeで見る <span aria-hidden="true">↗</span></a>
          <p className="availability">iPhone · 18歳以上</p>
          <p className="setup-note">
            <Link className="text-link" href="/privacy#update-notice">分析への協力と削除時の照合を延期します</Link><br />
            今回の更新では、削除した投票や質問申請を分析のために照合しません。1.3.0をご利用の方も同様です。
          </p>
        </div>
        <figure className="map-example">
          <figcaption>画面例（説明用の合成データです。<br />表示された票数・割合は<br />実際の投票結果ではありません。）<br />全国の回答傾向</figcaption>
          <img
            src="/assets/national-result.jpg"
            alt="全国の都道府県の回答傾向を青と黄色で示した結果地図"
            width="1124"
            height="2308"
          />
        </figure>
      </section>

      <section className="map-intro" aria-labelledby="map-title">
        <div>
          <p className="eyebrow">Explore the map</p>
          <h2 id="map-title">選択のちがいを、<br />地図から見つけよう。</h2>
        </div>
        <div className="map-intro-copy">
          <p>公開された結果から、全国の都道府県ごとの回答傾向を眺めて、気になる地域を発見。都道府県を選ぶと、市区町村の地域比較も楽しめます。</p>
          <p className="map-note">アプリのバージョンや票数、公開設定によっては、地域ごとの内訳が表示されないことがあります。</p>
        </div>
      </section>

      <section className="weekly-section" aria-labelledby="weekly-title">
        <div className="weekly-heading">
          <div>
            <p className="eyebrow">Questions to explore</p>
            <h2 id="weekly-title">今週の重点質問</h2>
          </div>
          <p>気になる質問を、アプリで探してみよう。</p>
        </div>
        <div className="question-grid">
          <article className="question-card">
            <p className="question-meta"><span>No.2</span> ライフスタイル</p>
            <h3>朝ごはんはパン派？<br />ごはん派？</h3>
            <p className="question-route">Vibe <span>→</span> 気分で探す <span>→</span> ライフスタイル <span>→</span> 質問名</p>
          </article>
          <article className="question-card">
            <p className="question-meta"><span>No.84</span> フード</p>
            <h3>うどんはコシが強い派？<br />やわらかい派？</h3>
            <p className="question-route">Vibe <span>→</span> 気分で探す <span>→</span> フード <span>→</span> 質問名</p>
          </article>
        </div>
        <p className="question-posting">気になる疑問は、自分で二択の質問として投稿できます（審査後に公開）。</p>
      </section>

      <section className="closing-band" aria-labelledby="closing-title">
        <p className="eyebrow">Find your Vibe</p>
        <h2 id="closing-title">あなたの選択から、<br />新しい発見へ。</h2>
        <a className="primary-link store-link" href="https://apps.apple.com/jp/app/vibepolar/id6791248388">App Storeで見る <span aria-hidden="true">↗</span></a>
        <p className="availability">iPhone · 18歳以上</p>
        <p className="setup-note">メールアドレスや表示名の登録は不要です。<br />ご利用には初回設定が必要です。</p>
      </section>
      <section className="data-band" aria-labelledby="data-title">
        <div>
          <p className="eyebrow">Privacy first</p>
          <h2 id="data-title">位置情報は端末内で地域判定に使用</h2>
        </div>
        <div className="data-copy">
          <p>許可された現在地の緯度・経度は、市区町村を判定するためだけに端末内で利用し、VibePolarのデータベースには保存しません。</p>
          <Link className="text-link" href="/privacy">データの取り扱いを確認する</Link>
        </div>
      </section>
    </SiteShell>
  );
}

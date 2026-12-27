import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set(
    "test",
    `${process.pid}-${Date.now()}-${pathname}`,
  );
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`https://vibepolar.app${pathname}`, {
      headers: {
        accept: "text/html",
        host: "vibepolar.app",
        "x-forwarded-host": "vibepolar.app",
        "x-forwarded-proto": "https",
      },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

async function htmlFor(pathname) {
  const response = await render(pathname);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  return response.text();
}

test("server-renders the VibePolar public home page", async () => {
  const html = await htmlFor("/");

  assert.match(html, /<html lang="ja">/);
  assert.match(html, /みんなちがう。/);
  assert.match(html, /だから、おもしろい。/);
  assert.match(html, /画面例（説明用の合成データです。<br\s*\/?>(?:<!-- -->)?表示された票数・割合は<br\s*\/?>(?:<!-- -->)?実際の投票結果ではありません。）/);
  assert.match(html, /全国の回答傾向/);
  assert.match(html, /width="1124" height="2308"/);
  assert.match(html, /朝ごはんはパン派？/);
  assert.match(html, /うどんはコシが強い派？/);
  assert.match(html, /18歳以上/);
  assert.match(html, /気になる疑問は、自分で二択の質問として投稿できます（審査後に公開）。/);
  assert.match(html, /メールアドレスや表示名の登録は不要です。/);
  assert.match(html, /ご利用には初回設定が必要です。/);
  assert.equal((html.match(/href="https:\/\/apps\.apple\.com\/jp\/app\/vibepolar\/id6791248388"/g) ?? []).length, 2);
  assert.match(html, /href="\/privacy"/);
  assert.match(html, /href="\/support"/);
  assert.match(html, /content="https:\/\/vibepolar\.app\/assets\/og-home\.png"/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
});

test("server-renders the privacy policy", async () => {
  const html = await htmlFor("/privacy");

  assert.match(html, /プライバシーポリシー \| VibePolar/);
  assert.match(html, /緯度・経度そのものをVibePolarのデータベースへ/);
  assert.match(html, /匿名アカウントを削除/);
  assert.match(html, /Supabase/);
  assert.match(html, /mailto:vibemap\.support@gmail\.com/);
});

test("server-renders support and account deletion guidance", async () => {
  const html = await htmlFor("/support");

  assert.match(html, /サポート \| VibePolar/);
  assert.match(html, /よくあるご質問/);
  assert.match(html, /マイページ/);
  assert.match(html, /匿名アカウントとデータの削除/);
  assert.match(html, /mailto:vibemap\.support@gmail\.com/);
});


test("static Pages home preserves acquisition content and routes", async () => {
  const html = await readFile(new URL("../docs/index.html", import.meta.url), "utf8");
  for (const phrase of ["みんなちがう。", "だから、おもしろい。", "画面例（説明用の合成データです。", "表示された票数・割合は", "実際の投票結果ではありません。）", "全国の回答傾向", "朝ごはんはパン派？", "うどんはコシが強い派？", "18歳以上", "公開された結果", "地域ごとの内訳が表示されないことがあります", "気になる疑問は、自分で二択の質問として投稿できます（審査後に公開）。", "メールアドレスや表示名の登録は不要です。", "ご利用には初回設定が必要です。"]) {
    assert.ok(html.includes(phrase), phrase);
  }
  assert.equal((html.match(/href="https:\/\/apps\.apple\.com\/jp\/app\/vibepolar\/id6791248388"/g) ?? []).length, 2);
  assert.match(html, /href="privacy\/"/);
  assert.match(html, /href="support\/"/);
  assert.match(html, /https:\/\/vibepolar\.app\/assets\/og-home\.png/);
  assert.match(html, /width="1124" height="2308"/);
  assert.deepEqual(await readFile(new URL("../public/assets/national-result.jpg", import.meta.url)), await readFile(new URL("../docs/assets/national-result.jpg", import.meta.url)));
});

"use client";

import { useState } from "react";

/* ─── i18n content ─── */
const i18n = {
  en: {
    tagline: "Guidebooks answer FAQs.",
    headline: "HostVoice answers\neverything else",
    subline: "In your voice. In 10 seconds.",
    guestLabel: "Guest",
    guestName: "Sarah",
    guestTime: "Just now",
    guestMsg:
      "Hi! What's the WiFi password? Also, where should we park? We're arriving around 3pm tomorrow.",
    replyLabel: "HostVoice",
    replyTag: "AI-generated · your voice",
    replyMsg: `Hey Sarah! 👋

WiFi password is in the Airbnb app under House Manual — look for the network name and password there.

For parking, pull into the left side of the driveway ⬅️ — that's your dedicated spot. You'll see the white door on the left, that's your entrance.

See you tomorrow! Let us know if you need anything before check-in.

Warmly,
Mia & Victor`,
    features: [
      {
        icon: "🏠",
        title: "Knows your property",
        desc: "Parking spots, WiFi, appliances, house rules — every detail, per listing.",
      },
      {
        icon: "🎙️",
        title: "Sounds like you",
        desc: "Your tone, your warmth, your sign-off. Not a call center.",
      },
      {
        icon: "🚨",
        title: "Knows its limits",
        desc: "Handles complaints gracefully. Alerts you when it's time to step in.",
      },
    ],
    cta: "Join the Waitlist",
    ctaSub: "Be first to try it — launching soon.",
    trustLine: "Superhost · 4.93★ · 55 reviews · 2 years",
    trustSub: "Built this for myself. Now sharing it with other hosts.",
    footer: "HostVoice",
    footerSub: "AI reply assistant for Airbnb hosts",
  },
  zh: {
    tagline: "指南手册能回答常见问题。",
    headline: "HostVoice 回答\n所有其他问题",
    subline: "用你的语气，10 秒生成。",
    guestLabel: "房客",
    guestName: "Sarah",
    guestTime: "刚刚",
    guestMsg: "你好！WiFi 密码是什么？还有车停哪里？我们明天下午 3 点左右到。",
    replyLabel: "HostVoice",
    replyTag: "AI 生成 · 你的语气",
    replyMsg: `Hey Sarah! 👋

WiFi 密码在 Airbnb app 的「房屋手册」里，打开就能看到网络名称和密码。

停车的话，开到车道左侧 ⬅️ — 那是你的专属车位。你会看到左边的白色门，那就是入口。

明天见！入住前有任何需要随时告诉我们。

Warmly,
Mia & Victor`,
    features: [
      {
        icon: "🏠",
        title: "了解你的房源",
        desc: "停车位、WiFi、设施、房屋规则 — 每个细节，每个房源。",
      },
      {
        icon: "🎙️",
        title: "像你本人在说话",
        desc: "你的语气、你的温度、你的签名。不像客服中心。",
      },
      {
        icon: "🚨",
        title: "知道自己的边界",
        desc: "能处理投诉，紧急情况自动通知房东介入。",
      },
    ],
    cta: "加入等候列表",
    ctaSub: "即将上线，抢先体验。",
    trustLine: "Superhost · 4.93★ · 55 条评价 · 2 年经验",
    trustSub: "先给自己做的工具，现在分享给其他房东。",
    footer: "HostVoice",
    footerSub: "Airbnb 房东 AI 回复助手",
  },
} as const;

type Locale = keyof typeof i18n;

const TYPEFORM_URL = "https://py9lb58t5ov.typeform.com/to/JMEJ78sp";

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const t = i18n[locale];

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>
      {/* ─── Header ─── */}
      <header
        className="sticky top-0 z-50 backdrop-blur-md border-b"
        style={{
          background: "rgba(250, 247, 242, 0.85)",
          borderColor: "var(--border)",
        }}
      >
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div
            className="text-xl tracking-tight"
            style={{
              fontFamily: "var(--font-fraunces), Fraunces, serif",
              fontWeight: 600,
              color: "var(--sage)",
            }}
          >
            HostVoice
          </div>
          <button
            onClick={() => setLocale(locale === "en" ? "zh" : "en")}
            className="text-sm px-4 py-1.5 rounded-full border transition-all duration-200 cursor-pointer hover:scale-105"
            style={{
              borderColor: "var(--border)",
              color: "var(--charcoal-light)",
              background: "var(--white)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "var(--sage-muted)";
              e.currentTarget.style.color = "var(--sage)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.color = "var(--charcoal-light)";
            }}
          >
            {locale === "en" ? "中文" : "English"}
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6">
        {/* ─── Hero ─── */}
        <section className="pt-20 pb-16 text-center">
          <p
            className="text-lg mb-3 animate-fade-in-up"
            style={{ color: "var(--warm-gray)" }}
          >
            {t.tagline}
          </p>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl leading-[1.1] mb-5 whitespace-pre-line animate-fade-in-up delay-100"
            style={{
              fontFamily: "var(--font-fraunces), Fraunces, serif",
              fontWeight: 700,
              color: "var(--charcoal)",
              letterSpacing: "-0.02em",
            }}
          >
            {t.headline}
          </h1>
          <p
            className="text-xl sm:text-2xl animate-fade-in-up delay-200"
            style={{
              fontFamily: "var(--font-fraunces), Fraunces, serif",
              fontWeight: 400,
              color: "var(--sage)",
              fontStyle: "italic",
            }}
          >
            {t.subline}
          </p>
        </section>

        {/* ─── Demo conversation ─── */}
        <section className="pb-20 animate-fade-in-up delay-300">
          <div
            className="rounded-3xl overflow-hidden shadow-xl"
            style={{
              background: "var(--white)",
              border: "1px solid var(--border)",
              boxShadow:
                "0 4px 6px -1px rgba(0,0,0,0.04), 0 20px 50px -12px rgba(0,0,0,0.08)",
            }}
          >
            {/* Conversation header */}
            <div
              className="px-6 py-4 flex items-center gap-3 border-b"
              style={{
                borderColor: "var(--border)",
                background: "var(--cream)",
              }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm"
                style={{
                  background: "var(--sage-bg)",
                  color: "var(--sage)",
                  fontWeight: 600,
                }}
              >
                S
              </div>
              <div className="flex-1">
                <span
                  className="text-sm font-medium"
                  style={{ color: "var(--charcoal)" }}
                >
                  {t.guestName}
                </span>
                <span
                  className="text-xs ml-2"
                  style={{ color: "var(--warm-gray)" }}
                >
                  {t.guestTime}
                </span>
              </div>
              <span
                className="text-xs px-2 py-0.5 rounded-full"
                style={{
                  background: "var(--sage-bg)",
                  color: "var(--sage)",
                }}
              >
                {t.guestLabel}
              </span>
            </div>

            {/* Guest message */}
            <div className="px-6 py-5" style={{ background: "var(--white)" }}>
              <div
                className="inline-block rounded-2xl rounded-tl-md px-5 py-4 max-w-[85%]"
                style={{
                  background: "var(--cream)",
                  color: "var(--charcoal)",
                  lineHeight: 1.6,
                  fontSize: "0.95rem",
                }}
              >
                {t.guestMsg}
              </div>
            </div>

            {/* Divider with label */}
            <div className="flex items-center gap-3 px-6">
              <div
                className="flex-1 h-px"
                style={{ background: "var(--border)" }}
              />
              <span
                className="text-xs px-3 py-1 rounded-full flex items-center gap-1.5"
                style={{
                  background: "var(--sage-bg)",
                  color: "var(--sage)",
                }}
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full"
                  style={{ background: "var(--sage)" }}
                />
                {t.replyTag}
              </span>
              <div
                className="flex-1 h-px"
                style={{ background: "var(--border)" }}
              />
            </div>

            {/* AI reply */}
            <div className="px-6 py-5" style={{ background: "var(--white)" }}>
              <div className="flex justify-end">
                <div
                  className="inline-block rounded-2xl rounded-tr-md px-5 py-4 max-w-[85%] whitespace-pre-line"
                  style={{
                    background: "var(--sage)",
                    color: "var(--white)",
                    lineHeight: 1.6,
                    fontSize: "0.95rem",
                  }}
                >
                  {t.replyMsg}
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div
              className="px-6 py-3 flex items-center justify-between border-t"
              style={{
                borderColor: "var(--border)",
                background: "var(--cream)",
              }}
            >
              <span className="text-xs" style={{ color: "var(--warm-gray)" }}>
                ⚡ {locale === "en" ? "Generated in ~3 seconds" : "约 3 秒生成"}
              </span>
              <span
                className="text-xs font-medium"
                style={{ color: "var(--sage)" }}
              >
                {locale === "en" ? "Copy & send →" : "复制并发送 →"}
              </span>
            </div>
          </div>
        </section>

        {/* ─── Features ─── */}
        <section className="pb-20">
          <div className="grid sm:grid-cols-3 gap-6">
            {t.features.map((f, i) => (
              <div
                key={i}
                className={`rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 animate-fade-in-up delay-${(i + 4) * 100}`}
                style={{
                  background: "var(--white)",
                  border: "1px solid var(--border)",
                }}
              >
                <div className="text-2xl mb-3">{f.icon}</div>
                <h3
                  className="text-base font-semibold mb-2"
                  style={{
                    fontFamily: "var(--font-fraunces), Fraunces, serif",
                    color: "var(--charcoal)",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--charcoal-light)" }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ─── CTA ─── */}
        <section className="pb-10 text-center animate-fade-in-up delay-700">
          <a
            href={TYPEFORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-10 py-5 rounded-full text-lg font-medium transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
            style={{
              background: "var(--sage)",
              color: "var(--white)",
              boxShadow:
                "0 4px 14px rgba(61, 90, 62, 0.3), 0 1px 3px rgba(61, 90, 62, 0.2)",
            }}
          >
            {t.cta}
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
          <p className="mt-4 text-sm" style={{ color: "var(--warm-gray)" }}>
            {t.ctaSub}
          </p>
        </section>

        {/* ─── Trust ─── */}
        <section
          className="py-14 text-center border-t animate-fade-in-up delay-800"
          style={{ borderColor: "var(--border)" }}
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
            style={{
              background: "var(--amber-light)",
              color: "var(--amber)",
              fontSize: "0.85rem",
              fontWeight: 600,
            }}
          >
            ★ {t.trustLine}
          </div>
          <p
            className="text-sm"
            style={{
              color: "var(--warm-gray)",
              fontStyle: "italic",
            }}
          >
            {t.trustSub}
          </p>
        </section>
      </main>

      {/* ─── Footer ─── */}
      <footer
        className="border-t py-8 text-center"
        style={{ borderColor: "var(--border)" }}
      >
        <p
          className="text-sm"
          style={{
            fontFamily: "var(--font-fraunces), Fraunces, serif",
            color: "var(--sage-muted)",
            fontWeight: 500,
          }}
        >
          {t.footer}
        </p>
        <p className="text-xs mt-1" style={{ color: "var(--warm-gray-light)" }}>
          {t.footerSub}
        </p>
      </footer>
    </div>
  );
}

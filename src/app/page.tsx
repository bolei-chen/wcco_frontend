"use client";

import { useState } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

const translations = {
  zh: {
    brand: "世界运河组织",
    eyebrow: "World Historic and Cultural Canal Cities Cooperation Organization (WCCO)",
    heroTitle: "世界运河组织专家智库",
    heroBody:
      "连接运河历史与未来，汇聚专家、城市与文化伙伴，共同推动交流、保护与可持续发展。",
    cta: "了解更多",
    languageLabel: "中 / EN",
    menuLabel: "全部栏目",
    sections: [
      { id: "structure", label: "组织架构" },
      { id: "release", label: "重磅发布" },
      { id: "events", label: "重要活动" },
      { id: "team", label: "专业团队" },
      { id: "research", label: "研究成果" },
      { id: "annual", label: "年度策划" },
      { id: "world", label: "世界合作" },
      { id: "intl", label: "国际传播" },
      { id: "contact", label: "联系我们" },
    ],
    sectionPlaceholder: "内容即将呈现，敬请期待。",
  },
  en: {
    brand: "World Historic and Cultural Canal Cities Cooperation Organization",
    eyebrow: "World Historic and Cultural Canal Cities Cooperation Organization (WCCO)",
    heroTitle: "WCCO Expert Idea Tank",
    heroBody:
      "Connecting canal heritage to the future—uniting experts, cities, and cultural partners to advance exchange, preservation, and sustainable growth.",
    cta: "Learn more",
    languageLabel: "EN / 中",
    menuLabel: "Menu",
    sections: [
      { id: "structure", label: "Organization" },
      { id: "release", label: "Highlights" },
      { id: "events", label: "Key Events" },
      { id: "team", label: "Expert Team" },
      { id: "research", label: "Research" },
      { id: "annual", label: "Annual Plans" },
      { id: "world", label: "Global Cooperation" },
      { id: "intl", label: "International Outreach" },
      { id: "contact", label: "Contact" },
    ],
    sectionPlaceholder: "Content coming soon. Stay tuned.",
  },
};

export default function HomePage() {
  const [lang, setLang] = useState<"zh" | "en">("zh");
  const t = translations[lang];

  return (
    <>
      <header className="header">
        <div className="brand">{t.brand}</div>
        <nav className="nav">
          <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger
              className="pill menu-trigger"
              aria-label={t.menuLabel}
            >
              {t.menuLabel}
              <span className="chevron" aria-hidden>
                ˇ
              </span>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                className="menu-list"
                side="bottom"
                align="end"
                sideOffset={12}
              >
                {t.sections.map((item) => (
                  <DropdownMenu.Item asChild key={item.id}>
                    <a href={`#${item.id}`} className="menu-item">
                      {item.label}
                    </a>
                  </DropdownMenu.Item>
                ))}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
          <button
            type="button"
            className="pill"
            aria-label="语言切换"
            onClick={() => setLang((prev) => (prev === "zh" ? "en" : "zh"))}
          >
            {t.languageLabel}
          </button>
        </nav>
      </header>

      <main className="main">
        <section id="home" className="hero">
          <div className="hero-inner">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>{t.heroTitle}</h1>
            <p className="muted">{t.heroBody}</p>
          </div>
        </section>

        {t.sections.map((section) => (
          <section key={section.id} id={section.id} className="section">
            <div className="section-inner">
              <h2 className="section-title">{section.label}</h2>
              <p className="muted">{t.sectionPlaceholder}</p>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}


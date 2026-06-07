const SKILLS: Record<string, string[]> = {
  프론트엔드: ["TypeScript", "React", "Next.js", "Tailwind", "Vite", "HTML/CSS"],
  백엔드: ["Node.js", "Supabase", "PostgreSQL", "REST API", "Edge Functions"],
  AI: ["Anthropic SDK", "Claude", "프롬프트 엔지니어링"],
  모바일: ["Swift", "SwiftUI", "iOS App Store"],
  "인프라 / 운영": [
    "Vercel",
    "Cloudflare Pages",
    "Cloudways",
    "Git",
    "한국어 SEO",
  ],
};

type Project = {
  name: string;
  tagline: string;
  role: string;
  stack: string[];
  highlights: string[];
  live?: string;
  links: { label: string; href: string }[];
};

const PROJECTS: Project[] = [
  {
    name: "toolbox-kr",
    tagline: "회원가입 없이 바로 쓰는 무료 웹 도구 모음 (9종) — 라이브 운영 중",
    role: "기획 · 디자인 · 개발 · 배포 · SEO",
    stack: ["HTML", "CSS", "Vanilla JS", "Cloudflare Pages", "한국어 SEO"],
    highlights: [
      "이미지 압축 · PDF 합치기·분할 · QR 생성 · 연봉 실수령액 계산 등 9개 도구를 단일 도메인으로 운영",
      "모든 처리를 브라우저에서 클라이언트 사이드로 — 파일이 서버에 안 올라가서 프라이버시 안전",
      "네이버 서치콘솔 인증 · JSON-LD · OpenGraph · 다크 모드 기본 · 모바일 반응형까지 풀스택 SEO",
    ],
    live: "https://toolbox-kr.com",
    links: [{ label: "라이브 보기", href: "https://toolbox-kr.com" }],
  },
  {
    name: "LoopStudio AI",
    tagline: "병원 카톡 문의 응대를 AI가 24시간 대신 — 라이브 운영 중인 의료 챗봇 SaaS",
    role: "기획 · 개발 · 운영",
    stack: ["Anthropic SDK", "Node.js", "카카오 비즈니스 채널", "Netlify"],
    highlights: [
      "강남 피부과 대상 24시간 카톡 상담 자동화 — 새벽·주말 인입 모두 AI가 1차 응대",
      "버튼식 FAQ가 아닌 맥락 기반 자연어 응답 (Claude 호출 + 도메인 프롬프트 튜닝)",
      "의료 안전 가드레일: 진단 / 추측 금지 + 예약·상담 필요 시 직원 채널로 자동 핸드오프",
    ],
    live: "https://loopstudio-ai.netlify.app/",
    links: [{ label: "라이브 보기", href: "https://loopstudio-ai.netlify.app/" }],
  },
  {
    name: "꼬리웃",
    tagline: "반려동물 보호자를 위한 위치 기반 SNS 커뮤니티",
    role: "기획 · 풀스택 개발",
    stack: ["React", "Vite", "Supabase", "Leaflet", "Tailwind"],
    highlights: [
      "이메일·소셜 로그인, 실시간 피드, 위치 기반 산책 메이트 매칭 구현",
      "Supabase Auth + Row Level Security로 권한 모델 직접 설계",
      "Leaflet 지도 위 마커 인터랙션 / 클러스터링 UI 구성",
    ],
    links: [],
  },
  {
    name: "떡상AI",
    tagline: "한국어 헤드라인 떡상 확률 분석기 (Claude 기반)",
    role: "기획 · 풀스택 개발 · 비즈모델",
    stack: ["Next.js 15", "React 19", "TypeScript", "Anthropic SDK"],
    highlights: [
      "릴스·쇼츠·스레드 헤드라인을 한국 알고리즘 기준 0~100점으로 채점",
      "Claude Opus 호출 + 시스템 프롬프트 캐시로 입력 토큰 90% 절감",
      "월 ₩9,900 / ₩29,900 SaaS 구독 모델 설계 (요청 원가 ~₩55)",
    ],
    links: [],
  },
  {
    name: "Curanima",
    tagline: "iOS 셀프케어 앱 — App Store 출시",
    role: "기획 · 디자인 · 앱 개발",
    stack: ["Swift", "SwiftUI", "iOS"],
    highlights: [
      "셀프케어 루틴 · 무드 트래킹 · 단기 챌린지 중심 UX",
      "디자인 시스템 직접 구축 (컬러 · 타이포 · 컴포넌트)",
      "App Store 심사 통과 및 실제 배포 운영 경험",
    ],
    links: [],
  },
];

export default function Home() {
  return (
    <>
      {/* Sticky top nav */}
      <header className="sticky top-0 z-30 border-b border-zinc-800/60 bg-zinc-950/70 backdrop-blur-md">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <a href="#top" className="text-sm font-semibold tracking-tight text-zinc-100">
            김종원<span className="text-zinc-500">.dev</span>
          </a>
          <div className="hidden gap-6 text-xs text-zinc-400 sm:flex">
            <a href="#about" className="hover:text-zinc-100">About</a>
            <a href="#stack" className="hover:text-zinc-100">Stack</a>
            <a href="#projects" className="hover:text-zinc-100">Projects</a>
            <a href="#contact" className="hover:text-zinc-100">Contact</a>
          </div>
        </nav>
      </header>

      <main id="top" className="relative mx-auto max-w-4xl px-6 pb-32 pt-20 sm:pt-28">
        <div className="hero-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px]" />

        {/* Hero */}
        <section className="mb-32">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-xs font-medium text-zinc-400">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
            </span>
            풀스택 개발자 · 새 기회 검토 중
          </div>
          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-blue-400 bg-clip-text text-transparent">
              김종원
            </span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-zinc-300 sm:text-xl">
            제품을 출시까지 가져가는 개발자입니다. 라이브 운영 중인{" "}
            <span className="text-zinc-100">한국어 웹 도구 사이트</span>부터{" "}
            <span className="text-zinc-100">iOS App Store 출시 앱</span> · AI SaaS · 위치 기반 SNS까지 —
            기획·개발·배포를 끝까지 책임지고 끝낸 경험을 들고 다닙니다.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 text-sm">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-2.5 font-medium text-white transition hover:from-violet-400 hover:to-blue-400"
            >
              프로젝트 보기
              <span aria-hidden>↓</span>
            </a>
            <a
              href="mailto:com951016@naver.com"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/60 px-5 py-2.5 font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-900"
            >
              com951016@naver.com
            </a>
            <a
              href="https://github.com/loopstudio1016"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/60 px-5 py-2.5 font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-900"
            >
              GitHub
              <span aria-hidden>↗</span>
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="mb-32 scroll-mt-20">
          <h2 className="mb-8 text-xs font-semibold uppercase tracking-widest text-zinc-500">
            About
          </h2>
          <div className="space-y-5 text-lg leading-relaxed text-zinc-300">
            <p>
              한 사람이 제품을 책임지고 출시까지 가져가야 하는 환경에서 일해왔습니다.
              기획 결정 · 스택 선택 · DB 모델 · 배포 · SEO · CS · 가격 정책까지 —
              어떤 결정이 다음 한 달을 좌우하는지 직접 부딪혀가며 익혔습니다.
            </p>
            <p>
              현재는 강남 피부과를 위한 AI 카톡 상담봇 서비스(LoopStudio)를 운영하면서,
              한국어 시장에 특화된 마이크로 SaaS · 웹 도구들을 함께 빌드하고 있습니다.
            </p>
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className="mb-32 scroll-mt-20">
          <h2 className="mb-8 text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Stack
          </h2>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-800 sm:grid-cols-2">
            {Object.entries(SKILLS).map(([group, items]) => (
              <div key={group} className="bg-zinc-950 p-6">
                <h3 className="mb-3 text-sm font-medium text-zinc-200">{group}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-zinc-800 bg-zinc-900 px-2 py-1 text-xs text-zinc-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mb-32 scroll-mt-20">
          <div className="mb-10 flex items-baseline justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Projects
            </h2>
            <p className="text-xs text-zinc-500">총 {PROJECTS.length}개</p>
          </div>
          <div className="space-y-6">
            {PROJECTS.map((p) => (
              <article
                key={p.name}
                className="group relative rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 transition-all hover:border-violet-500/40 hover:bg-zinc-900/70 sm:p-8"
              >
                {p.live && (
                  <div className="absolute right-6 top-6 sm:right-8 sm:top-8">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400 ring-1 ring-inset ring-emerald-500/30">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                      라이브
                    </span>
                  </div>
                )}
                <h3 className="mb-1 pr-20 text-2xl font-bold tracking-tight text-zinc-100">
                  {p.name}
                </h3>
                <p className="mb-5 text-xs text-zinc-500">{p.role}</p>
                <p className="mb-5 text-base leading-relaxed text-zinc-300">{p.tagline}</p>
                <ul className="mb-6 space-y-2 text-sm leading-relaxed text-zinc-400">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-zinc-600" />
                      <span className="flex-1">{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="mb-5 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-md border border-zinc-800 bg-zinc-950/60 px-2 py-1 text-xs text-zinc-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                {p.links.length > 0 && (
                  <div className="flex flex-wrap gap-4 border-t border-zinc-800 pt-5">
                    {p.links.map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target={l.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          l.href.startsWith("http") ? "noopener noreferrer" : undefined
                        }
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-400 transition hover:text-violet-300"
                      >
                        {l.label}
                        <span aria-hidden>→</span>
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="relative scroll-mt-20 overflow-hidden rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-900 to-violet-950/40 p-8 sm:p-12"
        >
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-500">
            Contact
          </h2>
          <p className="mb-3 text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
            채용 · 협업 제안 환영합니다.
          </p>
          <p className="mb-8 text-base text-zinc-400">메일 주시면 빠르게 회신드립니다.</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:com951016@naver.com"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-blue-500 px-5 py-2.5 text-sm font-medium text-white transition hover:from-violet-400 hover:to-blue-400"
            >
              메일 보내기
              <span aria-hidden>→</span>
            </a>
            <a
              href="https://github.com/loopstudio1016"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/50 px-5 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-zinc-600 hover:bg-zinc-900"
            >
              GitHub
              <span aria-hidden>↗</span>
            </a>
          </div>
          <p className="mt-8 text-xs text-zinc-500">
            com951016@naver.com · github.com/loopstudio1016
          </p>
        </section>
      </main>

      <footer className="border-t border-zinc-900 py-8">
        <p className="mx-auto max-w-4xl px-6 text-xs text-zinc-600">
          © 2026 김종원 · Built with Next.js + Tailwind on Vercel
        </p>
      </footer>
    </>
  );
}

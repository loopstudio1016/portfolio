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
    links: [{ label: "라이브", href: "https://toolbox-kr.com" }],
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
    <main className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
      {/* Hero */}
      <section className="mb-24">
        <p className="mb-3 text-sm font-medium tracking-wide text-zinc-500">
          풀스택 개발자
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl">
          김종원
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-zinc-700">
          제품을 출시까지 가져가는 개발자입니다. 라이브 운영 중인 한국어 웹 도구 사이트
          (toolbox-kr)부터 iOS 앱(App Store 출시)·AI SaaS·위치 기반 SNS까지 — 기획·개발·
          배포를 끝까지 책임지고 끝낸 경험을 들고 다닙니다.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <a
            href="mailto:jongwon@ivynet.co.kr"
            className="text-zinc-900 underline-offset-4 hover:underline"
          >
            jongwon@ivynet.co.kr
          </a>
          <a
            href="https://github.com/loopstudio1016"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-900 underline-offset-4 hover:underline"
          >
            GitHub
          </a>
          <a
            href="#projects"
            className="text-zinc-900 underline-offset-4 hover:underline"
          >
            프로젝트 ↓
          </a>
        </div>
      </section>

      {/* About */}
      <section className="mb-24">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-500">
          About
        </h2>
        <div className="space-y-4 text-base leading-relaxed text-zinc-700">
          <p>
            한 사람이 제품을 책임지고 출시까지 가져가야 하는 환경에서 일해왔습니다.
            기획 결정 · 스택 선택 · DB 모델 · 배포 · SEO · CS · 가격 정책까지 —
            어떤 결정이 다음 한 달을 좌우하는지 직접 부딪혀가며 익혔습니다.
          </p>
          <p>
            현재는 강남 피부과를 위한 AI 카톡 상담봇 서비스(LoopStudio)를 운영하면서,
            한국어 시장에 특화된 마이크로 SaaS·웹 도구들을 함께 빌드하고 있습니다.
          </p>
        </div>
      </section>

      {/* Stack */}
      <section className="mb-24">
        <h2 className="mb-6 text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Stack
        </h2>
        <dl className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
          {Object.entries(SKILLS).map(([group, items]) => (
            <div key={group}>
              <dt className="mb-2 text-sm font-medium text-zinc-900">{group}</dt>
              <dd className="flex flex-wrap gap-1.5">
                {items.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-zinc-100 px-2 py-1 text-xs text-zinc-700"
                  >
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Projects */}
      <section id="projects" className="mb-24">
        <h2 className="mb-6 text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Projects
        </h2>
        <div className="space-y-12">
          {PROJECTS.map((p) => (
            <article key={p.name} className="border-t border-zinc-200 pt-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="text-2xl font-semibold tracking-tight text-zinc-900">
                    {p.name}
                  </h3>
                  {p.live && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-inset ring-emerald-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      라이브 운영 중
                    </span>
                  )}
                </div>
                <p className="text-xs text-zinc-500">{p.role}</p>
              </div>
              <p className="mb-4 text-base text-zinc-700">{p.tagline}</p>
              <ul className="mb-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-zinc-600">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <div className="mb-3 flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md bg-zinc-100 px-2 py-1 text-xs text-zinc-700"
                  >
                    {s}
                  </span>
                ))}
              </div>
              {p.links.length > 0 && (
                <div className="flex gap-4 text-sm">
                  {p.links.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      target={l.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        l.href.startsWith("http") ? "noopener noreferrer" : undefined
                      }
                      className="text-zinc-900 underline-offset-4 hover:underline"
                    >
                      {l.label} →
                    </a>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="border-t border-zinc-200 pt-12">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-500">
          Contact
        </h2>
        <p className="text-base text-zinc-700">
          채용 · 협업 제안 환영합니다. 메일 주시면 빠르게 회신드립니다.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-base">
          <a
            href="mailto:jongwon@ivynet.co.kr"
            className="font-medium text-zinc-900 underline-offset-4 hover:underline"
          >
            jongwon@ivynet.co.kr
          </a>
          <a
            href="https://github.com/loopstudio1016"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-zinc-900 underline-offset-4 hover:underline"
          >
            github.com/loopstudio1016
          </a>
        </div>
      </section>
    </main>
  );
}

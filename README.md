# AI Gateway Dashboard

AI Gateway 관리 및 모니터링 대시보드

AI Gateway 서비스의 실시간 모니터링, 모델 관리, 비용 추적, API Key 관리 등을 제공하는 웹 대시보드입니다.

## Tech Stack

| 구분 | 기술 |
|------|------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| UI | shadcn/ui + Tailwind CSS v4 |
| Charts | Recharts |
| Data Fetching | SWR |
| State | Zustand |
| Package Manager | pnpm |

## Pages

| 페이지 | 경로 | 설명 |
|--------|------|------|
| Overview | `/dashboard` | 총 요청, 성공율, 레이턴시, 비용 카드 + 추이 차트 |
| Model Health | `/models` | 모델별 에러율, 레이턴시, Circuit Breaker 상태 |
| Cost Tracking | `/costs` | 팀/모델별 비용 분해, 예산 사용률 |
| API Keys | `/api-keys` | API Key 생성, 수정, 비활성화 |
| Usage Stats | `/usage` | 팀별 토큰 사용량, 기간별 통계 |
| Routing Rules | `/routing` | 라우팅 규칙 관리 (condition → model) |
| Request Logs | `/logs` | 실시간 요청 로그 테이블 |

## Getting Started

### Prerequisites

- Node.js 22+
- pnpm

### Install & Run

```bash
# 의존성 설치
pnpm install

# 개발 서버 실행
pnpm dev
```

http://localhost:3000 에서 대시보드에 접근할 수 있습니다.

### Environment Variables

`.env.local` 파일을 생성하세요:

```
NEXT_PUBLIC_API_URL=http://localhost:8080
```

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_API_URL` | Yes | AI Gateway Backend API URL |

### Build

```bash
pnpm build
```

### Docker

```bash
docker build -t ai-gateway-dashboard .
docker run -p 3000:3000 -e NEXT_PUBLIC_API_URL=http://gateway:8080 ai-gateway-dashboard
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── dashboard/          # Overview 대시보드
│   ├── models/             # Model Health
│   ├── costs/              # Cost Tracking
│   ├── api-keys/           # API Key 관리
│   ├── usage/              # 사용량 통계
│   ├── routing/            # 라우팅 규칙
│   └── logs/               # 요청 로그
├── components/
│   ├── ui/                 # shadcn/ui 컴포넌트
│   ├── layout/             # 사이드바, 헤더
│   └── dashboard/          # 대시보드 전용 컴포넌트
├── lib/                    # API 클라이언트, 유틸리티
├── types/                  # TypeScript 타입 정의
└── store/                  # Zustand 상태 관리
```

## Related

- [ai-gateway](https://github.com/rimi-dev/ai-gateway) - Backend (Kotlin + Spring Boot)

## License

MIT

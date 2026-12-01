# Next.js standalone 프론트 이미지
#
# NEXT_PUBLIC_* 는 `next build` 시 클라이언트 번들에 포함됩니다.
# docker compose에서는 아래처럼 build.args 로 주입하세요 (서비스 environment 만으로는 클라이언트에 반영되지 않음).
#
#   services:
#     frontend:
#       build:
#         context: ./team-project-1
#         args:
#           NEXT_PUBLIC_API_URL: http://localhost:8080
#       networks: [app]

# ===============================
# 1. Dependencies (의존성 설치)
# ===============================
FROM oven/bun:1 AS deps

WORKDIR /app

# 의존성 명세 복사
COPY package.json bun.lock ./

# 의존성 설치
RUN bun install --frozen-lockfile


# ===============================
# 2. Build (빌드)
# ===============================
FROM oven/bun:1 AS builder

WORKDIR /app

# 환경 변수 설정
ARG NEXT_PUBLIC_API_URL
# 빌드 시 환경 변수 대입
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_TELEMETRY_DISABLED=1

# 이전 단계의 의존성 복사
COPY --from=deps /app/node_modules ./node_modules

# 현재 디렉터리 내용 복사
COPY . .

# public 디렉터리 생성
RUN mkdir -p public

# 환경 변수 검증
RUN test -n "${NEXT_PUBLIC_API_URL}" || ( \
  echo "ERROR: build-arg NEXT_PUBLIC_API_URL is required (set it in compose build.args)" >&2; \
  exit 1 \
)

# 빌드
RUN bun run build

# ===============================
# 3. Production (실행)
# ===============================
FROM oven/bun:1-slim AS runner

WORKDIR /app

# 환경 변수 설정
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV HOSTNAME=0.0.0.0
ENV PORT=3000

# 이전 단계에서 실행에 필요한 파일만 복사
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public

# 포트 노출
EXPOSE 3000

# 실행 명령
CMD ["bun", "server.js"]
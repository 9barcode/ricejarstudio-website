# 파슈파슈 웹 체험

주소: https://patrashu.fyi/play/

공식 홈페이지 파슈파슈 소개의 ‘웹에서 체험하기’에서 새 탭으로 연다. 웹 체험판은 결제·광고·온라인 랭킹을 비활성화한다. 무료 힌트, 진행 및 개인 기록은 현재 브라우저에 저장된다. 브라우저 데이터 삭제나 다른 기기로 자동 이전되지 않는다.

## 배포

GitHub Actions → Deploy Patrashu official site → Run workflow (main). 자동 push 배포는 켜지 않는다. workflow가 game-source에서 npm ci와 Vite --base=/play/ 빌드를 실행한 다음 기존 공식 사이트와 함께 Cloudflare Worker에 배포한다. /play/version.json으로 실제 배포 원본 커밋을 확인한다.

## 원본 갱신

이 저장소의 patrashu/game-source는 9barcode/pashu-pashu의 검토된 스냅샷이다. 현재 원본: f0882af98df453097012e8cc7f270bf005be8be1. 원본의 src, assets, package.json, package-lock.json, index.html, scripts/prepare-privacy.mjs를 함께 갱신하고 SNAPSHOT.json의 commit을 맞춘 뒤 수동 배포한다. 게임 소스 수정을 이 복사본에서 별도로 진행하지 않는다.

## 구분

웹 체험은 Google Play 비공개 테스트 참여 기간을 대신하지 않는다. 실제 결제·광고·Android 시스템 동작은 앱에서 별도로 검증한다. public/ 안의 쌀독탈출 기존 사이트가 아니라 patrashu/public/ 공식 사이트를 배포한다.

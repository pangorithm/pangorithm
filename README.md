![Pangorithm · 애플리케이션에서 인프라와 관측까지](./assets/profile-banner.svg)

# 방현석 · pangorithm

진료 예약 API를 개발하던 **DevOps 엔지니어**입니다. 지금은 온프레미스 서버를 자동화하고, 운영팀이 믿고 쓸 수 있는 지표와 AI 도구를 만듭니다.

<p class="badges">
  <a href="https://resume.pangorithm.xyz/resume/"><img alt="웹 이력서" src="https://img.shields.io/badge/Resume-0A66C2?style=flat&logo=readdotcv&logoColor=white"></a>
  <a href="https://github.com/pangorithm"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-181717?style=flat&logo=GitHub&logoColor=white"></a>
  <!-- 블로그는 관리하지 않아 숨김
  <a href="https://dewtide.tistory.com/"><img alt="기술 블로그" src="https://img.shields.io/badge/Blog-000000?style=flat&logo=tistory&logoColor=white"></a>
  -->
  <a href="mailto:phs559800@gmail.com"><img alt="이메일" src="https://img.shields.io/badge/Mail-EA4335?style=flat&logo=Gmail&logoColor=white"></a>
</p>

## 🛠 기술 스택

<table class="tech-stack">
<tbody>
<tr><th scope="rowgroup" rowspan="2">개발</th><th scope="row">직접 작성</th><td>
<img alt="JavaScript" src="./assets/stack/javascript.svg"> <img alt="TypeScript" src="./assets/stack/typescript.svg"> <img alt="Rust" src="./assets/stack/rust.svg">
</td></tr>
<tr><th scope="row">AI와 개발·코드 검토</th><td>
<img alt="Go" src="./assets/stack/go.svg"> <img alt="Python" src="./assets/stack/python.svg"> <img alt="Bash" src="./assets/stack/bash.svg">
</td></tr>
</tbody>
<tbody>
<tr><th scope="rowgroup" rowspan="3">애플리케이션</th><th scope="row">웹·데스크톱</th><td>
<img alt="React" src="./assets/stack/react.svg"> <img alt="Redux" src="./assets/stack/redux.svg"> <img alt="Tauri" src="./assets/stack/tauri.svg">
</td></tr>
<tr><th scope="row">Node.js 서버</th><td>
<img alt="Koa" src="./assets/stack/koa.svg"> <img alt="Socket.IO" src="./assets/stack/socket-io.svg">
</td></tr>
<tr><th scope="row">데이터 모델</th><td><img alt="Sequelize" src="./assets/stack/sequelize.svg"> <img alt="Mongoose" src="./assets/stack/mongoose.svg"></td></tr>
</tbody>
<tbody>
<tr><th scope="rowgroup" rowspan="4">인프라</th><th scope="row">서버 자동화</th><td><img alt="Ansible" src="./assets/stack/ansible.svg"> <img alt="Rocky Linux" src="./assets/stack/rockylinux.svg"></td></tr>
<tr><th scope="row">컨테이너</th><td><img alt="Kubernetes" src="./assets/stack/kubernetes.svg"> <img alt="Helm" src="./assets/stack/helm.svg"> <img alt="Podman" src="./assets/stack/podman.svg"></td></tr>
<tr><th scope="row">프록시·부하 분산</th><td><img alt="Nginx" src="./assets/stack/nginx.svg"> <img alt="HAProxy" src="./assets/stack/haproxy.svg"> <img alt="ProxySQL" src="./assets/stack/proxysql.svg"></td></tr>
<tr><th scope="row">DB·캐시</th><td><img alt="MariaDB" src="./assets/stack/mariadb.svg"> <img alt="MySQL" src="./assets/stack/mysql.svg"> <img alt="MongoDB" src="./assets/stack/mongodb.svg"> <img alt="Redis" src="./assets/stack/redis.svg"></td></tr>
</tbody>
<tbody>
<tr><th scope="rowgroup" rowspan="2">AI &amp; 운영</th><th scope="row">관측</th><td><img alt="VictoriaMetrics" src="./assets/stack/victoriametrics.svg"> <img alt="Grafana" src="./assets/stack/grafana.svg"></td></tr>
<tr><th scope="row">운영 봇</th><td><img alt="MCP" src="./assets/stack/mcp.svg"></td></tr>
</tbody>
<tbody>
<tr><th scope="rowgroup" rowspan="2">개발 환경</th><th scope="row">IDE</th><td><img alt="VS Code" src="./assets/stack/vscode.svg"></td></tr>
<tr><th scope="row">AI 코딩 에이전트 (CLI/TUI)</th><td><img alt="Claude Code" src="./assets/stack/claude-code.svg"> <img alt="Codex" src="./assets/stack/codex.svg"> <img alt="OpenCode" src="./assets/stack/opencode.svg"></td></tr>
</tbody>
</table>

## 해온 일

응용 서비스 개발에서 시작해 DB 도구, 서버 자동화, 관측, 컨테이너 플랫폼까지 운영 전반으로 일을 넓혀 왔습니다. 2026년부터는 설계와 판단은 제가 맡고, 구현과 조사는 AI 에이전트에게 맡기는 방식으로 일합니다.

| 분야 | 한 일 |
| --- | --- |
| 응용 개발 · 2024~2025 | 진료 관리 솔루션의 예약 API와 본인부담금 산정 로직을 개발하고 고쳤습니다. |
| DB 운영 도구 · 2024~2026 | 여러 DB에 변경을 한 번에 적용하는 도구, 시험 DB 자동 구성, 서버별 DB 접속정보 자동 생성을 만들었습니다. |
| 서버 표준화·보안 · 2025~2026 | 서버 **527대**를 Ansible로 표준화하고, 정보보호 인증에 필요한 조치와 증적 수집을 자동화했습니다. |
| 관측 · 2026 | 통합 모니터링을 설계해 알림 규칙 배포를 **29초 → 1초**로 줄이고, 발송 집계가 **3.8~10.4%** 부풀던 오류를 바로잡았습니다. MCP로 지표를 묻는 메신저 봇도 만들었습니다. |
| 컨테이너 플랫폼 · 2026 | Kubernetes를 구축해 레거시 서비스를 옮기고, 응용 서비스를 같은 구조로 찍어 내는 템플릿과 배포 경로를 정리했습니다. |
| AI 운영 · 2026 | 운영 에이전트 지침을 직접 써서 조회·진단·계획은 AI가, 승인과 결정은 제가 합니다. 이 방식으로 장애 **14건**의 원인을 찾아 복구했습니다. |

## 개인·교육 프로젝트

| 프로젝트 | 해본 일 |
| --- | --- |
| 별무리 · 개인 | 소모임 앱의 Tauri·Solid 화면과 Rust 백엔드 설계 |
| [데스크톱 게임 템플릿](https://github.com/pangorithm/TSP-template) · 개인 | TypeScript·Phaser 게임 화면을 Tauri 앱에 통합 |
| 홈 AI 서버 · 개인 | Ollama에서 DeepSeek를 실행하고 Open WebUI 연결 |
| Minecraft Bedrock · 개인 | [JavaScript 프록시](https://github.com/pangorithm/BDS-proxy)와 [Rust·gRPC 이벤트 처리](https://github.com/pangorithm/BDS-gRPC). 현재 운영 중단 |
| [웹 커뮤니티](https://github.com/pangorithm/MFWP) · 개인 | React·Redux 화면과 Koa·Socket.io 백엔드 구현 |
| [실시간 채팅·알림 SNS](https://github.com/NC7-1st-TeamProject-1st-Team/2nd-sns-notification-system) · 교육 | 팀장으로 API·데이터 모델 설계, 웹 푸시·채팅 번역 구현 |

## 알고리즘과 GitHub 활동

<p class="cards">
  <a href="https://solved.ac/pangorithm"><img height="140" alt="pangorithm의 solved.ac 백준 티어" src="https://mazassumnida.wtf/api/v2/generate_badge?boj=pangorithm"></a>
  <a href="https://github.com/pangorithm?tab=repositories"><img height="140" alt="pangorithm의 GitHub 통계" src="https://github-profile-summary-cards.vercel.app/api/cards/stats?username=pangorithm&theme=default"></a>
</p>

[![pangorithm의 GitHub 기여 기록을 그린 3D 그래프](./profile-3d-contrib/profile-gitblock.svg)](https://github.com/pangorithm?tab=overview)

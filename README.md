# Forbidden Soul (금제) - Static Legal Web Portal

Google Play 심사 및 한국/미국/대만 법무 공개 요건을 충족하기 위한 정적 웹페이지 세트입니다.
별도 서버 프로그램 없이 정적 HTML/CSS/JS 파일만으로 동작하며 GitHub Pages에 연결되어 있습니다.

## 배포 저장소 및 공개 URL
- GitHub 저장소 (Public, 법무 포털 전용): `https://github.com/verybery/forbidden-soul-legal`
- GitHub Pages 기본 URL: `https://verybery.github.io/forbidden-soul-legal/`

## 파일 구성
- `index.html`: 법무 홈 및 사업자/운영사 고지 요약
- `privacy.html`: 개인정보처리방침 (KR 개인정보보호법 + US CCPA/COPPA + TW PDPA + Data Safety 요약표)
- `terms.html`: 서비스 이용약관 (유료/무료 다이아 구분, 환불 기준, 미국 면책조항, 대만 정형화 계약)
- `delete-account.html`: **Google Play 필수 외부 웹 계정/데이터 삭제 요청 페이지**
- `probability.html`: 포토카드(62F-45F 상층부 7종 / 34F-2F 하층부 7종) 개별 확률(%) 공개표
- `legal-data.js`: 사업자 정보(`OPERATOR_PROFILE`) 및 3개국어 문구 단일 원본
- `.nojekyll`: GitHub Pages 정적 파일 직접 서빙 설정

## 사업자 정보 확정 후 수정 및 재배포 (단 2곳)
1. `D:/프로젝트L/프로젝트MM/preproduction/mobile63_services_v01/data/legal_policies.json` -> `operator_profile`
2. `D:/프로젝트L/프로젝트MM/platform/legal_web/legal-data.js` -> `OPERATOR_PROFILE`
수정 후 `platform/legal_web/` 폴더에서 `git add legal-data.js && git commit -m "Update operator profile" && git push` 하면 웹페이지가 자동 갱신됩니다.

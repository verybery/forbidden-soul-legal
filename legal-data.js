(function () {
  "use strict";

  // Mail-order sales certificate issued 2026-12-04 (Dongjak-gu Office).
  var OPERATOR_PROFILE = {
    entity_type: "개인사업자 (일반과세자)",
    company_name: "재재랩 (Jejelab)",
    representative_name: "최윤호",
    business_registration_no: "547-25-02378",
    ecommerce_registration_no: "제2026-서울동작-1439호",
    business_address: "서울특별시 동작구 성대로6마길 10, 402호(상도동, 신동아빌라)",
    support_phone: "050-6552-7714",
    support_email: "hello.jejelab@gmail.com",
    cpo_name: "최윤호",
    cpo_title: "대표",
    cpo_contact: "hello.jejelab@gmail.com",
    app_name: "Forbidden Soul (금제)",
    package_name: "com.jejelab.forbiddensoul",
    terms_version: "2026-12-02-v2"
  };

  var OPERATOR_LOCALIZED = {
    en: {
      entity_type: "Sole Proprietorship (Republic of Korea)",
      company_name: "Jejelab",
      representative_name: "Yoonho Choi",
      business_registration_no: "547-25-02378 (KR)",
      ecommerce_registration_no: "2026-Seoul-Dongjak-1439 (KR)",
      business_address: "402, 10 Seongdae-ro 6ma-gil, Dongjak-gu, Seoul, Republic of Korea",
      support_phone: "+82-50-6552-7714",
      support_email: "hello.jejelab@gmail.com",
      cpo_name: "Yoonho Choi",
      cpo_title: "CEO",
      cpo_contact: "hello.jejelab@gmail.com"
    },
    "zh-TW": {
      entity_type: "個人獨資事業體 (韓國一般課稅事業者)",
      company_name: "Jejelab (재재랩)",
      representative_name: "Yoonho Choi (최윤호)",
      business_registration_no: "547-25-02378 (KR)",
      ecommerce_registration_no: "2026-Seoul-Dongjak-1439 (KR)",
      business_address: "402, 10 Seongdae-ro 6ma-gil, Dongjak-gu, Seoul, Republic of Korea",
      support_phone: "+82-50-6552-7714",
      support_email: "hello.jejelab@gmail.com",
      cpo_name: "Yoonho Choi",
      cpo_title: "負責人 (CEO)",
      cpo_contact: "hello.jejelab@gmail.com"
    }
  };

  function getProfile(lang) {
    var activeLang = lang || getLang();
    var out = {};
    Object.keys(OPERATOR_PROFILE).forEach(function (k) {
      out[k] = OPERATOR_PROFILE[k];
    });
    var ov = OPERATOR_LOCALIZED[activeLang];
    if (ov) {
      Object.keys(ov).forEach(function (k) {
        out[k] = ov[k];
      });
    }
    return out;
  }

  function resolvePlaceholders(text, lang) {
    var out = String(text || "");
    var p = getProfile(lang);
    var ecNo = String(p.ecommerce_registration_no || "").trim();
    var map = {
      "{{company_name}}": p.company_name,
      "{{representative_name}}": p.representative_name,
      "{{business_registration_no}}": p.business_registration_no,
      "{{ecommerce_registration_no}}": ecNo,
      "{{ecommerce_registration_inline}}": ecNo ? (" | 통신판매업: " + ecNo) : "",
      "{{business_address}}": p.business_address,
      "{{support_phone}}": p.support_phone,
      "{{support_email}}": p.support_email,
      "{{cpo_name}}": p.cpo_name,
      "{{cpo_title}}": p.cpo_title,
      "{{cpo_contact}}": p.cpo_contact,
      "{{app_name}}": p.app_name,
      "{{package_name}}": p.package_name,
      "{{terms_version}}": p.terms_version
    };
    Object.keys(map).forEach(function (k) {
      out = out.split(k).join(map[k]);
    });
    return out;
  }

  var NAV_TEXT = {
    ko: {
      home: "법무 홈",
      privacy: "개인정보처리방침",
      terms: "이용약관",
      delete_acc: "계정 삭제",
      prob: "확률 고지 (%)"
    },
    en: {
      home: "Legal Home",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      delete_acc: "Delete Account",
      prob: "Drop Odds (%)"
    },
    "zh-TW": {
      home: "法務首頁",
      privacy: "隱私權政策",
      terms: "服務條款",
      delete_acc: "刪除帳號",
      prob: "機率公告 (%)"
    }
  };

  var PHOTOCARD_POOLS = {
    upper: [
      { id: "PC_MONICA_RACE", character: "모니카 & 각성 모니카", skin_title: "심야 서킷의 두 그림자" },
      { id: "PC_MONICA_WHITE", character: "모니카", skin_title: "백색 벨트와 체크무늬 플래그" },
      { id: "PC_MONICA_MONO", character: "모니카", skin_title: "흑백 인쇄판 : 17호 페이지" },
      { id: "PC_SENA_SEOUL", character: "세나", skin_title: "남산 야경과 흰 원피스" },
      { id: "PC_SENA_FASHION", character: "세나", skin_title: "미니멀 스튜디오 : NO.09" },
      { id: "PC_TRIO_SHADES", character: "모니카 / 유건 / 세나", skin_title: "새벽 02:14 뒷좌석 회동" },
      { id: "PC_DUO_63", character: "유건 & 세나", skin_title: "금제(禁制) : 63층 전야" }
    ],
    lower: [
      { id: "PC_MONICA_RAIN", character: "각성 모니카", skin_title: "빗속의 적안" },
      { id: "PC_SENA_GREEN", character: "세나", skin_title: "녹색 렌즈의 관찰자" },
      { id: "PC_SENA_GOTH", character: "세나", skin_title: "고딕 리본과 흑은 십자가" },
      { id: "PC_SENA_SHRINE", character: "세나", skin_title: "묵향의 신사 경계" },
      { id: "PC_KRASHU_SILK", character: "크라슈", skin_title: "사막의 백사포와 금비녀" },
      { id: "PC_RAN_CUTOUT", character: "란", skin_title: "묵시록의 흑백 실루엣" },
      { id: "PC_RENAIR_HAT", character: "르네이르", skin_title: "와이드햇과 심야의 광택" }
    ]
  };

  var LOCALE_CONTENT = {
    ko: {
      badge: "공식 법무 및 데이터 투명성 안내",
      home_title: "금제 (Forbidden Soul) 법무 및 개인정보 포털",
      home_lead: "Jejelab이 제공하는 모바일 게임 금제(Forbidden Soul)의 개인정보처리방침, 서비스 이용약관, 웹 계정 삭제 요청, 확률형 요소 고지를 제공합니다.",
      card_privacy_title: "개인정보처리방침 (KR/US/TW)",
      card_privacy_desc: "수집 항목, 이용 목적, 국외 이전(Google/Firebase), 법정 보관 기간 및 보호책임자 정보를 확인합니다.",
      card_terms_title: "서비스 이용약관 및 환불 기준",
      card_terms_desc: "계정 관리, 유료/무료 다이아 분리 소모 순서, 7일 미사용 청약철회 및 서비스 종료 30일 전 공지 기준을 확인합니다.",
      card_delete_title: "계정 및 데이터 삭제 요청",
      card_delete_desc: "앱을 삭제한 뒤에도 웹에서 직접 계정 삭제와 개인정보 파기를 요청할 수 있는 공식 경로입니다.",
      card_prob_title: "포토카드 확률형 요소 고지 (%)",
      card_prob_desc: "상층부(7종)와 하층부(7종) 포토카드 풀 및 50 다이아 추가 개봉 시 개별 확률 산출 방식을 공개합니다.",
      open_btn: "문서 열기",
      privacy_title: "개인정보처리방침",
      privacy_lead: "시행 버전: {{terms_version}} | 운영사: {{company_name}} | 패키지: {{package_name}}",
      privacy_body:
        "1. 수집하는 개인정보 항목\n" +
        "- 필수 항목: Google 계정 고유 식별자(UID), 앱 내 세션 토큰, 게임 진행 및 저장 데이터(재고, 탐사, 포토카드, 유/무료 다이아 원장, 약관 동의 이력)\n" +
        "- 인앱 결제 시: Google Play 결제 검증 토큰 및 주문 식별자 (신용카드 번호 등 결제 수단 원문 미수집)\n" +
        "- 고객문의 시: 발신 이메일 주소 및 문의 내용\n\n" +
        "2. 수집 및 이용 목적\n" +
        "- Google 로그인 본인 확인 및 클라우드 저장 동기화\n" +
        "- Google Play 인앱 결제 서버 검증, 부정 사용 방지, 고객지원({{support_email}}) 처리\n\n" +
        "3. 보유, 파기 및 법정 보존 기간\n" +
        "- 이용자가 앱 내 설정 > 계정 관리 또는 본 포털의 계정 삭제 요청으로 탈퇴를 신청하면 게임 진행 데이터, UID 및 동의 기록을 지체 없이 파기합니다.\n" +
        "- 관계 법령(전자상거래 등에서의 소비자보호에 관한 법률)에 따라 대금결제 및 재화 공급 기록은 5년, 소비자 불만 및 분쟁처리 기록은 3년간 분리 보존한 뒤 파기합니다.\n\n" +
        "4. 개인정보 처리위탁 및 국외 이전 (개인정보 보호법 제28조의8)\n" +
        "- 주 서버 저장 위치: 게임 계정 원장 및 저장 데이터는 Google Cloud 서울 리전(asia-northeast3, 대한민국)에 우선 저장·처리됩니다.\n" +
        "- 이전받는 자 및 연락처: Google LLC (Google Play, Google Cloud / Firebase) | 주소: 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA | 개인정보 문의: https://support.google.com/policies/contact/general_privacy_form\n" +
        "- 법적 근거: 개인정보 보호법 제28조의8 제1항 제3호 가목 (계약 체결 및 이행을 위한 처리위탁·보관)\n" +
        "- 이전 국가, 일시 및 방법: 미국 및 Google 글로벌 클라우드 리전 / Google 로그인, 클라우드 저장 동기화, 인앱결제 서버 검증 시 HTTPS(TLS) 암호화 네트워크 전송\n" +
        "- 이전 항목 및 목적: 암호화된 UID, 저장 데이터, Play 결제 검증 토큰 / 로그인 인증, 데이터 동기화, 결제 검증 및 부정 방지\n" +
        "- 보유 및 이용 기간: 회원 탈퇴 또는 위탁 계약 종료 시까지 (법정 분리 보존 기간 제외)\n" +
        "- 거부 방법 및 거부의 효과: 앱 내 설정 > 계정 관리(회원 탈퇴) 또는 {{support_email}} 문의를 통해 국외 이전을 거부·철회할 수 있으며, 이 경우 Google 로그인 기반 클라우드 저장 및 인앱결제 서비스 이용이 제한됩니다.\n\n" +
        "5. 안전성 확보조치 및 자동 수집 장치(광고 ID·쿠키) 안내\n" +
        "- 전송 구간 HTTPS(TLS) 암호화, 계정 식별자 서버 비밀키 해시 처리, 최소 권한 서비스 계정(IAM) 접근 통제를 적용합니다.\n" +
        "- 본 앱은 Android 광고 ID(AD_ID) 및 제3자 광고 추적 SDK를 사용하지 않으며, 본 웹 포털도 별도 광고/추적 쿠키를 설치하지 않습니다.\n\n" +
        "6. 아동 개인정보 보호\n" +
        "- 한국 개인정보 보호법상 만 14세 미만(미국 COPPA상 만 13세 미만) 아동의 계정 생성 및 개인정보 수집을 제한하며, 본 서비스는 오컬트/생존 공포 장르로 스토어 연령 등급 기준을 따릅니다.\n\n" +
        "7. 개인정보 보호책임자, 문의처 및 권익침해 구제방법\n" +
        "- 성명/직책: {{cpo_name}} ({{cpo_title}}) | 연락처: {{cpo_contact}} / {{support_phone}}\n" +
        "- 이용자는 개인정보 열람·정정·삭제·처리정지 및 동의 거부를 요청할 수 있으며, 필수 항목 미동의 시 로그인 및 게임 저장 이용이 제한됩니다.\n" +
        "- 권익침해 구제 문의: 개인정보 분쟁조정위원회(1833-6972, www.kopico.go.kr), 개인정보침해신고센터(118, privacy.kisa.or.kr), 대검찰청(1301), 경찰청(182)\n\n" +
        "시행일: 2026년 12월 2일",
      terms_title: "서비스 이용약관",
      terms_lead: "시행 버전: {{terms_version}} | 운영사: {{company_name}} | 사업자등록번호: {{business_registration_no}}",
      terms_body:
        "제1조 (목적 및 운영사 정보)\n" +
        "본 약관은 {{company_name}}(이하 '운영사')가 제공하는 '금제(Forbidden Soul)'의 이용 조건과 권리/의무를 정합니다.\n" +
        "- 상호/대표자: {{company_name}} / {{representative_name}}\n" +
        "- 사업자등록번호: {{business_registration_no}}{{ecommerce_registration_inline}}\n" +
        "- 사업장 주소: {{business_address}}\n" +
        "- 고객센터: {{support_email}} / {{support_phone}}\n\n" +
        "제2조 (계정 관리 및 이용 제한)\n" +
        "1. 서비스는 Google 계정을 연동해 클라우드 저장을 제공합니다.\n" +
        "2. 클라이언트 변조, 비정상 결제 시도, 타인 계정 도용 시 이용이 제한될 수 있습니다.\n\n" +
        "제3조 (유료/무료 재화 구분 및 청약철회)\n" +
        "1. 보유 다이아는 유료 결제 다이아와 이벤트/검토용 무료 다이아로 분리 기록되며, 사용 시 무료 다이아가 먼저 차감됩니다.\n" +
        "2. 유료 구매 다이아는 구매일로부터 7일 이내에 전혀 사용하지 않은 상태에 한해 청약철회를 요청할 수 있습니다.\n" +
        "3. 피로도 회복(100 다이아) 또는 포토카드 추가 확인(50 다이아) 등 사용/개봉이 완료된 재화는 전자상거래법 제17조에 따라 청약철회가 제한됩니다.\n" +
        "4. 미성년자가 법정대리인 동의 없이 결제한 경우 관계 법령 및 Google Play 절차에 따라 취소할 수 있습니다.\n\n" +
        "제4조 (서비스 변경 및 종료)\n" +
        "서비스를 영구 종료하는 경우 종료일 최소 30일 전에 공지하며, 관련 법령에 따라 미사용 유료 다이아의 환불 절차를 안내합니다.\n\n" +
        "제5조 (준거법 및 분쟁 해결)\n" +
        "본 약관은 대한민국 법령에 따라 해석 및 적용되며, 분쟁이 발생한 경우 민사소송법상 관할 법원에 소를 제기할 수 있습니다.\n\n" +
        "시행일: 2026년 12월 2일",
      delete_title: "계정 및 데이터 삭제 요청",
      delete_lead: "앱 내부와 외부 웹 양쪽에서 모두 계정 삭제를 지원합니다 (Google Play 계정 삭제 정책 준수).",
      delete_inapp_title: "방법 1: 앱 내 즉시 삭제",
      delete_inapp_steps: "금제(Forbidden Soul) 실행 > 63층 옥상 설정 > 계정 관리 > 회원 탈퇴 (계정 삭제 요청) > 삭제 확정",
      delete_web_title: "방법 2: 앱 삭제 후 웹에서 삭제 요청",
      delete_web_desc: "이미 앱을 삭제해 실행할 수 없는 경우 아래 양식을 작성해 메일 발송 또는 티켓 복사 후 {{support_email}} 로 보내 주세요. 본인 확인 후 7영업일 이내 서버 계정과 데이터를 삭제합니다.",
      delete_table_head: ["구분", "대상 데이터", "처리 방식 및 기간"],
      delete_table_rows: [
        ["즉시 영구 삭제", "Google 계정 해시 식별자, 게임 진행(층/인벤토리/피로도), 포토카드 수집 이력, 약관/마케팅 동의 기록", "요청 확정 즉시 삭제 (복구 불가)"],
        ["법정 분리 보관", "인앱 결제 검증 토큰 참조키, 주문 식별자, 민원/분쟁 처리 기록", "전자상거래법 등 관계 법령에 따라 결제 기록 5년, 분쟁 기록 3년 분리 보관 후 파기"]
      ],
      form_uid_label: "Google 로그인 계정 이메일 또는 앱 내 UID",
      form_uid_placeholder: "예: player@gmail.com 또는 계정 UID",
      form_reason_label: "요청 유형",
      form_reason_options: ["계정 및 모든 게임 데이터 완전 삭제", "결제/동의 이력 외 저장 데이터 초기화"],
      form_note_label: "추가 확인 사항 (선택)",
      form_submit_btn: "메일 앱으로 삭제 요청 생성",
      form_copy_btn: "요청 문구 복사",
      prob_title: "포토카드 확률형 요소 고지 (%)",
      prob_lead: "매 탐사 시 상층부(62F-45F) 1곳, 하층부(34F-2F) 1-2곳의 포토카드 조우가 배치되며, 1장 무료 확인 후 남은 1장을 50 다이아로 개봉할 수 있습니다.",
      prob_rule_summary:
        "추출 규칙: 해당 구간(상층부 7종 / 하층부 7종)에서 아직 보유하지 않은 카드가 2장 이상이면 미보유 카드만 후보 풀(N종)에 넣어 균등 비복원 추출로 2장을 뽑습니다. (구간 미보유가 2장 미만이면 전체 미보유, 구간 전체, 전체 풀 순서로 최소 2장 풀 선택)\n" +
        "50 다이아 유료 개봉 시: 1차 무료 카드로 확인된 1장을 제외한 잔여 (N - 1)종이 각각 100 / (N - 1)% 확률로 등장합니다.",
      op_heading: "운영사 및 사업자 정보",
      op_labels: ["운영사 / 앱", "패키지명", "대표자", "사업자등록번호", "사업장 주소", "개인정보 보호책임자", "고객센터"],
      ds_heading: "Google Play 데이터 보안 요약",
      ds_head: ["데이터 범주", "수집 항목", "이용 목적", "광고 공유/판매 여부"],
      ds_rows: [
        ["앱 활동 / 계정 정보", "Google UID, 클라우드 진행 데이터, 동의 이력", "로그인 인증 및 클라우드 저장 동기화", "안 함 (Google LLC / Firebase 처리 위탁)"],
        ["금융 정보 (구매 이력)", "Google Play 결제 검증 토큰, 주문 식별자 (카드번호 미수집)", "서버 결제 검증, 부정 방지, 법정 원장 보관", "안 함"]
      ],
      ret_heading: "삭제 대상 및 법정 보관 기준",
      del_warn: "계정 삭제 요청이 확인 및 처리되면 게임 진행 기록, 포토카드 수집 이력 및 가상 재화는 복구할 수 없습니다.",
      prob_upper_heading: "상층부 풀 (62F-45F / 7종)",
      prob_lower_heading: "하층부 풀 (34F-2F / 7종)",
      prob_table_head: ["카드 ID", "캐릭터", "스킨 제목", "단일 슬롯 확률", "2장 제시 확률", "2차 유료 개봉 (50 다이아, 잔여 N-1)"]
    },
    en: {
      badge: "Official Legal & Data Transparency Portal",
      home_title: "Forbidden Soul Legal & Privacy Portal",
      home_lead: "Review the Privacy Policy, Terms of Service, Web Account Deletion Portal, and Photocard Probability Disclosures for Forbidden Soul operated by {{company_name}}.",
      card_privacy_title: "Privacy Policy (US / Global)",
      card_privacy_desc: "Data categories collected, Google/Firebase cloud processing, COPPA 13+ restriction, CCPA/CPRA rights, and Do Not Sell or Share notice.",
      card_terms_title: "Terms of Service & Refunds",
      card_terms_desc: "Limited license grant, Paid vs Free Diamond consumption order, Play Billing refunds, AS IS disclaimer, and liability terms.",
      card_delete_title: "Account & Data Deletion",
      card_delete_desc: "Dedicated web path to request permanent account and cloud data deletion even after uninstalling the app.",
      card_prob_title: "Photocard Drop Odds (%)",
      card_prob_desc: "Exact uniform sampling pools for Upper (7 cards) and Lower (7 cards) tiers, including 50-Diamond 2nd card reveal odds.",
      open_btn: "Open Document",
      privacy_title: "Privacy Policy (US / Global)",
      privacy_lead: "Effective Version: {{terms_version}} | Operator: {{company_name}} | Package: {{package_name}}",
      privacy_body:
        "1. Categories of Information Collected\n" +
        "- Account Identifiers: Google Sign-In User ID (UID) and session verification tokens.\n" +
        "- Gameplay & Ledger Data: Inventory, floor progression, unlocked photocards, paid/free Diamond balance ledger, and legal consent timestamps.\n" +
        "- Purchase Verification Data: Google Play purchase tokens and order IDs (we never receive raw payment card details).\n" +
        "- Support Requests: Your email address and inquiry contents sent to {{support_email}}.\n\n" +
        "2. Purpose, Server Location & Cross-Border Processing\n" +
        "Information is used strictly to authenticate your account, synchronize cloud saves, verify Google Play transactions, prevent fraud, and respond to support requests. Primary cloud saves and ledgers are hosted on Google Cloud Seoul region (asia-northeast3, Republic of Korea). Authentication and Google Play verification tokens are processed internationally via Google LLC (Google Play, Google Cloud / Firebase; 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA; Privacy Contact: https://support.google.com/policies/contact/general_privacy_form) over HTTPS/TLS until account deletion or statutory retention expiry. You may decline cross-border processing by deleting your account in-app or emailing {{support_email}}, in which case Google Sign-In cloud saves and Play Billing cannot be provided.\n\n" +
        "3. Do Not Sell or Share & No Ad Tracking (AD_ID)\n" +
        "We do NOT sell personal information, do NOT share personal information for cross-context behavioral advertising, and do NOT use Android Advertising ID (AD_ID) or third-party ad tracking SDKs.\n\n" +
        "4. Children's Privacy (COPPA)\n" +
        "The Service is NOT directed to children under 13 and carries mature survival horror themes. We do not knowingly collect personal information from anyone under 13.\n\n" +
        "5. Deletion Rights, Security & Retention\n" +
        "You may delete your account immediately in the app (Rooftop Settings > Account) or submit a deletion request on this portal. Upon deletion, gameplay saves, photocards, consents, and UID links are permanently erased; billing verification references may be retained up to 5 years solely where required by tax or fraud-prevention laws.\n" +
        "- Privacy Officer ({{cpo_name}}, {{cpo_title}}): {{cpo_contact}} / {{support_phone}}\n\n" +
        "Effective Date: 2026-12-02",
      terms_title: "Terms of Service (US / Global)",
      terms_lead: "Effective Version: {{terms_version}} | Operator: {{company_name}} | Address: {{business_address}}",
      terms_body:
        "1. License Grant\n" +
        "{{company_name}} grants you a limited, revocable, non-exclusive, non-transferable license to access 'Forbidden Soul' solely for personal, non-commercial entertainment.\n\n" +
        "2. Accounts & Termination\n" +
        "Cloud progression requires Google Sign-In. We may suspend accounts involved in tampering, fraud, or unauthorized access. You can delete your account anytime inside the app or via the Web Deletion page.\n\n" +
        "3. Virtual Currency (Diamonds) & Refunds\n" +
        "- Diamonds are virtual items with NO monetary value and cannot be redeemed for cash or transferred.\n" +
        "- Free promotional Diamonds are consumed before Paid Diamonds.\n" +
        "- Purchases are handled via Google Play Billing. Refunds follow Google Play's Refund Policy and applicable consumer laws. Consumed items (Fatigue Refill 100 Diamonds, 2nd Photocard reveal 50 Diamonds) are final once delivered.\n\n" +
        "4. Disclaimers & Limitation of Liability\n" +
        "TO THE FULLEST EXTENT PERMITTED BY LAW, THE SERVICE IS PROVIDED 'AS IS' AND 'AS AVAILABLE' WITHOUT WARRANTIES OF ANY KIND, AND OPERATOR IS NOT LIABLE FOR INDIRECT, INCIDENTAL, OR CONSEQUENTIAL DAMAGES. NOTHING HEREIN WAIVES STATUTORY RIGHTS THAT CANNOT BE WAIVED BY LAW.\n\n" +
        "5. Governing Law & Contact\n" +
        "Subject to mandatory consumer laws of your residence, these Terms are governed by the laws of the Republic of Korea.\n" +
        "Contact: {{support_email}} / {{support_phone}}\n\n" +
        "Effective Date: 2026-12-02",
      delete_title: "Account & Data Deletion Request",
      delete_lead: "Available both inside the app and on this public webpage in accordance with Google Play Data Safety requirements.",
      delete_inapp_title: "Option 1: Delete Directly Inside the App",
      delete_inapp_steps: "Open Forbidden Soul > 63F Rooftop Settings > Account > Delete Account > Confirm Deletion",
      delete_web_title: "Option 2: Request Deletion via Web (App Uninstalled)",
      delete_web_desc: "If you have already uninstalled Forbidden Soul, generate a deletion request below and email it to {{support_email}}. Verified requests are completed within 7 business days.",
      delete_table_head: ["Category", "Data Scope", "Handling & Retention"],
      delete_table_rows: [
        ["Deleted Immediately", "Hashed Google account ID, exploration/inventory saves, unlocked photocards, consent logs", "Permanently erased upon confirmation (irreversible)"],
        ["Legally Retained", "Purchase verification reference keys, transaction logs, dispute correspondence", "Isolated and retained up to 5 years where legally required for tax, audit, or fraud compliance"]
      ],
      form_uid_label: "Google Account Email or In-App UID",
      form_uid_placeholder: "e.g., player@gmail.com or Account UID",
      form_reason_label: "Request Type",
      form_reason_options: ["Delete account and all associated cloud game data", "Erase cloud gameplay save only"],
      form_note_label: "Additional Details (Optional)",
      form_submit_btn: "Compose Deletion Email",
      form_copy_btn: "Copy Request Text",
      prob_title: "Photocard Drop Odds Disclosure (%)",
      prob_lead: "Each run places 1 encounter in Upper Floors (62F-45F) and 1-2 in Lower Floors (34F-2F). The 1st card flip is free; unlocking the 2nd face-down card costs 50 Diamonds.",
      prob_rule_summary:
        "Sampling Rule: From the active tier pool (7 Upper / 7 Lower), if 2+ cards are unowned, 2 unique cards are drawn uniformly without replacement from the unowned pool (N candidates). (If fewer than 2 remain unowned in that tier, fallback uses all unowned, then tier pool, then full pool.)\n" +
        "Paid 50-Diamond Reveal: After revealing Card 1 for free, the hidden 2nd card is drawn uniformly from the remaining (N - 1) candidates, each having an exact probability of 100 / (N - 1)%.",
      op_heading: "Operator Information",
      op_labels: ["Company / App", "Package Name", "Representative", "Business Reg. No.", "Address", "Privacy Officer (CPO)", "Customer Support"],
      ds_heading: "Google Play Data Safety Summary",
      ds_head: ["Data Category", "Collected Data", "Purpose", "Shared for Ads / Sold"],
      ds_rows: [
        ["App Activity / Account Info", "Google Sign-In User ID (UID), cloud progression, consent logs", "Account authentication, cloud save sync", "No (Processed via Google LLC / Firebase)"],
        ["Financial Info (Purchase History)", "Google Play purchase tokens, order IDs (no card numbers)", "Server verification, fraud prevention, statutory ledger", "No"]
      ],
      ret_heading: "Data Handling & Retention Policy",
      del_warn: "Once an account deletion request is verified and executed, game saves, unlocked photocards, and virtual items cannot be recovered.",
      prob_upper_heading: "Upper Floors Pool (62F-45F / 7 Cards)",
      prob_lower_heading: "Lower Floors Pool (34F-2F / 7 Cards)",
      prob_table_head: ["Card ID", "Character", "Title", "Slot Odds (Base)", "2-Card Pair", "2nd Paid Reveal (50 Diamonds, Remaining N-1)"]
    },
    "zh-TW": {
      badge: "官方條款與資料透明公開頁面",
      home_title: "禁制 (Forbidden Soul) 條款與隱私權資訊入口",
      home_lead: "本頁面提供 {{company_name}} 營運之行動遊戲《禁制 (Forbidden Soul)》的隱私權保護政策、使用條款、網頁帳號刪除申請與寫真卡機率公告。",
      card_privacy_title: "隱私權保護政策 (台灣個資法)",
      card_privacy_desc: "說明蒐集項目、目的、Google/Firebase 跨境傳輸、個資刪除權利與聯絡窗口。",
      card_terms_title: "線上遊戲服務條款與退費說明",
      card_terms_desc: "說明帳號管理、付費與免費鑽石區分及免費優先扣除、7日退費原則與終止營運前30日公告規範。",
      card_delete_title: "帳號與個人資料刪除申請",
      card_delete_desc: "即使已解除安裝應用程式，玩家仍可透過此公開網頁提交帳號與雲端資料刪除請求。",
      card_prob_title: "寫真卡抽取機率公告 (%)",
      card_prob_desc: "公開上層區域 (7款) 與下層區域 (7款) 卡池組成，以及花費 50 鑽石開啟第二張的精確計算方式。",
      open_btn: "閱讀完整條文",
      privacy_title: "隱私權保護政策",
      privacy_lead: "版本編號：{{terms_version}} | 營運商：{{company_name}} | 套件名稱：{{package_name}}",
      privacy_body:
        "1. 蒐集之個人資料類別\n" +
        "- 帳號識別：Google 登入唯一識別碼 (UID) 與工作階段憑證。\n" +
        "- 遊戲歷程：道具庫存、探索進度、已收集寫真卡、付費/免費鑽石帳本與條款同意紀錄。\n" +
        "- 交易驗證：Google Play 內購驗證憑證與訂單識別碼 (不蒐集信用卡卡號)。\n" +
        "- 客服聯絡：寄送至 {{support_email}} 之信箱與詢問內容。\n\n" +
        "2. 使用目的、主伺服器位置與跨境傳輸說明 (台灣個人資料保護法第21條)\n" +
        "- 主要存檔與帳務伺服器設於 Google Cloud 首爾區域 (asia-northeast3，大韓民國)。\n" +
        "- 為執行 Google 登入驗證與 Google Play 內購驗證，系統於登入、存檔同步與付款驗證時將透過 HTTPS (TLS) 加密傳輸經雜湊/加密之識別碼與交易憑證至 Google LLC (美國加州 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA 及全球 Google 雲端區域；隱私聯絡表單：https://support.google.com/policies/contact/general_privacy_form)，並保存至帳號刪除或依法定保存期限屆滿為止。\n" +
        "- 本應用程式不使用 Android 廣告識別碼 (AD_ID) 或第三方廣告追蹤工具。\n" +
        "- 您可隨時透過「設定 > 帳號管理」刪除帳號或來信 {{support_email}} 拒絕跨境傳輸與處理；惟拒絕後將無法提供需驗證 Google 帳號之雲端存檔與內購服務。\n\n" +
        "3. 當事人權利與保存期限\n" +
        "依台灣個人資料保護法第3條，您可請求查詢、閱覽、複製、更正或刪除個人資料。透過遊戲內「設定 > 帳號管理」或本網頁提出刪除申請後，遊戲紀錄與帳號識別將立即移除；依法需保存之交易驗證憑證將分離保存 5 年後銷毀。\n\n" +
        "4. 聯絡窗口 ({{cpo_name}}，{{cpo_title}}): {{cpo_contact}} / {{support_phone}}\n\n" +
        "生效日期：2026 年 12 月 2 日",
      terms_title: "線上遊戲服務條款",
      terms_lead: "版本編號：{{terms_version}} | 營運商：{{company_name}} | 登記證號：{{business_registration_no}}",
      terms_body:
        "第1條 (營運商資訊與適用範圍)\n" +
        "本條款規範 {{company_name}} 提供之《禁制 (Forbidden Soul)》遊戲服務權利義務。\n" +
        "- 營運商/代表人：{{company_name}} / {{representative_name}}\n" +
        "- 統一編號/登記證號：{{business_registration_no}}\n" +
        "- 營業地址：{{business_address}} | 客服信箱：{{support_email}} / {{support_phone}}\n\n" +
        "第2條 (付費與免費鑽石區分及退費規範)\n" +
        "1. 帳號內明確區分「付費購買鑽石」與「免費贈送鑽石」，遊戲內消耗時優先扣除免費鑽石。\n" +
        "2. 透過 Google Play 購買後 7 日內且完全未使用之付費鑽石，得申請退費；已消耗於疲勞度回復 (100 鑽石) 或寫真卡第二張開啟 (50 鑽石) 之商品，一經提供即無法退費。\n" +
        "3. 限制行為能力人應經法定代理人同意後購買。\n\n" +
        "第3條 (終止營運通知、準據法與爭議處理)\n" +
        "如本服務終止營運，將於終止日至少 30 日前公告，並依定型化契約規定辦理未使用付費鑽石退費。除台灣強制性消費者保護規定優先適用外，本條款以大韓民國法律為準據法。\n\n" +
        "生效日期：2026 年 12 月 2 日",
      delete_title: "帳號與資料刪除申請",
      delete_lead: "提供遊戲內即時刪除與外部網頁申請兩種管道 (符合 Google Play 帳號刪除規範)。",
      delete_inapp_title: "方式 1：於遊戲內立即刪除",
      delete_inapp_steps: "開啟遊戲 > 63樓屋頂「設定」 > 帳號管理 > 申請刪除帳號 > 確認刪除",
      delete_web_title: "方式 2：已移除遊戲後的網頁刪除申請",
      delete_web_desc: "若您已刪除遊戲程式，請填寫下方表單產生申請信件或複製內容寄至 {{support_email}}，我們將於驗證身分後 7 個工作天內完成清除。",
      delete_table_head: ["分類", "資料內容", "處理與保存期間"],
      delete_table_rows: [
        ["立即永久刪除", "Google 帳號雜湊識別碼、探索/道具存檔、寫真卡蒐集、條款同意紀錄", "確認申請後立即永久刪除，無法復原"],
        ["依法分離保留", "Google Play 交易驗證參考鍵值、訂單紀錄與客服爭議處理紀錄", "依稅務與消費者保護法令分離保存 5 年後銷毀"]
      ],
      form_uid_label: "Google 帳號信箱或遊戲內 UID",
      form_uid_placeholder: "例如：player@gmail.com 或 帳號 UID",
      form_reason_label: "申請項目",
      form_reason_options: ["永久刪除帳號與全部雲端遊戲資料", "僅清除雲端遊戲進度存檔"],
      form_note_label: "補充說明 (選填)",
      form_submit_btn: "開啟郵件軟體寄送刪除申請",
      form_copy_btn: "複製申請內容",
      prob_title: "寫真卡抽取機率公告 (%)",
      prob_lead: "每次探索將於上層 (62F-45F) 配置 1 處、下層 (34F-2F) 配置 1-2 處寫真卡遭遇點。第一張免費翻開，第二張需消耗 50 鑽石開啟。",
      prob_rule_summary:
        "抽取規則：從對應區間卡池 (上層 7 款 / 下層 7 款) 中，若尚未持有卡片達 2 張以上，則僅自未持有候選池 (N 款) 采均等機率不放回抽出 2 張 (不足 2 張時依序改以全區未持有、區間全體、總卡池補足)。\n" +
        "付費 50 鑽石開啟第二張：扣除已免費揭曉之第一張後，於剩餘 (N - 1) 款中每張出現機率皆為 100 / (N - 1)%。",
      op_heading: "營運商與商業登記資訊",
      op_labels: ["營運商 / 遊戲名稱", "套件名稱", "代表人", "營業登記證號", "營業地址", "個資聯絡窗口", "客服聯絡"],
      ds_heading: "Google Play 資料安全性摘要",
      ds_head: ["資料類別", "蒐集項目", "使用目的", "廣告共享或販售"],
      ds_rows: [
        ["應用程式活動與帳號資訊", "Google UID、雲端遊戲進度、條款同意紀錄", "身分驗證與雲端存檔同步", "否 (委託 Google LLC / Firebase 處理)"],
        ["財務資訊 (購買紀錄)", "Google Play 內購驗證憑證、訂單編號 (不含卡號)", "伺服器驗證、防作弊、法定帳務留存", "否"]
      ],
      ret_heading: "資料刪除範圍與法定保存原則",
      del_warn: "帳號刪除申請經驗證並執行後，所有雲端遊戲存檔、已蒐集寫真卡及虛擬道具均無法復原。",
      prob_upper_heading: "上層卡池 (62F-45F / 共 7 款)",
      prob_lower_heading: "下層卡池 (34F-2F / 共 7 款)",
      prob_table_head: ["卡片 ID", "角色", "標題", "單格基礎機率", "兩張抽出機率", "第 2 張付費揭曉 (50 鑽石, 剩餘 N-1)"]
    }
  };

  function getLang() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get("lang");
    if (q === "ko" || q === "en" || q === "zh-TW") {
      return q;
    }
    var nav = (navigator.language || "").toLowerCase();
    if (nav.indexOf("zh") === 0) return "zh-TW";
    if (nav.indexOf("en") === 0) return "en";
    return "ko";
  }

  function withLang(page, lang) {
    return page + "?lang=" + encodeURIComponent(lang);
  }

  function renderHeader(activeKey, lang) {
    var host = document.getElementById("site-header");
    if (!host) return;
    var labels = NAV_TEXT[lang] || NAV_TEXT.ko;
    var items = [
      { key: "home", href: withLang("index.html", lang), text: labels.home },
      { key: "privacy", href: withLang("privacy.html", lang), text: labels.privacy },
      { key: "terms", href: withLang("terms.html", lang), text: labels.terms },
      { key: "delete", href: withLang("delete-account.html", lang), text: labels.delete_acc },
      { key: "prob", href: withLang("probability.html", lang), text: labels.prob }
    ];
    var navHtml = items.map(function (it) {
      var cls = it.key === activeKey ? ' class="active"' : "";
      return '<a href="' + it.href + '"' + cls + ">" + it.text + "</a>";
    }).join("");

    var langs = [
      { code: "ko", label: "KR 한국어" },
      { code: "en", label: "US English" },
      { code: "zh-TW", label: "TW 繁體中文" }
    ];
    var langHtml = langs.map(function (l) {
      var cls = l.code === lang ? "lang-btn active" : "lang-btn";
      return '<button type="button" class="' + cls + '" data-lang="' + l.code + '">' + l.label + "</button>";
    }).join("");

    var p = getProfile(lang);
    host.innerHTML =
      '<div class="header-inner">' +
        '<a class="brand" href="' + withLang("index.html", lang) + '">' +
          '<span class="brand-title">' + p.app_name + "</span>" +
          '<span class="brand-meta">' + p.company_name + " / " + p.package_name + "</span>" +
        "</a>" +
        '<div class="nav-row">' +
          '<nav class="nav-links" aria-label="Legal Navigation">' + navHtml + "</nav>" +
          '<div class="lang-switcher" role="group" aria-label="Language Switcher">' + langHtml + "</div>" +
        "</div>" +
      "</div>";

    host.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextLang = btn.getAttribute("data-lang");
        var url = new URL(window.location.href);
        url.searchParams.set("lang", nextLang);
        window.location.href = url.toString();
      });
    });
  }

  function renderFooter(lang) {
    var f = document.getElementById("site-footer");
    if (!f) return;
    var p = getProfile(lang);
    f.innerHTML =
      '<div class="footer-inner">' +
        "<span>" + p.company_name + " | Rep: " + p.representative_name + " | Reg: " + p.business_registration_no + (p.ecommerce_registration_no ? (" / " + p.ecommerce_registration_no) : "") + "</span>" +
        '<span>Support: <a href="mailto:' + p.support_email + '">' + p.support_email + "</a> | Ver " + p.terms_version + "</span>" +
      "</div>";
  }

  window.MM_LEGAL = {
    profile: OPERATOR_PROFILE,
    getProfile: getProfile,
    pools: PHOTOCARD_POOLS,
    getLang: getLang,
    withLang: withLang,
    t: function (lang) { return LOCALE_CONTENT[lang] || LOCALE_CONTENT.ko; },
    resolve: resolvePlaceholders,
    renderChrome: function (activeKey) {
      var lang = getLang();
      document.documentElement.lang = lang;
      renderHeader(activeKey, lang);
      renderFooter(lang);
      return { lang: lang, copy: LOCALE_CONTENT[lang] || LOCALE_CONTENT.ko };
    }
  };
})();

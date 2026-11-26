import type { Diccionario } from "../tipos";

/** 한국어. es.ts에서 번역. */
const ko: Diccionario = {
  meta: {
    titulo: "Zexu Guo — 포트폴리오",
    descripcion:
      "Zexu Guo, 바르셀로나의 주니어 개발자(DAM, 42). 웹 애플리케이션, 데이터베이스, 소규모 비즈니스를 위한 도구를 만듭니다. 인턴십 또는 원격 주니어 포지션을 찾고 있습니다.",
    descripcionCorta: "주니어 개발자: 웹 애플리케이션, 데이터베이스, 소규모 비즈니스를 위한 도구.",
    sitio: "Zexu Guo 포트폴리오",
    ogAlt: "주니어 개발자 Zexu Guo의 포트폴리오",
    puesto: "주니어 개발자",
  },
  ui: {
    saltar: "본문으로 건너뛰기",
    navPrincipal: "주 메뉴",
    nav: { trabajo: "작업", sobreMi: "소개", contacto: "연락처" },
    idioma: "언어",
    disponible: "구직 중",
    verTrabajo: "작업 보기",
    heroFrase: "주니어 개발자. 데이터베이스부터 화면까지 *웹 애플리케이션*을 만듭니다.",
    queHago: "(01) — 하는 일",
    trabajoTitulo: "*주요* 작업",
    verEnVivo: "라이브 프로젝트 보기",
    abrir: "열기 ↗",
    abrirEn: "새 탭에서 {titulo} 열기",
    casoEstudio: "케이스 스터디",
    caso: { problema: "문제", hice: "한 일", reto: "기술적 과제", resultado: "결과" },
    tambien: "그 밖의 프로젝트",
    herramientasTitulo: "사용하는 *기술*",
    formacion: "학력",
    sobreTitulo: "*만드는* 사람",
    sobreFrase: "하드웨어와 네트워크에서 *소프트웨어로.*",
    fuera: "화면 밖에서는",
    ahoraMismo: "요즘 하는 일",
    actualizado: "{fecha} 업데이트",
    hackathonsFrase: "*마감*과 팀이 있을 때 가장 잘 배웁니다. 그래서 해커톤에 나갑니다.",
    arrastra: "드래그",
    siguienteFoto: "다음 사진",
    contactoBusco: "인턴십 또는 원격 주니어 포지션을 찾고 있습니다",
    hablamos: "*이야기* 나눠볼까요?",
    escribir: "메일 보내기",
    copiarEmail: "이메일 복사",
    copiado: "복사됨 ✓",
    guardarContacto: "연락처 저장",
    volverArriba: "맨 위로 ↑",
    noEncontrado: {
      codigo: "오류 404",
      titulo: "존재하지 않는 페이지입니다",
      texto: "링크가 잘못되었거나 페이지가 이동되었을 수 있습니다. 포트폴리오 전체 내용은 첫 페이지에 있습니다.",
      volver: "첫 페이지로 돌아가기",
    },
  },
  presentacion: { rol: "주니어 개발자 · 바르셀로나" },
  manifiesto:
    "*소규모 비즈니스를 위한* 웹 애플리케이션과 도구를 데이터베이스부터 화면까지 만듭니다. *42 Barcelona*와 DAM에서 배우고 있으며, 제가 아는 것 대부분은 *실제로 쓰이는 것을 만들면서* 익혔습니다.",
  cifras: ["케이스 스터디가 있는 프로젝트", "해커톤 참가(2026–2027)", "프로젝트의 자동화 테스트", "Libft(42)의 C 함수"],
  tecnico: {
    intro:
      "하드웨어와 네트워크로 시작해 점점 소프트웨어로 옮겨 왔기 때문에, 데이터베이스든 Linux 서버든 똑같이 다룰 수 있습니다. 아는 것 대부분은 실제 프로젝트를 만들면서 배웠습니다.",
    stack: [
      { grupo: "언어", items: ["C", "Java", "Python", "JavaScript", "TypeScript", "SQL", "HTML, CSS"] },
      { grupo: "웹", items: ["Next.js", "React", "Tailwind CSS", "GSAP", "Three.js"] },
      { grupo: "데이터와 클라우드", items: ["PostgreSQL", "Supabase", "Redis", "Prisma", "NumPy, pandas", "Vercel"] },
      { grupo: "시스템과 도구", items: ["Linux", "Shell", "Git, GitHub", "REST API", "Ollama(로컬 AI)"] },
    ],
    formacion: [
      {
        titulo: "DAM · 멀티플랫폼 애플리케이션 개발(스페인 고등 직업교육 과정)",
        lugar: "ITIC Barcelona · 1학년 재학 중",
        texto: "프로그래밍, 데이터베이스, 컴퓨터 시스템, 마크업 언어, 기업 경영(ERP/CRM), 비즈니스 영어.",
      },
      {
        titulo: "42 Barcelona",
        lugar: "프로그래밍 스쿨 · 재학 중",
        texto: "교수도 시간표도 없이, 프로젝트를 하고 학생끼리 서로 평가하며 배웁니다. Shell과 C Piscine을 마쳤고 Libft(C 표준 라이브러리 함수 43개)를 완성했습니다.",
      },
      {
        titulo: "SMX · 마이크로컴퓨터 시스템 및 네트워크(중등 직업교육 과정)",
        lugar: "Escola del Treball · 중등 직업교육 과정",
        texto: "컴퓨터 조립 및 유지보수, 네트워크, 운영체제, 정보 보안.",
      },
    ],
    hackathons:
      "해커톤: Logos 팀으로 NASA Space Apps Challenge 2026(Terra Vista), Kronos 팀으로 Talent Arena의 More Than A Hack 2027에 참가했습니다.",
  },
  sobreMi: {
    texto:
      "바르셀로나 출신 Zexu입니다. 하드웨어와 네트워크로 IT에 입문해 조금씩 소프트웨어로 옮겨 왔습니다. 바르셀로나와 포르투갈(Erasmus)에서 기술 지원 및 시스템 엔지니어로 일했습니다. 실제로 쓸 수 있는 것을 만들면서 배우는 것을 좋아합니다.",
    intereses: [
      { titulo: "클라이밍", texto: "실내 암장과 볼더링." },
      { titulo: "경영·건설 게임", texto: "Factorio, Cities: Skylines, Kerbal Space Program." },
      { titulo: "만화, 애니메이션, 영화", texto: "그리고 음악도 많이." },
      { titulo: "운동", texto: "철인 3종 경기를 준비 중입니다: 헬스, 러닝, 사이클." },
    ],
    ahora: [
      "Libft를 마무리하고 42에서의 디펜스(평가)를 준비하고 있습니다.",
      "DAM 1학년 재학 중: 프로그래밍, 데이터베이스, 시스템.",
      "이 포트폴리오와 제 프로젝트(교육 플랫폼, 자동 영상 제작)를 다듬고 있습니다.",
      "첫 해커톤을 막 마쳤습니다: Logos 팀으로 NASA Space Apps Challenge 2026에 참가.",
      "More Than A Hack 2027(Talent Arena) 과제인 Kronos를 제출하고 있습니다.",
    ],
    fecha: "2026년 11월",
  },
  fotos: {
    perfil: { alt: "밝은 배경 앞에서 미소 짓는 Zexu Guo의 인물 사진", pie: "Zexu Guo, 바르셀로나" },
    eventoRetrato: { alt: "테크 행사에서 팔짱을 낀 Zexu Guo", pie: "테크 행사에서, 바르셀로나" },
    evento: { alt: "테크 행사에서 팔짱을 낀 Zexu Guo", pie: "테크 행사에서, 바르셀로나" },
    pitch: {
      alt: "해커톤 관객 앞에서 팀과 함께 마이크를 들고 발표하는 Zexu Guo",
      pie: "Logos 팀과 함께 발표 · NASA Space Apps Challenge 2026",
    },
  },
  proyectos: {
    "terra-vista": {
      nombre: "Terra Vista · NASA Space Apps Challenge 2026",
      resumen: "Logos 팀으로 참가한 NASA 해커톤: 달이나 화성으로 가는 구체적인 임무를 지구 어디에서 훈련할 수 있는지 보여 줍니다.",
      stack: ["Next.js", "TypeScript", "Three.js", "NASA 데이터"],
      alt: "지구와 옆의 달, 번호가 매겨진 아날로그 지역들. 왼쪽에는 임무 설명",
      nota: "커버는 공개된 웹사이트 화면 캡처",
      caso: {
        problema: "기존 아날로그 지역 지도는 '어디가 달과 비슷한가'를 묻습니다. 저희는 '구체적인 임무를 어디에서 훈련할 수 있는가'를 물었습니다.",
        hice: "5인 팀: 3D 지구본이 있는 웹사이트, 실제 탐사 캠페인에서 가져온 4개의 임무, 조건별로 매긴 각 지역의 점수, 실제 지형 위에 기지를 계획하는 모드.",
        reto: "모든 숫자의 출처를 밝히고, 실제 캠페인으로 검증된 것과 계산만 된 것을 구분하는 것.",
        resultado: "기한 내 제출 및 공개, 연구할 만한 새로운 지역 19곳을 제안했습니다. 수상은 못 했지만 프로젝트는 남았습니다.",
      },
    },
    kronos: {
      nombre: "Kronos · More Than A Hack 2027(Talent Arena)",
      resumen: "축구 경기의 트래킹 데이터로 어느 팀이 공을 갖고 있는지 프레임 단위로 판별합니다.",
      stack: ["Python", "NumPy", "pandas", "마르코프 모델"],
      alt: "Kronos 커버: 빨간 팀과 파란 팀 선수, 공이 있는 원근법 축구장",
      nota: "커버: 공개 데이터 경기(SkillCorner)를 바탕으로 그린 경기장 일러스트이며, 과제 데이터가 아닙니다",
      caso: {
        problema: "한 경기 전체, 199,319 프레임. 그중 41%의 시간 동안 공이 감지되지 않습니다.",
        hice: "세 가지 상태(홈, 원정, 세트피스)의 은닉 마르코프 모델을 Viterbi로 디코딩하고, 공과의 거리, 팀 대형, 세트피스 신호라는 세 가지 단서를 사용했습니다.",
        reto: "과제 경기의 레이블은 전혀 쓰지 않고 다른 경기만으로 12개의 파라미터를 조정하는 것.",
        resultado: "따로 남겨 둔 10경기에서 과제 지표(spellF1)가 0.408에서 0.528로 올랐습니다. 11월 17일 제출.",
      },
    },
    granja: {
      nombre: "프로그래밍 교육 플랫폼",
      resumen: "농장 드론을 프로그래밍하며 Java와 C를 배우는 게임. 코드는 실제로 컴파일됩니다.",
      stack: ["JavaScript", "Three.js", "Postgres", "Vercel"],
      alt: "플랫폼 시작 화면: 10개 월드가 있는 섬 지도와 계정 생성 양식",
      nota: "커버는 공개 시작 화면 캡처",
      caso: {
        problema: "아무것도 설치하지 않고 Java와 C를 연습하고, 42와 비슷한 방식으로 채점받는 것.",
        hice: "브라우저 에디터, 10개 월드에 40개 레벨, 계정, 클라우드 저장, 주간 리그.",
        reto: "공유 무료 할당량 안에서 남의 코드를 안전하게 실행하는 것: 권한 없는 사용자, 대기열, 1인당 실행 횟수 제한.",
        resultado: "배포 완료, 자동화 테스트 30개 통과. 실제 수업에서의 테스트는 아직입니다.",
      },
    },
    "crm-leads": {
      nombre: "리드 발굴 CRM",
      resumen: "웹사이트가 없는 지역 업체를 찾아 점수를 매기고 영업 퍼널로 관리하는 도구.",
      stack: ["JavaScript", "Vercel Functions", "Redis", "OpenStreetMap"],
      alt: "구성도: 업체 검색, 리드 점수, 영업 퍼널, 일정, 청구서",
      nota: "작동 구성도(실제 데이터 없음)",
      caso: {
        problema: "웹사이트가 없는 지역 업체를 찾아 관리하는 일이 수작업으로 흩어져 있었습니다.",
        hice: "OpenStreetMap 공개 데이터 기반 검색, 리드 점수, 영업 퍼널, 일정, 청구서.",
        reto: "프레임워크도 npm도 없이(HTML, JavaScript, 서버리스 함수) 만들고, 프로덕션에서는 Redis, 로컬에서는 파일에 데이터를 저장하는 것.",
        resultado: "로컬에서 작동하며 아직 실제 고객은 없습니다. 다음 단계: 프로덕션 검증과 API 보안 강화.",
      },
    },
    "taller-crm": {
      nombre: "수리점용 CRM",
      resumen: "고객, 수리, 결제, QR 코드가 있는 접수증, 고객용 공개 진행 조회. 여러 매장 지원.",
      stack: ["Next.js", "React", "Supabase"],
      alt: "구성도: 고객과 수리, 결제, QR 접수증, 공개 진행 조회",
      nota: "작동 구성도(실제 데이터 없음)",
      caso: {
        problema: "수리점은 스프레드시트 없이 고객, 수리, 수금을 관리할 방법이 필요합니다.",
        hice: "고객 및 수리 카드, 견적, 결제와 미수금, 인쇄 가능한 QR 접수증, 공개 진행 조회 페이지.",
      },
    },
    trading: {
      nombre: "알고리즘 트레이딩 봇(데모 계정)",
      resumen: "언어 모델이 거래를 제안하고 코드로 작성된 리스크 계층이 이를 검증합니다. 가상 자금만 사용합니다.",
      stack: ["Python", "OKX API", "Claude API", "테스트"],
      alt: "구성도: 시장 데이터, LLM 제안, 코드 리스크 계층, 데모 계정 주문",
      nota: "작동 구성도(거래 내역·잔고 없음)",
      caso: {
        problema: "투자 결정에 언어 모델을 쓰되, 과도한 위험을 감수하지 못하게 하는 것.",
        hice: "LLM이 제안하고, 코드로 된 리스크 규칙이 모든 주문을 검증합니다. 데모가 아닌 계정은 프로그램이 모두 거부합니다.",
        reto: "로컬 포트폴리오를 항상 거래소와 일치시키는 것: 자동 대사와 상태 알림.",
        resultado: "자동화 테스트 170개. 데모 결과는 표본이 작아 아직 결론을 내릴 수 없습니다.",
      },
    },
    videos: {
      nombre: "AI 자동 영상 파이프라인",
      resumen: "직접 만든 3D 캐릭터로 60–75초 세로 영상을 생성하는 프로토타입: 대본, 음성, 장면, 렌더링.",
      stack: ["Three.js", "Remotion", "Python"],
      alt: "주황색 모자를 쓴 캐릭터가 기차에 탄 3D 애니메이션 영상의 세 프레임",
      nota: "커버는 이 파이프라인이 직접 생성한 영상의 프레임",
      caso: {
        problema: "유료 도구에 돈을 쓰지 않고 세로형 숏폼 영상을 만드는 것.",
        hice: "대본, 음성, 직접 만든 캐릭터의 3D 장면, 자동 렌더링으로 이어지는 흐름.",
        reto: "음성, 자막, 애니메이션의 싱크를 유지하는 것.",
        resultado: "70초 분량의 첫 완성 영상을 처음부터 끝까지 자동으로 생성했습니다. 아직 공개 전이며 다듬을 부분이 남아 있습니다.",
      },
    },
  },
  tambien: [
    "개인 웹 다이어리(비공개): Next.js, Prisma, Supabase로 만든 캘린더, 습관, 추억 기록. 테스트 105개.",
    "Ollama로 로컬 AI: 제 컴퓨터에서 3B와 7B Qwen 모델을 실행하고 Modelfile로 캐릭터를 정의했습니다.",
    "지금 이 순간의 지구: NASA 이벤트(EONET API)를 보여 주는 지도, 해커톤 연습용.",
  ],
};

export default ko;

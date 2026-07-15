export interface Book {
  rank: number;
  title: string;
  author: string;
  publisher: string;
  pubDate: string;
  price: number;
  link: string;
  category: "AI" | "Programming" | "Design" | "EdTech" | "Office";
}

export const booksData: Book[] = [
  {
    rank: 1,
    title: "바로바로 클로드 with 코워크, 스킬, 클로드 코드, 디자인",
    author: "차진우",
    publisher: "골든래빗",
    pubDate: "2026년 05월",
    price: 25200,
    link: "https://www.yes24.com/product/goods/189114943",
    category: "AI"
  },
  {
    rank: 2,
    title: "혼자 공부하는 바이브 코딩 with 클로드 코드",
    author: "조태호",
    publisher: "한빛미디어",
    pubDate: "2025년 12월",
    price: 27000,
    link: "https://www.yes24.com/product/goods/167573138",
    category: "Programming"
  },
  {
    rank: 3,
    title: "뚝딱 바로 써먹는 AI 3대장 챗GPT · 제미나이 · 클로드",
    author: "코리아교육그룹 연구소",
    publisher: "안경다리BOOKS",
    pubDate: "2026년 06월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/192148896",
    category: "AI"
  },
  {
    rank: 4,
    title: "이게 되네? 제미나이 완전 미친 활용법 81제",
    author: "오힘찬",
    publisher: "골든래빗",
    pubDate: "2026년 02월",
    price: 21600,
    link: "https://www.yes24.com/product/goods/176901674",
    category: "AI"
  },
  {
    rank: 5,
    title: "요즘 교사를 위한 에듀테크 5대장 : 캔바, 패들렛, 북크리에이터, 노션, 챗GPT∙제미나이",
    author: "안익재, 황의태",
    publisher: "앤써북",
    pubDate: "2025년 12월",
    price: 17820,
    link: "https://www.yes24.com/product/goods/169849422",
    category: "EdTech"
  },
  {
    rank: 6,
    title: "돈이 되네? 취미 그림이 전 세계로 팔리는 스톡 이미지",
    author: "스튜디오 홍차",
    publisher: "골든래빗",
    pubDate: "2026년 07월",
    price: 23220,
    link: "https://www.yes24.com/product/goods/193587161",
    category: "Design"
  },
  {
    rank: 7,
    title: "AI 시대의 질문력, 프롬프트 엔지니어링",
    author: "류한석",
    publisher: "코리아닷컴(Korea.com)",
    pubDate: "2025년 08월",
    price: 24300,
    link: "https://www.yes24.com/product/goods/150566390",
    category: "AI"
  },
  {
    rank: 8,
    title: "한눈에 보는 AI 반도체 산업",
    author: "MrTrigger",
    publisher: "한빛미디어",
    pubDate: "2026년 03월",
    price: 23400,
    link: "https://www.yes24.com/product/goods/183751609",
    category: "AI"
  },
  {
    rank: 9,
    title: "하네스 엔지니어링 with 클로드 코드",
    author: "황민호",
    publisher: "한빛미디어",
    pubDate: "2026년 06월",
    price: 27000,
    link: "https://www.yes24.com/product/goods/189818905",
    category: "Programming"
  },
  {
    rank: 10,
    title: "요즘 교사를 위한 AI 바이브 코딩 활용 가이드 with 2022 개정 교육과정",
    author: "공지훈, 곽수창, 박준효",
    publisher: "한빛미디어",
    pubDate: "2026년 05월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/189413191",
    category: "EdTech"
  },
  {
    rank: 11,
    title: "챗GPT · 제미나이 · 클로드까지 모두를 위한 AI",
    author: "지현이",
    publisher: "시프트",
    pubDate: "2026년 07월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/192877325",
    category: "AI"
  },
  {
    rank: 12,
    title: "바쁜 교사를 위한 바로 쓰는 AI",
    author: "전소영, 이태화, 조두연",
    publisher: "사회평론아카데미",
    pubDate: "2026년 04월",
    price: 21600,
    link: "https://www.yes24.com/product/goods/185897982",
    category: "EdTech"
  },
  {
    rank: 13,
    title: "현직 영어 쌤들의 바로 통하는 영어 수업 루틴 찐 실전 ChatGPT",
    author: "권수정, 장은정, 이민화, 강미나, 유지민",
    publisher: "광문각출판미디어",
    pubDate: "2026년 07월",
    price: 19000,
    link: "https://www.yes24.com/product/goods/193389466",
    category: "EdTech"
  },
  {
    rank: 14,
    title: "클로드 코드로 시작하는 실전 에이전틱 코딩",
    author: "Goos Kim",
    publisher: "더 타이즈",
    pubDate: "2026년 05월",
    price: 29700,
    link: "https://www.yes24.com/product/goods/189211422",
    category: "Programming"
  },
  {
    rank: 15,
    title: "요즘 교사를 위한 AI 수업 활용 가이드 with 2022 개정 교육과정",
    author: "박진환, 공지훈, 서원진",
    publisher: "한빛미디어",
    pubDate: "2025년 05월",
    price: 18000,
    link: "https://www.yes24.com/product/goods/145426898",
    category: "EdTech"
  },
  {
    rank: 17,
    title: "된다! 캡컷 영상 편집",
    author: "지민이",
    publisher: "이지스퍼블리싱",
    pubDate: "2026년 05월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/188182444",
    category: "Design"
  },
  {
    rank: 18,
    title: "진짜 쓰는 실무 엑셀",
    author: "전진권",
    publisher: "제이펍",
    pubDate: "2022년 02월",
    price: 18900,
    link: "https://www.yes24.com/product/goods/106711883",
    category: "Office"
  },
  {
    rank: 19,
    title: "Do it! 점프 투 파이썬",
    author: "박응용",
    publisher: "이지스퍼블리싱",
    pubDate: "2023년 06월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/119293186",
    category: "Programming"
  },
  {
    rank: 20,
    title: "조코딩의 바이브 코딩 1인 창업 with 클로드 코드, 수파베이스, 스트라이프",
    author: "조동근",
    publisher: "한빛미디어",
    pubDate: "2026년 05월",
    price: 27000,
    link: "https://www.yes24.com/product/goods/189855418",
    category: "Programming"
  },
  {
    rank: 22,
    title: "UX의 언어들",
    author: "한성희, 신행철",
    publisher: "파지트",
    pubDate: "2026년 07월",
    price: 15300,
    link: "https://www.yes24.com/product/goods/193444437",
    category: "Design"
  },
  {
    rank: 23,
    title: "바로바로 제미나이 X 구글 AI",
    author: "공냥이",
    publisher: "골든래빗",
    pubDate: "2026년 06월",
    price: 21600,
    link: "https://www.yes24.com/product/goods/189114942",
    category: "AI"
  },
  {
    rank: 24,
    title: "클로드 코드 마스터",
    author: "이남희, 백승현",
    publisher: "한빛미디어",
    pubDate: "2026년 04월",
    price: 32400,
    link: "https://www.yes24.com/product/goods/186846424",
    category: "AI"
  },
  {
    rank: 26,
    title: "혼자 공부하는 파이썬",
    author: "윤인성",
    publisher: "한빛미디어",
    pubDate: "2022년 06월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/109625396",
    category: "Programming"
  },
  {
    rank: 30,
    title: "된다! 하루 만에 끝내는 제미나이 활용법",
    author: "권서림",
    publisher: "이지스퍼블리싱",
    pubDate: "2025년 11월",
    price: 18000,
    link: "https://www.yes24.com/product/goods/163301895",
    category: "AI"
  },
  {
    rank: 31,
    title: "클로드 올인원 with 코워크, 코드, 디자인",
    author: "클리커, 강민혁",
    publisher: "한빛미디어",
    pubDate: "2026년 06월",
    price: 28800,
    link: "https://www.yes24.com/product/goods/192127768",
    category: "AI"
  },
  {
    rank: 33,
    title: "딥 유토피아",
    author: "닉 보스트롬, 김의석",
    publisher: "까치(까치글방)",
    pubDate: "2026년 05월",
    price: 25200,
    link: "https://www.yes24.com/product/goods/192878493",
    category: "AI"
  },
  {
    rank: 35,
    title: "원하는 대로 튜닝하는 나만의 sLLM",
    author: "오지영",
    publisher: "길벗",
    pubDate: "2026년 07월",
    price: 30600,
    link: "https://www.yes24.com/product/goods/193160264",
    category: "AI"
  },
  {
    rank: 36,
    title: "요즘 교사를 위한 구글 AI 3대장 _ 제미나이, 노트북LM, AI 스튜디오",
    author: "송명신, 최연준, 최수진, 양서현",
    publisher: "앤써북",
    pubDate: "2026년 06월",
    price: 15930,
    link: "https://www.yes24.com/product/goods/191481932",
    category: "EdTech"
  },
  {
    rank: 38,
    title: "한 권으로 끝내는 제미나이 재테크",
    author: "조성호",
    publisher: "한빛미디어",
    pubDate: "2026년 07월",
    price: 18900,
    link: "https://www.yes24.com/product/goods/193044742",
    category: "Office"
  },
  {
    rank: 40,
    title: "세컨드 브레인은 옵시디언 with 클로드 코드",
    author: "시안",
    publisher: "골든래빗",
    pubDate: "2026년 04월",
    price: 23750,
    link: "https://www.yes24.com/product/goods/184275427",
    category: "Office"
  },
  {
    rank: 45,
    title: "AI 시대에 개발자가 알아야 할 인프라 구성 배포 with 클로드 코드",
    author: "조훈",
    publisher: "길벗",
    pubDate: "2026년 06월",
    price: 21600,
    link: "https://www.yes24.com/product/goods/191693950",
    category: "Programming"
  },
  {
    rank: 54,
    title: "혼자 공부하는 머신러닝+딥러닝",
    author: "박해선",
    publisher: "한빛미디어",
    pubDate: "2025년 04월",
    price: 28800,
    link: "https://www.yes24.com/product/goods/143912145",
    category: "Programming"
  },
  {
    rank: 60,
    title: "딸깍! 나의 업무 비서 클로드 with 엑셀, 파워포인트",
    author: "LearnAI Team",
    publisher: "위키북스",
    pubDate: "2026년 07월",
    price: 23400,
    link: "https://www.yes24.com/product/goods/192564690",
    category: "Office"
  },
  {
    rank: 64,
    title: "혼자 공부하는 C 언어",
    author: "서현우",
    publisher: "한빛미디어",
    pubDate: "2023년 05월",
    price: 23400,
    link: "https://www.yes24.com/product/goods/118982111",
    category: "Programming"
  },
  {
    rank: 65,
    title: "혼자 공부하는 컴퓨터 구조+운영체제",
    author: "강민철",
    publisher: "한빛미디어",
    pubDate: "2022년 08월",
    price: 25200,
    link: "https://www.yes24.com/product/goods/111378840",
    category: "Programming"
  },
  {
    rank: 72,
    title: "된다! 하루 만에 끝내는 챗GPT 활용법",
    author: "프롬프트 크리에이터",
    publisher: "이지스퍼블리싱",
    pubDate: "2025년 06월",
    price: 18000,
    link: "https://www.yes24.com/product/goods/146955725",
    category: "AI"
  },
  {
    rank: 76,
    title: "AI 에이전트 엔지니어링",
    author: "마이클 알바다, 강민혁",
    publisher: "한빛미디어",
    pubDate: "2026년 01월",
    price: 28800,
    link: "https://www.yes24.com/product/goods/174018513",
    category: "AI"
  },
  {
    rank: 77,
    title: "Do it! LLM을 활용한 AI 에이전트 개발 입문",
    author: "이성용",
    publisher: "이지스퍼블리싱",
    pubDate: "2025년 05월",
    price: 31500,
    link: "https://www.yes24.com/product/goods/146036009",
    category: "AI"
  },
  {
    rank: 85,
    title: "코딩 몰라도 시작하는 바이브 코딩",
    author: "박인찬",
    publisher: "혜지원",
    pubDate: "2026년 07월",
    price: 18000,
    link: "https://www.yes24.com/product/goods/193391571",
    category: "Programming"
  },
  {
    rank: 87,
    title: "벡터 데이터베이스 설계와 구축",
    author: "송기상",
    publisher: "아이리포",
    pubDate: "2026년 07월",
    price: 17820,
    link: "https://www.yes24.com/product/goods/192962342",
    category: "AI"
  },
  {
    rank: 90,
    title: "그림으로 이해하는 IT 인프라 구조와 기술",
    author: "츠루나가 신이치, 야마모토 나오아키, 야마네 다케노부",
    publisher: "길벗",
    pubDate: "2026년 06월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/192533233",
    category: "Programming"
  },
  {
    rank: 106,
    title: "밑바닥부터 만들면서 배우는 LLM",
    author: "세바스찬 라시카, 박해선",
    publisher: "길벗",
    pubDate: "2025년 09월",
    price: 36000,
    link: "https://www.yes24.com/product/goods/154099735",
    category: "AI"
  },
  {
    rank: 116,
    title: "핸즈온 LLM",
    author: "제이 알아마르, 마르턴 흐루턴도르스트, 박해선",
    publisher: "한빛미디어",
    pubDate: "2025년 06월",
    price: 34200,
    link: "https://www.yes24.com/product/goods/146828240",
    category: "AI"
  },
  {
    rank: 118,
    title: "핸즈온 머신러닝",
    author: "오렐리앙 제롱, 박해선",
    publisher: "한빛미디어",
    pubDate: "2023년 09월",
    price: 54000,
    link: "https://www.yes24.com/product/goods/122338517",
    category: "Programming"
  },
  {
    rank: 119,
    title: "혼자 공부하는 SQL",
    author: "우재남",
    publisher: "한빛미디어",
    pubDate: "2021년 11월",
    price: 21600,
    link: "https://www.yes24.com/product/goods/104661489",
    category: "Programming"
  },
  {
    rank: 120,
    title: "미래를 바꾼 아홉 가지 알고리즘",
    author: "존 맥코믹, 민병교",
    publisher: "에이콘출판사",
    pubDate: "2013년 05월",
    price: 16920,
    link: "https://www.yes24.com/product/goods/8921236",
    category: "Programming"
  },
  {
    rank: 123,
    title: "요즘 바이브 코딩 수익화 앱 만들기 with 커서 AI 마켓 등록",
    author: "시몬",
    publisher: "골든래빗",
    pubDate: "2026년 07월",
    price: 30600,
    link: "https://www.yes24.com/product/goods/193084292",
    category: "Programming"
  },
  {
    rank: 127,
    title: "딸깍! 바이브 코딩 by 안티그래비티",
    author: "반병현",
    publisher: "생능북스",
    pubDate: "2026년 04월",
    price: 22500,
    link: "https://www.yes24.com/product/goods/184675866",
    category: "Programming"
  },
  {
    rank: 131,
    title: "맛있는 디자인 피그마 with AI",
    author: "이영주",
    publisher: "한빛미디어",
    pubDate: "2026년 02월",
    price: 25200,
    link: "https://www.yes24.com/product/goods/179694520",
    category: "Design"
  },
  {
    rank: 136,
    title: "AI 엔지니어링",
    author: "칩 후옌, 변성윤",
    publisher: "한빛미디어",
    pubDate: "2025년 09월",
    price: 36000,
    link: "https://www.yes24.com/product/goods/154925812",
    category: "AI"
  },
  {
    rank: 140,
    title: "업무와 일상을 정리하는 새로운 방법 노션",
    author: "전시진",
    publisher: "제이펍",
    pubDate: "2025년 06월",
    price: 21600,
    link: "https://www.yes24.com/product/goods/147074475",
    category: "Office"
  },
  {
    rank: 141,
    title: "UX/UI 디자이너를 위한 실무 피그마",
    author: "클레어 정",
    publisher: "한빛미디어",
    pubDate: "2025년 05월",
    price: 25200,
    link: "https://www.yes24.com/product/goods/146705191",
    category: "Design"
  },
  {
    rank: 149,
    title: "가상 면접 사례로 배우는 대규모 시스템 설계 기초",
    author: "알렉스 쉬, 이병준",
    publisher: "인사이트(insight)",
    pubDate: "2021년 07월",
    price: 21600,
    link: "https://www.yes24.com/product/goods/102819435",
    category: "Programming"
  },
  {
    rank: 151,
    title: "데이터 중심 애플리케이션 설계",
    author: "마틴 클레프만, 정재부, 김영준, 이도경",
    publisher: "위키북스",
    pubDate: "2018년 04월",
    price: 32400,
    link: "https://www.yes24.com/product/goods/59566585",
    category: "Programming"
  },
  {
    rank: 157,
    title: "심플 디자인",
    author: "박영록",
    publisher: "위키북스",
    pubDate: "2026년 07월",
    price: 16200,
    link: "https://www.yes24.com/product/goods/193058538",
    category: "Design"
  },
  {
    rank: 176,
    title: "요즘 바이브 코딩 클로드 코드 완벽 가이드",
    author: "최지호",
    publisher: "골든래빗",
    pubDate: "2025년 09월",
    price: 21600,
    link: "https://www.yes24.com/product/goods/151850127",
    category: "AI"
  },
  {
    rank: 204,
    title: "유튜브 AI 비서 고용하기 제미나이 X 노트북LM X 구글 스프레드시트",
    author: "조현정",
    publisher: "골든래빗",
    pubDate: "2026년 06월",
    price: 21600,
    link: "https://www.yes24.com/product/goods/189823964",
    category: "Office"
  },
  {
    rank: 207,
    title: "그림으로 배우는 생성형 AI",
    author: "프리양카 베르가디아, 발리아파 락슈마난, 류광",
    publisher: "한빛미디어",
    pubDate: "2026년 04월",
    price: 29700,
    link: "https://www.yes24.com/product/goods/186663875",
    category: "AI"
  },
  {
    rank: 211,
    title: "오픈클로 with GPT, 제미나이, 클로드",
    author: "강민혁",
    publisher: "한빛미디어",
    pubDate: "2026년 03월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/180510836",
    category: "AI"
  },
  {
    rank: 224,
    title: "회사에서 바로 통하는 실무 엑셀",
    author: "한은숙",
    publisher: "한빛미디어",
    pubDate: "2025년 06월",
    price: 20700,
    link: "https://www.yes24.com/product/goods/147561155",
    category: "Office"
  },
  {
    rank: 228,
    title: "밑바닥부터 시작하는 딥러닝 1",
    author: "사이토 고키, 개앞맵시",
    publisher: "한빛미디어",
    pubDate: "2025년 01월",
    price: 23400,
    link: "https://www.yes24.com/product/goods/141787639",
    category: "Programming"
  },
  {
    rank: 229,
    title: "혼자 해도 프로 선생님처럼 잘 만드는 학교 수업 자료 with 캔바 Canva",
    author: "김태훈, 김한나, 김예슬",
    publisher: "한빛미디어",
    pubDate: "2024년 10월",
    price: 20700,
    link: "https://www.yes24.com/product/goods/135760031",
    category: "EdTech"
  },
  {
    rank: 231,
    title: "Do it! 5일 만에 끝내는 깃&깃허브 입문",
    author: "고경희, 이고잉",
    publisher: "이지스퍼블리싱",
    pubDate: "2024년 08월",
    price: 16200,
    link: "https://www.yes24.com/product/goods/130093155",
    category: "Programming"
  },
  {
    rank: 243,
    title: "생성형 AI를 위한 프롬프트 엔지니어링",
    author: "제임스 피닉스, 마이크 테일러",
    publisher: "한빛미디어",
    pubDate: "2025년 06월",
    price: 34200,
    link: "https://www.yes24.com/product/goods/147735087",
    category: "AI"
  },
  {
    rank: 250,
    title: "테디노트의 LangGraph 에이전트 비법노트",
    author: "이경록, 김태한, 임한택",
    publisher: "리코멘드",
    pubDate: "2026년 07월",
    price: 30600,
    link: "https://www.yes24.com/product/goods/192564687",
    category: "AI"
  },
  {
    rank: 254,
    title: "혼자 해도 프로 선생님처럼 잘 만드는 학교 수업 자료 with 제미나이",
    author: "김태훈, 손민지, 김한나",
    publisher: "한빛미디어",
    pubDate: "2026년 06월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/191321747",
    category: "EdTech"
  },
  {
    rank: 266,
    title: "LangChain과 LangGraph로 만드는 LLM 애플리케이션",
    author: "벤 아우파스, 레오니드 쿨리긴",
    publisher: "에이콘출판사",
    pubDate: "2026년 04월",
    price: 36000,
    link: "https://www.yes24.com/product/goods/187572169",
    category: "AI"
  },
  {
    rank: 272,
    title: "AI 자율학습 제미나이로 일 잘하는 법",
    author: "성구(강성규)",
    publisher: "길벗",
    pubDate: "2026년 04월",
    price: 23400,
    link: "https://www.yes24.com/product/goods/182995232",
    category: "AI"
  },
  {
    rank: 273,
    title: "일머리를 설계하는 AI 워크플로 with n8n",
    author: "이왕석",
    publisher: "한빛미디어",
    pubDate: "2026년 03월",
    price: 25200,
    link: "https://www.yes24.com/product/goods/182629754",
    category: "Office"
  },
  {
    rank: 280,
    title: "AI 에이전트 마스터 클래스",
    author: "김구현",
    publisher: "한빛미디어",
    pubDate: "2026년 01월",
    price: 23400,
    link: "https://www.yes24.com/product/goods/175902524",
    category: "AI"
  },
  {
    rank: 286,
    title: "올라마와 오픈소스 LLM을 활용한 AI 에이전트 개발 입문",
    author: "서영배, 김병규, 임재봉",
    publisher: "위키북스",
    pubDate: "2026년 01월",
    price: 25200,
    link: "https://www.yes24.com/product/goods/168727208",
    category: "AI"
  },
  {
    rank: 298,
    title: "요즘 바이브 코딩 커서 AI 30가지 프로그램 만들기",
    author: "박현규",
    publisher: "골든래빗",
    pubDate: "2025년 09월",
    price: 21600,
    link: "https://www.yes24.com/product/goods/153029475",
    category: "Programming"
  },
  {
    rank: 316,
    title: "이게 되네? 업무 자동화 미친 활용 앱스 스크립트 with 챗GPT",
    author: "서휘승",
    publisher: "골든래빗",
    pubDate: "2024년 11월",
    price: 28800,
    link: "https://www.yes24.com/product/goods/135722461",
    category: "Office"
  },
  {
    rank: 317,
    title: "밑바닥부터 시작하는 딥러닝 5",
    author: "사이토 고키, 개앞맵시",
    publisher: "한빛미디어",
    pubDate: "2024년 10월",
    price: 29700,
    link: "https://www.yes24.com/product/goods/134648807",
    category: "Programming"
  },
  {
    rank: 320,
    title: "그림과 실습으로 배우는 깃 & 깃허브 입문",
    author: "한재원",
    publisher: "위키북스",
    pubDate: "2024년 09월",
    price: 24300,
    link: "https://www.yes24.com/product/goods/133290567",
    category: "Programming"
  },
  {
    rank: 324,
    title: "LLM을 활용한 실전 AI 애플리케이션 개발",
    author: "허정준, 정진호, 박재호",
    publisher: "책만",
    pubDate: "2024년 07월",
    price: 28800,
    link: "https://www.yes24.com/product/goods/129081594",
    category: "AI"
  },
  {
    rank: 328,
    title: "일잘러의 비밀, 구글 스프레드시트 제대로 파헤치기",
    author: "강남석",
    publisher: "한빛미디어",
    pubDate: "2024년 06월",
    price: 25200,
    link: "https://www.yes24.com/product/goods/126643792",
    category: "Office"
  },
  {
    rank: 332,
    title: "그림으로 이해하는 알고리즘",
    author: "이시다 모리테루, 미야자키 슈이치",
    publisher: "길벗",
    pubDate: "2024년 04월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/126181068",
    category: "Programming"
  },
  {
    rank: 345,
    title: "코딩 자율학습 HTML + CSS + 자바스크립트",
    author: "김기수",
    publisher: "길벗",
    pubDate: "2022년 04월",
    price: 24300,
    link: "https://www.yes24.com/product/goods/108748709",
    category: "Programming"
  },
  {
    rank: 356,
    title: "Clean Code 클린 코드",
    author: "로버트 C. 마틴",
    publisher: "인사이트(insight)",
    pubDate: "2013년 12월",
    price: 29700,
    link: "https://www.yes24.com/product/goods/11681152",
    category: "Programming"
  },
  {
    rank: 357,
    title: "좋아 보이는 것들의 비밀 Good Design 굿 디자인",
    author: "최경원",
    publisher: "길벗",
    pubDate: "2012년 03월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/6430831",
    category: "Design"
  },
  {
    rank: 367,
    title: "혼자 공부하는 자바스크립트",
    author: "윤인성",
    publisher: "한빛미디어",
    pubDate: "2021년 01월",
    price: 21600,
    link: "https://www.yes24.com/product/goods/96234546",
    category: "Programming"
  },
  {
    rank: 385,
    title: "이것이 멀티 에이전트다",
    author: "서지영",
    publisher: "한빛미디어",
    pubDate: "2026년 06월",
    price: 31500,
    link: "https://www.yes24.com/product/goods/190213684",
    category: "AI"
  },
  {
    rank: 396,
    title: "퇴근이 빨라지는 제미나이 & 노트북LM 업무 자동화 정석 엑셀 X AI",
    author: "권현욱",
    publisher: "디지털북스",
    pubDate: "2026년 04월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/187039263",
    category: "Office"
  },
  {
    rank: 417,
    title: "한 입 크기로 잘라 먹는 리액트",
    author: "이정환",
    publisher: "인사이트(insight)",
    pubDate: "2026년 02월",
    price: 29700,
    link: "https://www.yes24.com/product/goods/179604283",
    category: "Programming"
  },
  {
    rank: 435,
    title: "소프트웨어 아키텍처 The Basics",
    author: "마크 리처즈, 닐 포드",
    publisher: "한빛미디어",
    pubDate: "2025년 11월",
    price: 38700,
    link: "https://www.yes24.com/product/goods/167431026",
    category: "Programming"
  },
  {
    rank: 450,
    title: "Do it! 커서로 시작하는 AI 코딩 입문",
    author: "고경희",
    publisher: "이지스퍼블리싱",
    pubDate: "2025년 09월",
    price: 20700,
    link: "https://www.yes24.com/product/goods/154286556",
    category: "Programming"
  },
  {
    rank: 454,
    title: "데이터 시각화와 탐색 with POWER BI 3rd",
    author: "마경근, 서주란",
    publisher: "영진닷컴",
    pubDate: "2025년 09월",
    price: 27000,
    link: "https://www.yes24.com/product/goods/152443479",
    category: "Office"
  },
  {
    rank: 471,
    title: "테디노트의 랭체인을 활용한 RAG 비법노트 : 기본편",
    author: "이경록",
    publisher: "리코멘드",
    pubDate: "2025년 05월",
    price: 30600,
    link: "https://www.yes24.com/product/goods/146874665",
    category: "AI"
  },
  {
    rank: 474,
    title: "러닝 랭체인",
    author: "메이오 오신, 누노 캄포스, 강민혁",
    publisher: "한빛미디어",
    pubDate: "2025년 05월",
    price: 25200,
    link: "https://www.yes24.com/product/goods/146327472",
    category: "AI"
  },
  {
    rank: 482,
    title: "쉽고 빠르게 익히는 실전 LLM",
    author: "시난 오즈데미르, 신병훈",
    publisher: "한빛미디어",
    pubDate: "2025년 03월",
    price: 27000,
    link: "https://www.yes24.com/product/goods/144087363",
    category: "AI"
  },
  {
    rank: 485,
    title: "UX/UI 디자인 완벽 가이드: UI, 인터랙션, 프로토타이핑 편",
    author: "조성봉, 이정은",
    publisher: "위키북스",
    pubDate: "2025년 03월",
    price: 25200,
    link: "https://www.yes24.com/product/goods/143343835",
    category: "Design"
  },
  {
    rank: 511,
    title: "Do it! 조코딩의 첫 웹 개발",
    author: "조동근, 조경민",
    publisher: "이지스퍼블리싱",
    pubDate: "2024년 05월",
    price: 15300,
    link: "https://www.yes24.com/product/goods/126594782",
    category: "Programming"
  },
  {
    rank: 513,
    title: "코딩 테스트 합격자 되기 - C++ 편",
    author: "박경록",
    publisher: "골든래빗",
    pubDate: "2024년 05월",
    price: 40500,
    link: "https://www.yes24.com/product/goods/126161512",
    category: "Programming"
  },
  {
    rank: 517,
    title: "가상 면접 사례로 배우는 머신러닝 시스템 설계 기초",
    author: "알리 아미니안, 알렉스 쉬",
    publisher: "인사이트(insight)",
    pubDate: "2024년 02월",
    price: 24300,
    link: "https://www.yes24.com/product/goods/124939147",
    category: "Programming"
  },
  {
    rank: 535,
    title: "견고한 데이터 엔지니어링",
    author: "조 라이스, 맷 하우슬리",
    publisher: "한빛미디어",
    pubDate: "2023년 06월",
    price: 34200,
    link: "https://www.yes24.com/product/goods/119712582",
    category: "Programming"
  },
  {
    rank: 537,
    title: "이것이 C#이다",
    author: "박상현",
    publisher: "한빛미디어",
    pubDate: "2023년 05월",
    price: 32400,
    link: "https://www.yes24.com/product/goods/118685906",
    category: "Programming"
  },
  {
    rank: 538,
    title: "파이썬 라이브러리를 활용한 데이터 분석",
    author: "웨스 맥키니",
    publisher: "한빛미디어",
    pubDate: "2023년 05월",
    price: 35100,
    link: "https://www.yes24.com/product/goods/118523424",
    category: "Programming"
  },
  {
    rank: 561,
    title: "면접을 위한 CS 전공지식 노트",
    author: "주홍철",
    publisher: "길벗",
    pubDate: "2022년 04월",
    price: 21600,
    link: "https://www.yes24.com/product/goods/108887922",
    category: "Programming"
  },
  {
    rank: 563,
    title: "헤드 퍼스트 디자인 패턴",
    author: "에릭 프리먼, 엘리자베스 롭슨",
    publisher: "한빛미디어",
    pubDate: "2022년 03월",
    price: 32400,
    link: "https://www.yes24.com/product/goods/108192370",
    category: "Programming"
  },
  {
    rank: 566,
    title: "실용주의 프로그래머",
    author: "데이비드 토머스, 앤드류 헌트",
    publisher: "인사이트(insight)",
    pubDate: "2022년 02월",
    price: 29700,
    link: "https://www.yes24.com/product/goods/107077663",
    category: "Programming"
  },
  {
    rank: 584,
    title: "Do it! 자료구조와 함께 배우는 알고리즘 입문 : 파이썬 편",
    author: "시바타 보요",
    publisher: "이지스퍼블리싱",
    pubDate: "2020년 07월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/91219874",
    category: "Programming"
  },
  {
    rank: 619,
    title: "구독형 AI의 한계를 넘어선 로컬 LLM 구축 바이블",
    author: "김정수",
    publisher: "은빛나무",
    pubDate: "2026년 01월",
    price: 32400,
    link: "https://www.yes24.com/product/goods/174201367",
    category: "AI"
  },
  {
    rank: 621,
    title: "AI 에이전트와 애플리케이션",
    author: "로베르토 인판테, 이병욱",
    publisher: "에이콘출판사",
    pubDate: "2026년 06월",
    price: 36000,
    link: "https://www.yes24.com/product/goods/192038123",
    category: "AI"
  },
  {
    rank: 624,
    title: "Do it! 스프링 AI를 활용한 AI 에이전트 개발 입문",
    author: "박매일",
    publisher: "이지스퍼블리싱",
    pubDate: "2026년 06월",
    price: 30600,
    link: "https://www.yes24.com/product/goods/191580688",
    category: "AI"
  },
  {
    rank: 669,
    title: "처음이지만 프로처럼 쓰는 n8n",
    author: "곽지호(단테)",
    publisher: "디지털북스",
    pubDate: "2026년 06월",
    price: 29700,
    link: "https://www.yes24.com/product/goods/191534262",
    category: "Office"
  },
  {
    rank: 683,
    title: "비개발자도 클로드 코드로 쉽게 만드는 AI 웹 서비스",
    author: "최원재",
    publisher: "위즈앤북",
    pubDate: "2026년 05월",
    price: 22500,
    link: "https://www.yes24.com/product/goods/189627877",
    category: "Programming"
  },
  {
    rank: 711,
    title: "프롬프트 지옥에서 탈출하는 Claude Code 개발 자동화 시스템",
    author: "박현일, 조용현",
    publisher: "BOOKK(부크크)",
    pubDate: "2026년 03월",
    price: 37000,
    link: "https://www.yes24.com/product/goods/185523191",
    category: "AI"
  },
  {
    rank: 718,
    title: "LUVIT♥ 클로드와 함께하는 LLM 프로젝트",
    author: "이승우",
    publisher: "제이펍",
    pubDate: "2026년 04월",
    price: 34200,
    link: "https://www.yes24.com/product/goods/184312468",
    category: "AI"
  },
  {
    rank: 721,
    title: "Vertex AI와 Gemini로 시작하는 생성형 AI 실전 개발",
    author: "김민형",
    publisher: "디지털북스",
    pubDate: "2026년 04월",
    price: 28800,
    link: "https://www.yes24.com/product/goods/183714326",
    category: "AI"
  },
  {
    rank: 729,
    title: "A2A × MCP 멀티에이전트 오케스트레이션 실전",
    author: "서지영",
    publisher: "길벗",
    pubDate: "2026년 03월",
    price: 29700,
    link: "https://www.yes24.com/product/goods/182413407",
    category: "AI"
  },
  {
    rank: 782,
    title: "이펙티브 타입스크립트 2판",
    author: "댄 밴더캄, 장원호",
    publisher: "인사이트(insight)",
    pubDate: "2025년 12월",
    price: 31500,
    link: "https://www.yes24.com/product/goods/168759478",
    category: "Programming"
  },
  {
    rank: 786,
    title: "Dify, 코딩 없이 AI 앱 개발의 시작",
    author: "멀티코어, 조준희, 강장묵",
    publisher: "프리렉",
    pubDate: "2025년 12월",
    price: 22500,
    link: "https://www.yes24.com/product/goods/168226328",
    category: "AI"
  },
  {
    rank: 798,
    title: "한 권으로 끝내는 올인원 피그마",
    author: "오시내",
    publisher: "제이펍",
    pubDate: "2025년 12월",
    price: 31500,
    link: "https://www.yes24.com/product/goods/165483454",
    category: "Design"
  },
  {
    rank: 813,
    title: "코딩 1도 몰라도 커서 AI와 대화하며 7가지 프로그램 만들기",
    author: "이상용, 정동진",
    publisher: "앤써북",
    pubDate: "2025년 10월",
    price: 16200,
    link: "https://www.yes24.com/product/goods/160409598",
    category: "Programming"
  },
  {
    rank: 835,
    title: "밑바닥부터 시작하는 웹 브라우저",
    author: "파벨 판체카, 크리스 해럴슨",
    publisher: "한빛미디어",
    pubDate: "2025년 09월",
    price: 40500,
    link: "https://www.yes24.com/product/goods/153499985",
    category: "Programming"
  },
  {
    rank: 842,
    title: "한 걸음 앞선 개발자가 지금 꼭 알아야 할 클로드 코드",
    author: "조훈, 정찬훈",
    publisher: "길벗",
    pubDate: "2025년 09월",
    price: 23400,
    link: "https://www.yes24.com/product/goods/152379887",
    category: "AI"
  },
  {
    rank: 876,
    title: "AI 에디터 커서 Cursor 완벽 가이드",
    author: "키노시타 유이치로, 김모세",
    publisher: "영진닷컴",
    pubDate: "2025년 07월",
    price: 19800,
    link: "https://www.yes24.com/product/goods/148350160",
    category: "Programming"
  },
  {
    rank: 891,
    title: "테디노트의 랭체인을 활용한 RAG 비법노트 [심화편]",
    author: "이경록",
    publisher: "리코멘드",
    pubDate: "2025년 06월",
    price: 25200,
    link: "https://www.yes24.com/product/goods/147569409",
    category: "AI"
  },
  {
    rank: 911,
    title: "LLM 엔지니어링",
    author: "폴 이우수틴, 막심 라본, 조우철",
    publisher: "한빛미디어",
    pubDate: "2025년 05월",
    price: 34200,
    link: "https://www.yes24.com/product/goods/145962625",
    category: "AI"
  },
  {
    rank: 918,
    title: "처음부터 시작하는 Next.js / React 개발 입문",
    author: "미요시 아키, 김모세",
    publisher: "AK(에이케이 커뮤니케이션즈)",
    pubDate: "2025년 04월",
    price: 33440,
    link: "https://www.yes24.com/product/goods/145013501",
    category: "Programming"
  },
  {
    rank: 934,
    title: "랭체인 & 랭그래프로 AI 에이전트 개발하기",
    author: "서지영",
    publisher: "길벗",
    pubDate: "2025년 03월",
    price: 26100,
    link: "https://www.yes24.com/product/goods/143646468",
    category: "AI"
  }
];

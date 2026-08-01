export const siteContent = {
  site: {
    name: "망원경으로 보이는 세상",
    subtitle: "천문알리기 프로젝트",
    heroTitle: "망원경으로 보이는 세상",
    heroTagline: "관측을 통해 배우고, 기록으로 이어갑니다.",
    description:
      "관측 활동과 교육 자료를 연결해, 처음 참여하는 사람도 천문 관측의 과정을 이해할 수 있도록 돕습니다.",
    contentNotice:
      "관측 일정은 기상과 현장 여건에 따라 조정될 수 있으며, 변경 사항은 공지사항에서 안내합니다.",
    image: {
      src: "/images/observatory-star-trail.jpg",
      alt: "원형으로 이어지는 별궤적 아래 천문대 건물이 보이는 장노출 사진",
    },
  },
navigation: [
  {
    label: "HOME",
    href: "/",
  },
  {
    label: "PROJECT",
    href: "/project",
    children: [
      {
        label: "천문알리기 프로젝트",
        href: "/project",
      },
      {
        label: "프로젝트 소개",
        href: "/project",
      },
      {
        label: "우리의 목표",
        href: "/project",
      },
    ],
  },
  {
    label: "ACTIVITY",
    href: "/activity",
    children: [
      {
        label: "공개 관측",
        href: "/activity",
      },
      {
        label: "천문 교육",
        href: "/activity",
      },
      {
        label: "체험 프로그램",
        href: "/activity",
      },
      {
        label: "연구 및 콘텐츠 제작",
        href: "/activity",
      },
    ],
  },
  {
    label: "OBSERVATION",
    href: "/observation",
    children: [
      {
        label: "관측 일정",
        href: "/observation",
      },
      {
        label: "관측 기록",
        href: "/observation",
      },
      {
        label: "추천 관측 대상",
        href: "/observation",
      },
    ],
  },
  {
    label: "LEARN",
    href: "/learn",
    children: [
      {
        label: "천문학 배우기",
        href: "/learn",
      },
      {
        label: "오늘의 천체",
        href: "/learn",
      },
      {
        label: "천문 용어 사전",
        href: "/learn",
      },
    ],
  },
  {
    label: "GALLERY",
    href: "/gallery",
    children: [
      {
        label: "관측 사진",
        href: "/gallery",
      },
      {
        label: "활동 사진",
        href: "/gallery",
      },
      {
        label: "참가자 기록",
        href: "/gallery",
      },
    ],
  },
  {
    label: "PEOPLE",
    href: "/people",
    children: [
      {
        label: "팀 소개",
        href: "/people",
      },
      {
        label: "운영진",
        href: "/people",
      },
      {
        label: "협력 기관",
        href: "/people",
      },
    ],
  },
  {
    label: "JOIN",
    href: "/join",
    children: [
      {
        label: "참여하기",
        href: "/join",
      },
      {
        label: "봉사/스태프 지원",
        href: "/join",
      },
      {
        label: "프로젝트 모집",
        href: "/join",
      },
    ],
  },
  {
    label: "CONTACT",
    href: "/contact",
  },
],
  heroActions: [
    {
      label: "관측 일정 보기",
      href: "/observation",
      variant: "primary",
    },
    {
      label: "프로젝트 소개",
      href: "/project",
      variant: "secondary",
    },
  ],
  about: {
    eyebrow: "ABOUT THE PROJECT",
    title: "밤하늘을 더 가까이 만나는 방법",
    description:
      "망원경 관측과 천문학 학습 경험을 함께 나누며, 처음 밤하늘을 바라보는 사람도 편안하게 참여할 수 있는 자리를 준비합니다.",
    points: ["함께 관측하기", "쉽게 배우기", "경험을 기록하고 나누기"],
    notice: "구체적인 운영 방식과 프로그램은 추후 공개됩니다.",
  },
  highlights: [
    {
      title: "프로젝트 소개",
      description: "프로젝트가 지향하는 관측과 배움의 방식을 소개합니다.",
      href: "#about",
    },
    {
      title: "활동",
      description: "공개 관측과 천문 교육 활동의 예시 구성을 살펴봅니다.",
      href: "#activities",
    },
    {
      title: "관측 일정",
      description: "확정되는 관측 일정과 참여 안내를 확인합니다.",
      href: "#schedule",
    },
    {
      title: "천문학 배우기",
      description: "밤하늘을 이해하는 데 도움이 될 기초 자료를 만납니다.",
      href: "#learn",
    },
    {
      title: "갤러리",
      description: "천체사진과 관측 기록을 이미지로 살펴봅니다.",
      href: "#gallery",
    },
    {
      title: "팀 소개",
      description: "프로젝트를 함께 준비하는 역할을 소개합니다.",
      href: "#team",
    },
    {
      title: "참여하기",
      description: "함께할 수 있는 방법과 향후 안내를 확인합니다.",
      href: "#join",
    },
    {
      title: "문의",
      description: "공식 문의 채널의 공개 상태를 확인합니다.",
      href: "#contact",
    },
  ],
  activities: [
    {
      id: "activity-observation",
      category: "활동 기록 예시",
      title: "함께 살펴보는 밤하늘",
      summary:
        "망원경 관측의 기본 방법과 밤하늘을 바라보는 즐거움을 나누는 활동 예시입니다.",
      meta: "세부 기록 추후 공개",
      status: "예시 콘텐츠",
    },
    {
      id: "activity-learning",
      category: "활동 기록 예시",
      title: "질문으로 시작하는 천문학",
      summary:
        "익숙한 천문 현상을 쉬운 질문과 설명으로 알아보는 교육 활동 예시입니다.",
      meta: "세부 기록 추후 공개",
      status: "예시 콘텐츠",
    },
    {
      id: "activity-archive",
      category: "활동 기록 예시",
      title: "관측 순간을 기록하다",
      summary:
        "관측 과정과 천체사진을 정리해 다시 살펴볼 수 있도록 남기는 기록 활동 예시입니다.",
      meta: "세부 기록 추후 공개",
      status: "예시 콘텐츠",
    },
  ],
  schedule: {
    eyebrow: "UPCOMING OBSERVATION",
    title: "다음 공개 관측회",
    description:
      "관측 대상과 참여 방법을 포함한 자세한 안내는 일정이 확정된 뒤 공개합니다.",
    fields: [
      { label: "일정", value: "추후 공개" },
      { label: "관측 장소", value: "추후 공개" },
      { label: "참여 규모", value: "추후 공개" },
      { label: "신청 방법", value: "추후 공개" },
    ],
    status: "일정 준비 중",
    actionLabel: "일정 알림 확인하기",
  },
  learning: [
    {
      id: "learn-telescope",
      type: "학습 자료 예시",
      title: "망원경은 어떻게 빛을 모을까요?",
      summary: "망원경의 기본 원리와 관측 전에 알아둘 내용을 소개합니다.",
      status: "자료 준비 중",
    },
    {
      id: "learn-night-sky",
      type: "학습 자료 예시",
      title: "밤하늘을 읽는 첫걸음",
      summary: "별자리와 천체의 위치를 찾아가는 기초 방법을 알아봅니다.",
      status: "자료 준비 중",
    },
    {
      id: "learn-observation",
      type: "학습 자료 예시",
      title: "편안하고 안전한 관측을 위해",
      summary: "야간 관측 전에 확인할 기본 예절과 준비 사항을 정리합니다.",
      status: "자료 준비 중",
    },
  ],
  gallery: [
    {
      id: "gallery-star-trail",
      title: "별궤적과 천문대",
      caption: "메인 천문 사진",
      image: "/images/observatory-star-trail.jpg",
      alt: "밤하늘의 원형 별궤적과 화면 아래쪽 천문대 건물",
      status: "대표 이미지",
    },
    {
      id: "gallery-night-example",
      title: "밤하늘 기록",
      caption: "갤러리 구성 예시",
      image: "/images/observatory-star-trail.jpg",
      alt: "밝은 별궤적이 원을 그리는 밤하늘 사진",
      status: "예시 콘텐츠",
    },
    {
      id: "gallery-observatory-example",
      title: "관측 공간",
      caption: "갤러리 구성 예시",
      image: "/images/observatory-star-trail.jpg",
      alt: "별궤적 아래 돔 형태의 천문대 건물이 보이는 사진",
      status: "예시 콘텐츠",
    },
  ],
  team: {
    eyebrow: "OUR TEAM",
    title: "함께 밤하늘을 전하는 사람들",
    description:
      "프로젝트의 기획, 관측 운영, 교육 자료 제작과 기록을 함께합니다.",
    detail: "팀 구성원과 역할에 관한 정보는 추후 공개됩니다.",
    roles: ["기획·운영", "관측 안내", "교육 자료", "기록·아카이브"],
    status: "소개 준비 중",
  },
  participation: {
    eyebrow: "JOIN THE PROJECT",
    title: "별을 보는 경험을 함께 나눠요",
    description:
      "관측 참여, 활동 지원, 콘텐츠 제작 등 다양한 참여 방법을 준비하고 있습니다.",
    options: [
      {
        title: "관측회 참여",
        description: "공개 관측 일정과 신청 방법은 추후 공개됩니다.",
      },
      {
        title: "활동 함께하기",
        description: "참여 가능한 역할과 절차는 추후 공개됩니다.",
      },
      {
        title: "소식 받아보기",
        description: "소식 안내 채널은 추후 공개됩니다.",
      },
    ],
    actionLabel: "참여 안내 보기",
    status: "참여 안내 준비 중",
  },
  contact: {
    eyebrow: "CONTACT",
    title: "프로젝트에 궁금한 점이 있나요?",
    description:
      "공식 문의 채널과 답변 가능 시간은 운영 준비가 완료된 뒤 안내합니다.",
    contactValue: "문의 채널 추후 공개",
    status: "안내 준비 중",
  },
  statusLabels: {
    sample: "예시 콘텐츠",
    comingSoon: "추후 공개",
    preparing: "준비 중",
    archiving: "기록 정리 중",
    representative: "대표 이미지",
  },
};

export const designOptions = [
  {
    id: "A",
    href: "/design-a",
    name: "몰입형 다크 히어로",
    description:
      "별궤적 사진과 큰 제목에 집중해 밤하늘을 마주하는 순간을 강조한 시안입니다.",
    palette: ["#05070B", "#F5F7FA", "#B8C7D9"],
  },
  {
    id: "B",
    href: "/design-b",
    name: "과학관·교육기관",
    description:
      "밝은 정보 구조와 명확한 메뉴로 프로젝트 내용을 차분하게 안내하는 시안입니다.",
    palette: ["#FFFFFF", "#123A70", "#EAF2FB"],
  },
  {
    id: "C",
    href: "/design-c",
    name: "천문학 매거진",
    description:
      "활동과 학습 자료를 기사처럼 탐색할 수 있도록 카드와 편집형 조판을 활용한 시안입니다.",
    palette: ["#F4F0E7", "#171714", "#B64A35"],
  },
  {
    id: "D",
    href: "/design-d",
    name: "밤하늘 아카이브",
    description:
      "천체사진과 관측 기록을 중심으로 정돈된 전문성을 담은 남색 기반 시안입니다.",
    palette: ["#07101D", "#D9E7F5", "#3E78A8"],
  },
] as const;

export type DesignOption = (typeof designOptions)[number];

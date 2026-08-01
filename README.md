# 망원경으로 보이는 세상

공개 관측과 천문 교육으로 누구나 밤하늘을 보고, 배우고, 기록하도록 돕는 천문알리기 프로젝트 웹사이트입니다.

## 시작하기

```bash
npm install
npm run dev
npm run build
```

## 주요 경로

- `/project`: 프로젝트 소개, 목표, 연혁
- `/activity`, `/activity/[id]`: 활동 목록과 상세
- `/observation`, `/observation/[id]`: 관측 일정과 상세 안내
- `/learn`: 천문 교육 자료
- `/gallery`, `/gallery/[id]`: 사진과 촬영 정보
- `/people`, `/join`, `/contact`: 팀, 참여, 문의

## 구조

- `app/components`: 레이아웃, UI, 도메인 컴포넌트
- `app/data`: 사이트·내비게이션·활동·관측·학습·갤러리·팀 데이터
- `app/types`: 명시적인 콘텐츠 및 내비게이션 타입
- `public/images`: 영문 소문자 파일명의 서비스 이미지 자산
- `docs`: 콘텐츠, 배포, 구조, 업데이트 가이드

콘텐츠는 페이지에 직접 작성하지 않고 `app/data`에서 관리합니다. 날짜는 `YYYY-MM-DD` 형식으로 저장해 화면에서 일관되게 표현합니다.

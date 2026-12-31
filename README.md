# 분양 현장 방문예약 랜딩페이지

여러 부동산 분양 현장을 **설정 파일 하나씩**으로 관리하고, 방문예약을 메일로 받는 랜딩페이지입니다.
메타 광고로 들어온 방문자가 현장 정보를 보고 바로 전화, 카카오톡, 방문예약으로 이어지도록 만들었습니다.

**Live** : https://gj-modelhouse.kro.kr/

<img width="356" height="804" alt="image" src="https://github.com/user-attachments/assets/ba2265a0-041a-4325-9a20-2c1d295e5976" />
<img width="361" height="805" alt="image" src="https://github.com/user-attachments/assets/416d8b06-75a2-49c0-b6d7-f6c2205ac221" />
<img width="359" height="805" alt="image" src="https://github.com/user-attachments/assets/56d1e7ff-9cc2-4a53-93dc-a40d4e861b1e" />

## 주요 기능

- **현장별 페이지** : `/<현장 id>/` 주소마다 별도 페이지, 종료된 현장은 종료 안내로 전환
- **방문예약 API** : 서버리스 함수에서 입력값을 검사하고 담당자에게 메일 발송
- **전환 유도** : 하단 고정 버튼, 이벤트 팝업("오늘 하루 보지 않기")
- **광고 측정** : Meta Pixel의 PageView, 예약 성공 시에만 Lead 전송
- **방문 통계** : Vercel Web Analytics, 개인정보처리방침 페이지 제공

## 구조

```mermaid
flowchart LR
    S[현장 설정 파일] --> V[빌드 시 검사]
    V --> P[현장별 HTML 생성]
    P --> D[Vercel 배포]
    D --> U[방문자]
    U --> A[예약 API]
    A --> M[담당자 메일]
```

```text
api/reservation.js          방문예약 API (Resend)
build/projectPages.js       현장별 페이지를 만드는 Vite 플러그인
build/validateProjects.js   현장 자료 검사
src/projects/sites/         현장별 설정 (_template.js 참고)
src/components/             화면 구성 요소
```

## 만들면서 신경 쓴 것

**현장이 늘 때마다 화면 코드를 고치는 문제**
현장 내용과 섹션 순서를 설정 파일로 분리했습니다. 새 현장은 양식을 복사해 채우고 목록에 등록합니다.

**잘못된 자료가 배포되는 문제**
빌드할 때 필수 항목, 현장 id 중복, 사진·영상 파일 존재 여부를 검사하고 문제가 있으면 빌드를 멈춥니다.
Windows에서는 통과하지만 배포 서버에서 깨지는 파일 이름 대소문자 차이도 확인합니다.

**광고 링크와 공유 미리보기**
현장마다 제목, 설명, 대표 이미지(Open Graph)를 가진 HTML을 따로 만듭니다.

**개인정보**
개인정보처리방침에 빈 값이 있으면 Vercel 배포가 멈춥니다. 예약 메일에 넣는 입력값은 HTML 이스케이프합니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 현장 자료 검사 후 빌드
npm run lint
```

예약 메일을 보내려면 배포 환경 변수 `RESEND_API_KEY`, `ADMIN_EMAIL`이 필요합니다.
예약 API는 Vercel 서버리스 함수라서 `npm run dev`만으로는 동작하지 않습니다.

## 기술

React 19 · Vite 7 · CSS · Vercel (Serverless Functions, Web Analytics) · Resend · Meta Pixel

## 앞으로 할 일

- 예약 API에 요청 횟수 제한과 스팸 방지
- 현장 자료 검사와 예약 API의 자동 테스트, CI 추가

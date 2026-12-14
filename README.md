# reviewzoom-archive

네이버 블로그 **리뷰줌의 육아·맛집 일상** (`https://m.blog.naver.com/reviewzoom`)에 올린 글 전체 목록을 모은 정적 페이지입니다.

- 라이브: https://today-deuktem.github.io/reviewzoom-archive/
- 구글 서치 콘솔: URL 접두어 속성 등록·소유권 확인 완료(HTML 파일 방식, `google6185c709947bfc08.html`)
- 목적: 구글 검색에 아직 발견되지 않은 블로그 글(`m.blog.naver.com/reviewzoom/{logNo}`)로 크롤러가 따라올 수 있는 **발견 경로(링크 허브)** 를 만드는 것
- 데스크톱 주소 `blog.naver.com/reviewzoom/{logNo}`는 `noindex`라서, 목록의 모든 링크는 **모바일 주소 `https://m.blog.naver.com/reviewzoom/{logNo}`** 를 사용합니다.

## 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 글 89편 중 최신 30편 (1/3쪽) |
| `page-2.html` | 다음 30편 (2/3쪽) |
| `page-3.html` | 마지막 29편 (3/3쪽, 2026.11.12~11.27) |
| `style.css` | 디자인 (모바일 우선, 760px 컬럼) |
| `app.js` | 카테고리 필터. JS 없이도 전체 목록은 그대로 보입니다 |
| `sitemap.xml` | 목록 3쪽 |
| `robots.txt` | 전체 허용 + 사이트맵 위치 |
| `google6185c709947bfc08.html` | 서치 콘솔 소유권 확인 파일 |

생성기는 워크스페이스 `work/reviewzoom-seo/build_site.py`. 네이버 `PostTitleListAsync`(3페이지, 89편)와 블로그 RSS(최신 50건, 정확한 발행일)를 합쳐 만듭니다.

## 갱신 방법

1. `work/reviewzoom-seo/`에서 `posts_api.json`·`rss.xml`을 새로 받는다.
2. `python3 build_site.py` → `site/` 아래 파일 재생성 (30편/쪽, 90편 넘으면 page-4가 자동 생성됨)
3. `site/` 안의 파일을 이 저장소에 커밋한다. (페이지가 4개 이상이 되면 서치 콘솔에서 sitemap.xml을 다시 제출)

## 참고

- 이 저장소의 HTML은 웹 UI 업로드 경로 제약으로 `<!DOCTYPE html>` 선언 없이 커밋되어 있습니다. 브라우저가 quirks 모드로 파싱하지만 레이아웃·색인에는 영향이 없습니다. git으로 push할 수 있는 환경에서는 `build_site.py`가 만든 `site/` 파일을 그대로 올리면 doctype 포함 버전으로 정리됩니다.
- 프로젝트 페이지라 호스트 루트(`today-deuktem.github.io/robots.txt`)의 robots.txt는 이 저장소 소유가 아닙니다. 저장소 안 `robots.txt`는 참고용입니다.
- 상단의 "육아·살림템 모음" 링크는 네이버 크리에이터샵 제휴 링크로 `rel="nofollow sponsored"` 처리했습니다.

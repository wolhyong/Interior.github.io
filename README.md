# 공간노트 (interior-note)

인테리어·주거 정보 블로그 **공간노트**의 소스입니다.
`wolhyong/Interior.github.io` 저장소를 **Cloudflare Pages** 와 연결해 `https://interior-note.pages.dev/` 로 서빙합니다.
(GitHub Pages 는 사용하지 않습니다.)

## 구성

```
_config.yml            Jekyll 4.3 설정 (url, GA4, Search Console, AdSense 슬롯)
Gemfile                Cloudflare Pages 빌드용 젬 목록
_data/categories.yml   4개 카테고리 정의 (비용·견적 / 자재·시공 / 전세·셀프 / 수납·가전배치)
_includes/             head, header, footer, 카드, 목차, 광고, FAQ, 구조화 데이터
_layouts/              default / page / post / category
_posts/                글 (markdown)
category/<slug>/       카테고리 목록 페이지
about.md privacy.md disclaimer.md   필수 안내 3종 (문의 페이지·문의 버튼 없음)
assets/                css · js · 이미지(og, favicon, 앱 아이콘)
robots.txt             sitemap.xml 은 jekyll-sitemap 이 생성
```

## 로컬 미리보기

Ruby 3.x 가 필요합니다.

```bash
bundle install
bundle exec jekyll serve
```

## 빌드 (Cloudflare Pages)

| 항목 | 값 |
|---|---|
| Framework preset | Jekyll |
| Build command | `bundle exec jekyll build` |
| Build output directory | `_site` |
| 환경 변수 | `RUBY_VERSION` = `3.2` (필요할 때만) |

## 운영 메모

- 글의 카테고리는 `categories: ["자재·시공"]` 처럼 **한글 표시명**을 쓰고, `_data/categories.yml` 의 `name` 과 일치해야 합니다.
- 글 상단에 `key_points`(핵심 3줄), `faqs`(질문·답변)를 넣으면 본문과 JSON-LD 로 함께 렌더링됩니다.
- `adsense_client` 와 `adsense_slots` 가 비어 있으면 광고 영역은 마크업 없이 사라집니다.
- `google_site_verification` 은 `jekyll-seo-tag` 가 직접 출력합니다. head 에서 따로 출력하지 마세요(중복 방지).
- GA4 는 `ga_measurement_id` 값이 있을 때만 로드됩니다.

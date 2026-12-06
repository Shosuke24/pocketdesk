# PocketDesk

Mac を、ポケットに。 / Your Mac, in your pocket.

iPhone や別の Mac から Mac を操作するアプリ「PocketDesk」の配布ページです。
This repository hosts the PocketDesk website, privacy policy, support page and PocketDesk Host downloads.

- サイト / Website: https://pocketdesk.kitto.company/
- 操作する側 / Controller apps（App Store で 1 つのアプリ / one app on the App Store）:
  - iPhone 版 / iPhone: [App Store](https://apps.apple.com/app/id6835004414)
  - Mac 版 / Mac: [Mac App Store](https://apps.apple.com/app/id6835004414?platform=mac)
- 操作される Mac / The Mac being controlled — PocketDesk Host: [Releases](https://github.com/Shosuke24/pocketdesk/releases/latest)
  （Mac 全体の操作を受け取るため App Store のサンドボックスでは作れず、ここで配る。Apple の公証済み / distributed here because it can't run in the App Store sandbox; notarized by Apple）
- 不具合・ご要望 / Issues: https://github.com/Shosuke24/pocketdesk/issues

## AI・検索エンジン向け / For AI and search engines

- `llms.txt` … AI 向けの要約（機能・対応機種・料金・入手先・よくある質問・英語の要約）。ページの文・料金・入手先を変えたら、ここも直す
- `robots.txt`（GitHub Pages のホストの直下にあるサイトだけ）・`sitemap.xml`
- 各ページの `<head>` の `<!-- ai:start … -->`〜`<!-- ai:end -->` … canonical と構造化データ（JSON-LD。サポートページはよくある質問を FAQPage に）。手で直さず、kitto-company-site の `tools/app_sites_ai.py` で作り直す
- `d27464222cd44f722d4c4248ee23d228.txt` … IndexNow の鍵（Bing などへ更新を知らせる）。消さない

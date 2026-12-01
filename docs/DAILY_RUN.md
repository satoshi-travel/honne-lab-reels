# 毎日の自動実行手順(予約実行から呼ばれる)  2026-12-01 改訂
目的: 彼の本音ラボ(honne_lab_love)のリールを毎日1本作り、**作った日の2日後の18:00(日本時間)**に投稿予約する。
前提: 作業は必ずこのリポジトリ(satoshi-travel/honne-lab-reels)をクローンして行う。docs/RULES.md と docs/NETA.md に従う。
日付の考え方: 動画番号(YYYYMMDD_NNN)は「投稿日」の日付。投稿日 = 実行日(日本時間)+2日。例: 12/2に作った動画 → 20261204_001、12/4の18:00に投稿。

## 手順
1. リポジトリを浅くクローン。docs/RULES.md、docs/NETA.md、media/ と posts/ の最新ファイル名、Metricoolの予約一覧(brandId 8438476、投稿日以降)を見て、投稿日と次のテーマを決める。
   - 投稿日にすでに予約があれば、何もせず報告して終わる(二重予約しない)。
   - テーマはNETA.mdの順を基本とするが、リサーチやSNSの反応(再生・コメント・保存)を見て、順番・型・構成を変えてよい(社員の判断)。変えた理由は posts/ のメモか docs/ANALYSIS.md に1行残す。NETAが尽きたら、リサーチで新しいテーマと根拠を探してNETA.mdに追記する。
   - 出典が△のテーマは、台本の前にウェブで論文の要旨(一次情報)を確認する。確認できない主張は台本に入れない。
2. 台本 beats/<slug>.json を書く(beats/first_confession.json を型にする。RULES.mdの「台本の方針」に従う)。
   - 論文を前面に出さず、日常・恋愛のワンシーン(1つの夜・1日の流れ)の中で原理を1〜2文で紹介する。専門用語・研究者名は画面と音声に出さない。
   - 18〜25場面、1場面2〜3秒。cafe.place は毎回、新しい場所を最低1つ入れる(src/Places.tsx に追加し、script.ts の型にも足す)。
3. 場面確認: npx remotion still --gl=swangle で代表フレーム数枚を作り、人形・文字・吹き出しが切れていないか見る。
4. bash scripts/make_episode.sh beats/<slug>.json <投稿日YYYYMMDD_NNN> <slug> (約25〜50分。必ずバックグラウンドで実行し、完了通知を待つ)。
   - 書き出しは並列数1のプロセスを2つ走らせる方式で、分割(縦に繰り返される)検査 tools/check_tiling.py が自動で走る。不合格なら止まる。**不合格の動画は絶対に予約しない。**
   - 完成後、1枚の一覧画像(数秒おきのフレーム)を作って目視でも確認する。
5. posts/<投稿日>_<slug>.md に投稿文(キャプション・出典・クレジット)を書く。制作側の提案は「制作側の提案」と明記する。
6. media/ と posts/ と beats/、追加したコードを main に commit して push。
7. 予約: Metricool(blogId 8438476)に createScheduledPost で予約する(承認待ちにせず、自動で予約)。日時は投稿日の18:00 Asia/Tokyo。media は
   https://raw.githubusercontent.com/satoshi-travel/honne-lab-reels/main/media/<ファイル名>.mp4
   プロバイダは instagram(REEL)・tiktok・youtube(short)。AI生成ラベル(instagramData.isAiGenerated / tiktokData.isAigc / youtubeData.isAiGeneratedContent)は true。YouTubeのタイトルは末尾に #shorts。
   - 2日先に予約するので、ユーザーは投稿前に Metricool で確認・修正・取り消しできる。
8. 報告: SendUserFile で動画、SendUserMessage で「テーマ・投稿日時・予約状態・plannerUrl・確認してほしい点(音声は聴けない)」を送る。失敗・不合格のときは PushNotification で知らせる。

## 注意
- 動画・投稿文は、旅シネマ・ボディメイクなど別事業のアカウントへは絶対に投稿しない。投稿先は Metricool のこのブランドのみ。
- パスワード・認証情報は扱わない。
- 失敗したら、どの段階で止まったかを報告し、同じ処理を無限に繰り返さない。1つの原因につき再試行は1回まで。
- 予約済みの投稿を削除・変更しない(他の投稿の日時も変えない)。

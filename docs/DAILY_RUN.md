# 毎日の自動実行手順(予約実行から呼ばれる)
目的: 彼の本音ラボ(honne_lab_love)の次の動画を1本作り、承認ゲートを通して投稿予約する。
前提: 作業は必ずこのリポジトリ(satoshi-travel/honne-lab-reels)をクローンして行う。docs/RULES.md と docs/NETA.md に従う。

## 手順
1. リポジトリを浅くクローン。docs/RULES.md、docs/NETA.md、media/ と posts/ の最新ファイル名を読み、次の番号とテーマを決める(NETA.mdの順。出典が△のテーマは、台本の前にウェブで一次情報の要旨を確認する)。
2. 台本 beats/<slug>.json を書く(beats/recip.json, ask.json を型にする)。
   - 冒頭は専門用語なしの問いかけ、答えを早く、根拠、使える一言、男のあるある1行、コメント誘導。
   - 18〜25場面、1場面2〜3秒。cafe.place は毎回、新しい場所を最低1つ入れる(src/Places.tsx に追加する)。
3. 場面確認: npx remotion still で代表フレーム数枚を作り、人形・文字・吹き出しが切れていないか見る。
4. bash scripts/make_episode.sh beats/<slug>.json <YYYYMMDD_NNN> <slug> (約40〜70分。必ずバックグラウンドで実行し、完了通知を待つ)。
5. posts/<YYYYMMDD_NNN>_<slug>.md に投稿文(キャプション・出典・クレジット)を書く。
6. media/ と posts/ と beats/、追加したコードを main に commit して push。
7. 承認ゲート: ユーザーに完成を知らせ(SendUserMessage / SendUserFile)、承認(音声を聴いた確認)の返事があるまで投稿予約はしない。承認が無い場合はドラフトのままにして、予約しない。
8. 承認後: Metricool(blogId 8438476)に createScheduledPost で予約。media は
   https://raw.githubusercontent.com/satoshi-travel/honne-lab-reels/main/media/<ファイル名>.mp4
   プロバイダは instagram(REEL)・tiktok・youtube(short)。AI生成ラベル(isAiGenerated / isAigc / isAiGeneratedContent)は true。タイムゾーンは Asia/Tokyo。
9. 結果(予約した日時・各SNSのステータス)を報告する。

## 注意
- 動画・投稿文は、旅シネマ・ボディメイクなど別事業のアカウントへは絶対に投稿しない。投稿先は Metricool のこのブランドのみ。
- パスワード・認証情報は扱わない。
- 失敗したら、どの段階で止まったかを報告し、同じ処理を無限に繰り返さない。

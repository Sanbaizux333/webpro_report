# レポート用システムのページ遷移図
## ページ遷移図
```mermaid
---
    config:
        theme: 
        look: handDrawn
---
stateDiagram-v2
	direction LR

    ランディングページ:/public/index.html
    一覧:一覧(1)
    詳細:詳細(2)
    追加:追加(3)

    ランディングページ --> 一覧:/data

    一覧 --> ランディングページ
    一覧 --> 詳細:/data/:number
    一覧 --> まとめて削除:get /data/select_delete
    一覧 --> 追加:/data/add

    詳細 --> 一覧
    詳細 --> 削除処理:get /delete
    詳細 --> 編集:/data/edit/:number

    追加 --> 登録処理:post /data/registration
    登録処理 --> 詳細

    編集 --> 更新処理:post /data/update/:number
    更新処理 --> 詳細

    まとめて削除 --> 削除処理:get /delete
    削除処理 --> 一覧
```

## 素材ファイル管理DB
### (1)のパラメータ
パラメータ名 | 属性 | 内容 | 値
-|-|-|-
id | number | データの登録番号 | -
type | radio | ファイルの種類 | 動画/画像/音声/3D/その他
name | text | ファイルの名称 | -
### (2)のパラメータ
パラメータ名 | 属性 | 内容 | 値
-|-|-|-
id | number | データの登録番号 | -
type | radio | ファイルの種類 | 動画/画像/音声/3D/その他
name | text | ファイルの名称 | -
extension | text | ファイルの拡張子 | -
source | radio | ファイルのDL元 | 自作/コモンズ/booth/piapro/bowlroll/公式サイト・クラウド/その他
place | radio | 保存場所 | デスクトップ/macbook/USB/GoogleDrive
memo | text | 補記 | -
### (3)のパラメータ
パラメータ名 | 属性 | 内容 | 値
-|-|-|-
type | radio | ファイルの種類 | 動画/画像/音声/3D/その他
name | text | ファイルの名称 | -
extension | text | ファイルの拡張子 | -
source | radio | ファイルのDL元 | 自作/コモンズ/booth/piapro/bowlroll/公式サイト・クラウド/その他
place | radio | 保存場所 | デスクトップ/macbook/USB/GoogleDrive
memo | text | 補記 | -

## 同人活動在庫管理DB
### (1)のパラメータ
パラメータ名 | 属性 | 内容 | 値
-|-|-|-
id | number | データの登録番号 | -
type | radio | 頒布物の種別 | 冊子/アクリル/紙/会場用品/その他
name | text | 頒布物の名称 | -
inventory | number | 在庫部数 | -
### (2)のパラメータ
パラメータ名 | 属性 | 内容 | 値
-|-|-|-
id | number | データの登録番号 | -
type | radio | 頒布物の種別 | 冊子/アクリル/紙/会場用品/その他
name | text | 頒布物の名称 | -
inventory | number | 在庫部数 | -
price | number | 頒布価格 | -
edition | number | 版 | -
date | date | 発行日 | -
printingCo. | radio | 印刷所 | おたくらぶ/ホープツーワン/オレンジ工房/ちょ古っ都製本工房/その他
### (3)のパラメータ
パラメータ名 | 属性 | 内容 | 値
-|-|-|-
type | radio | 頒布物の種別 | 冊子/アクリル/紙/会場用品/その他
name | text | 頒布物の名称 | -
inventory | number | 在庫部数 | -
price | number | 頒布価格 | -
edition | number | 版 | -
date | date | 発行日 | -
printingCo. | radio | 印刷所 | おたくらぶ/ホープツーワン/オレンジ工房/ちょ古っ都製本工房/その他

## ゲーム周回記録管理DB
### (1)のパラメータ
パラメータ名 | 属性 | 内容 | 値
-|-|-|-
id | number | データの登録番号 | -
date | date | 記録日 | -
title | radio | ナンバリング | １/２
type | radio | 記録の種別 | 道中/クリア
overview | text | 記録の概要 | -
### (2)のパラメータ
パラメータ名 | 属性 | 内容 | 値
-|-|-|-
id | number | データの登録番号 | -
date | date | 記録日 | -
title | radio | ナンバリング | １/２
type | radio | 記録の種別 | 道中/クリア
overview | text | 記録の概要 | -
arc | number | キャラクターのレベル | -
kukuru | number | キャラクターのレベル | -
poco | number | キャラクターのレベル | -
tosh | number | キャラクターのレベル | -
gogen | number | キャラクターのレベル | -
iga | number | キャラクターのレベル | -
chongala | number | キャラクターのレベル | -
choco | number | キャラクターのレベル | -
elc | number | キャラクターのレベル | -
lieza | number | キャラクターのレベル | -
shu | number | キャラクターのレベル | -
shante | number | キャラクターのレベル | -
gruga | number | キャラクターのレベル | -
sania | number | キャラクターのレベル | -
kelack | number | キャラクターのレベル | -
mofly | number | キャラクターのレベル | -
fujin | number | キャラクターのレベル | -
raijin | number | キャラクターのレベル | -
hemo-ji | number | キャラクターのレベル | -
odon | number | キャラクターのレベル | -
paundit | number | キャラクターのレベル | -
diekbeck | number | キャラクターのレベル | -
memo | text | 補記 | -
### (3)のパラメータ
パラメータ名 | 属性 | 内容 | 値
-|-|-|-
id | number | データの登録番号 | -
date | date | 記録日 | -
title | radio | ナンバリング | １/２
type | radio | 記録の種別 | 道中/クリア
overview | text | 記録の概要 | -
arc | number | キャラクターのレベル | -
kukuru | number | キャラクターのレベル | -
poco | number | キャラクターのレベル | -
tosh | number | キャラクターのレベル | -
gogen | number | キャラクターのレベル | -
iga | number | キャラクターのレベル | -
chongala | number | キャラクターのレベル | -
choco | number | キャラクターのレベル | -
elc | number | キャラクターのレベル | -
lieza | number | キャラクターのレベル | -
shu | number | キャラクターのレベル | -
shante | number | キャラクターのレベル | -
gruga | number | キャラクターのレベル | -
sania | number | キャラクターのレベル | -
kelack | number | キャラクターのレベル | -
mofly | number | キャラクターのレベル | -
fujin | number | キャラクターのレベル | -
raijin | number | キャラクターのレベル | -
hemo-ji | number | キャラクターのレベル | -
odon | number | キャラクターのレベル | -
paundit | number | キャラクターのレベル | -
diekbeck | number | キャラクターのレベル | -
memo | text | 補記 | -
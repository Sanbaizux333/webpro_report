# 開発者用仕様書(仮)
本仕様書では，Webプログラミング講義にて作成した３種のWebアプリケーションの使用について説明する．
この仕様書は開発者向けに書かれたものである．

最終更新：2026/12/11

## 概要
### 作成したアプリケーションとその概要
名称|概要
:-:|:-
素材ファイル管理DB|所持している素材ファイルについて，保存場所や使用可能範囲などを記録・管理する
在庫管理DB|制作した冊子やグッズの在庫や，搬入出の履歴を管理する
ゲーム周回記録システム|1プレイごとの情報や，エンディング到達時の所持品・レベルなどを記録する
### システム構成


## HTTPメソッドとリソース名の一覧
リソース名|HTTPメソッド|概要
:-|:-:|:-
/data|GET|一覧ページを開く
/data/:number|GET|詳細表示を行う
/data/add|GET|データ追加フォームに遷移する
/data/registration|POST|追加フォームの内容を登録する
/data/edit/:number|GET|データ編集フォームに遷移する
/data/update/:number|POST|データ編集フォームの内容を反映する
/data/select_delete|GET|削除したいデータの選択フォームに遷移する
/delete|GET|選択したデータを削除する

## データ構造
### データ項目
#### 素材ファイル管理DB
パラメータ名 | 属性 | 内容 | 値
-|-|-|-
id | number | データの登録番号 | -
type | radio | ファイルの種類 | 動画/画像/音声/3D/その他
name | text | ファイルの名称 | -
extension | text | ファイルの拡張子 | -
source | radio | ファイルのDL元 | 自作/コモンズ/booth/piapro/bowlroll/公式サイト・クラウド/その他
place | radio | 保存場所 | デスクトップ/macbook/USB/GoogleDrive
memo | text | 補記 | -
#### 在庫管理DB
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
#### ゲーム周回記録システム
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

### データの管理方法

## ページ構造
### ページ一覧
ファイル名|適用するcss|概要
:-|:-|:-:
index.html|display.css|ランディングページ
all_data.ejs|display.css|一覧表示
detail_data.ejs|display.css|詳細表示
adding.html|input.css|データ追加フォーム
editing.ejs|input.css|データ編集フォーム
selecting.ejs|input.css|データ選択フォーム

### ページ遷移図
```mermaid
---
    config:
        theme: 
        look: handDrawn
---
stateDiagram-v2
	direction LR

    始点:ランディングページ
    一覧:一覧(1)
    詳細:詳細(2)
    追加:追加(3)

    始点 --> 一覧:/data

    一覧 --> 始点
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
### ページ遷移の詳細


## リソース名ごとの機能の詳細
### GET /data
リソース名|HTTPメソッド|機能概要|入力情報|処理内容|出力・遷移先|エラー処理
:-|:-:|:-:|:-:|:-:|:-:|:-:
/data|GET|データを一覧表示する|-|-|/view/data_all.ejs|-

現在登録されているデータを一覧表示する機能を持つ．
### GET /data/:number
### GET /data/add
### POST /data/registration
### GET /data/edit/:number
### POST /data/update/:number
### GET /data/select_delete
### GET /delete

## エラー処理

## 補足事項
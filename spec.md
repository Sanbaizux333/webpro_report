# 開発者用仕様書(仮)
本仕様書では，Webプログラミング講義にて作成した３種のWebアプリケーションの使用について説明する．
この仕様書は開発者向けに書かれたものである．

作成：2026/12/10

## 概要
### 作成したアプリケーションとその概要
名称|概要
:-:|:-
素材ファイル管理DB|所持している素材ファイルについて，保存場所や使用可能範囲などを記録・管理する
在庫管理DB|制作した冊子やグッズの在庫や，搬入出の履歴を管理する
ゲーム周回記録システム|1プレイごとの情報や，エンディング到達時の所持品・レベルなどを記録する
### システム構成

## HTTPメソッドとリソース名の一覧
リソース名|HTTPメソッド|機能の概要
:-|:-:|:-
/data|GET|一覧ページを開く
/data/:number|GET|詳細表示を行う
/data/add|GET|データ追加フォームに遷移する
/data/registration|POST|追加フォームの内容を登録する
/data/edit/:number|GET|データ編集フォームに遷移する
/data/update/:number|POST|編集フォームの内容を反映する
/data/select_delete|GET|削除したいデータの選択フォームに遷移する
/delete|GET|選択したデータを削除する

## データ構造
### データ項目
### データの管理方法

## ページ構造
### ページ一覧
### ページ遷移図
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
### ページ遷移の詳細

## リソース名ごとの機能の詳細
### GET /data
### GET /data/:number
### GET /data/add
### POST /data/registration
### GET /data/edit/:number
### POST /data/update/:number
### GET /data/select_delete
### GET /delete

## エラー処理

## 補足事項
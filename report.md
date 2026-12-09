# レポート用システムのページ遷移図
## 素材ファイル管理DB
### ページ遷移図
```mermaid
---
    config:
        theme: 
        look: handDrawn
---
stateDiagram-v2
	direction LR
    一覧:一覧(1)
    詳細:詳細(2)
    追加:追加(3)

    トップページ --> 一覧:/materials

    一覧 --> トップページ
    一覧 --> 詳細:/materials/:number
    一覧 --> まとめて削除:get /materials/select_delete
    一覧 --> 追加:/materials/add

    詳細 --> 一覧
    詳細 --> 削除処理:get /delete
    詳細 --> 編集:/materials/edit/:number

    追加 --> 登録処理:post /materials/registration
    登録処理 --> 詳細

    編集 --> 更新処理:post /materials/update/:number
    更新処理 --> 詳細

    まとめて削除 --> 削除処理:get /delete
    削除処理 --> 一覧
```

### (1)のパラメータ
パラメータ名 | 属性 | 内容 | 値
-|-|-|-
id | number | データの登録番号 | -
type | radio | ファイルの種類 | 動画/画像/音声/3D/その他
name | text | ファイルの名称 | -
### (2)のパラメータ
パラメータ名 | 属性 | 内容 | 値
-|-|-|-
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
### ページ遷移図
```mermaid
stateDiagram-v2

```

## ゲーム周回記録管理DB
### ページ遷移図
```mermaid
stateDiagram-v2

```

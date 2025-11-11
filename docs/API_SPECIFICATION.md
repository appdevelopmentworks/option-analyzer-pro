# API仕様書

## 📡 API概要

### ベースURL
- **開発環境**: `http://localhost:8000/api/v1`
- **本番環境**: `https://api.option-analyzer-pro.com/api/v1`

### 認証
現在のバージョンでは認証不要（将来的にAPIキー認証を追加予定）

### レスポンス形式
すべてのAPIレスポンスはJSON形式

### エラーハンドリング
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "エラーメッセージ",
    "details": {}
  }
}
```

---

## 🔖 エンドポイント一覧

### 1. 銘柄リスト取得

#### GET `/tickers/list`
指定されたソースから銘柄リストを取得

**クエリパラメータ**
| パラメータ | 型 | 必須 | 説明 | デフォルト |
|-----------|-----|------|------|-----------|
| source | string | Yes | データソース | - |
| search | string | No | 検索クエリ | - |
| sector | string | No | セクターフィルター | - |
| page | integer | No | ページ番号 | 1 |
| limit | integer | No | 1ページあたりの件数 | 50 |

**sourceの値**
- `sp500` - S&P 500
- `sp400` - S&P 400
- `nasdaq` - NASDAQ
- `popular` - 人気銘柄

**リクエスト例**
```bash
GET /api/v1/tickers/list?source=sp500&page=1&limit=50
```

**レスポンス例**
```json
{
  "data": [
    {
      "ticker": "AAPL",
      "name": "Apple Inc.",
      "sector": "Technology",
      "industry": "Consumer Electronics",
      "list": "S&P 500"
    },
    {
      "ticker": "MSFT",
      "name": "Microsoft Corporation",
      "sector": "Technology",
      "industry": "Software",
      "list": "S&P 500"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 50,
    "total": 503,
    "total_pages": 11
  }
}
```

---

#### POST `/tickers/search`
銘柄を検索

**リクエストボディ**
```json
{
  "query": "apple",
  "sources": ["sp500", "nasdaq"],
  "filters": {
    "sector": "Technology",
    "min_market_cap": 1000000000
  }
}
```

**レスポンス例**
```json
{
  "data": [
    {
      "ticker": "AAPL",
      "name": "Apple Inc.",
      "sector": "Technology",
      "industry": "Consumer Electronics",
      "market_cap": 3000000000000
    }
  ],
  "count": 1
}
```

---

### 2. オプションデータ取得

#### GET `/options/{ticker}`
指定された銘柄のオプションデータを取得

**パスパラメータ**
| パラメータ | 型 | 説明 |
|-----------|-----|------|
| ticker | string | ティッカーコード（例: AAPL） |

**クエリパラメータ**
| パラメータ | 型 | 必須 | 説明 | デフォルト |
|-----------|-----|------|------|-----------|
| expiration | string | No | 満期日 (YYYY-MM-DD) | 最近の満期日 |

**リクエスト例**
```bash
GET /api/v1/options/AAPL?expiration=2025-12-19
```

**レスポンス例**
```json
{
  "ticker": "AAPL",
  "underlying_price": 180.50,
  "expiration": "2025-12-19",
  "days_to_expiration": 40,
  "dividend_yield": 0.0055,
  "historical_volatility": 0.25,
  "available_expirations": [
    "2025-11-15",
    "2025-11-22",
    "2025-12-19",
    "2026-01-16"
  ],
  "calls": [
    {
      "strike": 180.0,
      "last_price": 5.25,
      "bid": 5.20,
      "ask": 5.30,
      "volume": 1250,
      "open_interest": 5000,
      "implied_volatility": 0.28,
      "in_the_money": false,
      "theoretical_price": 5.10,
      "price_difference": 0.15,
      "theoretical_ratio": 97.14
    }
  ],
  "puts": [
    {
      "strike": 180.0,
      "last_price": 4.85,
      "bid": 4.80,
      "ask": 4.90,
      "volume": 980,
      "open_interest": 3500,
      "implied_volatility": 0.26,
      "in_the_money": true,
      "theoretical_price": 4.95,
      "price_difference": -0.10,
      "theoretical_ratio": 102.06
    }
  ]
}
```

---

#### POST `/options/analyze`
複数銘柄のオプションを一括分析

**リクエストボディ**
```json
{
  "tickers": ["AAPL", "MSFT", "GOOGL"],
  "expiration": "2025-12-19",
  "option_type": "call",
  "parameters": {
    "risk_free_rate": 0.04478,
    "volatility_period": 20,
    "binomial_steps": 100
  }
}
```

**レスポンス例**
```json
{
  "results": [
    {
      "ticker": "AAPL",
      "status": "success",
      "data": {
        // オプションデータ
      }
    },
    {
      "ticker": "MSFT",
      "status": "success",
      "data": {
        // オプションデータ
      }
    }
  ],
  "summary": {
    "total": 3,
    "success": 2,
    "failed": 1
  }
}
```

---

### 3. 理論価格計算

#### POST `/options/calculate`
指定されたパラメータで理論価格を計算

**リクエストボディ**
```json
{
  "underlying_price": 180.50,
  "strike_price": 180.0,
  "volatility": 0.25,
  "risk_free_rate": 0.04478,
  "time_to_expiration": 0.1096,
  "option_type": "call",
  "dividend_yield": 0.0055,
  "model": "american",
  "binomial_steps": 100
}
```

**レスポンス例**
```json
{
  "theoretical_price": 5.10,
  "model_used": "american",
  "greeks": {
    "delta": 0.52,
    "gamma": 0.04,
    "theta": -0.03,
    "vega": 0.15,
    "rho": 0.08
  }
}
```

---

### 4. ヒストリカルボラティリティ

#### GET `/options/{ticker}/volatility`
ヒストリカルボラティリティを取得

**パスパラメータ**
| パラメータ | 型 | 説明 |
|-----------|-----|------|
| ticker | string | ティッカーコード |

**クエリパラメータ**
| パラメータ | 型 | 必須 | 説明 | デフォルト |
|-----------|-----|------|------|-----------|
| period | integer | No | 計算期間（日） | 20 |
| days | integer | No | 取得する履歴日数 | 35 |

**リクエスト例**
```bash
GET /api/v1/options/AAPL/volatility?period=20&days=35
```

**レスポンス例**
```json
{
  "ticker": "AAPL",
  "historical_volatility": 0.25,
  "period": 20,
  "calculation_date": "2025-11-10",
  "historical_data": [
    {
      "date": "2025-11-10",
      "volatility": 0.25
    },
    {
      "date": "2025-11-09",
      "volatility": 0.24
    }
  ]
}
```

---

### 5. お気に入り管理

#### GET `/favorites`
お気に入り銘柄リストを取得

**レスポンス例**
```json
{
  "favorites": [
    {
      "ticker": "AAPL",
      "name": "Apple Inc.",
      "added_at": "2025-11-10T10:30:00Z"
    },
    {
      "ticker": "MSFT",
      "name": "Microsoft Corporation",
      "added_at": "2025-11-09T15:20:00Z"
    }
  ],
  "count": 2
}
```

---

#### POST `/favorites`
お気に入りに銘柄を追加

**リクエストボディ**
```json
{
  "ticker": "AAPL"
}
```

**レスポンス例**
```json
{
  "message": "Successfully added to favorites",
  "ticker": "AAPL",
  "added_at": "2025-11-10T10:30:00Z"
}
```

---

#### DELETE `/favorites/{ticker}`
お気に入りから銘柄を削除

**パスパラメータ**
| パラメータ | 型 | 説明 |
|-----------|-----|------|
| ticker | string | ティッカーコード |

**レスポンス例**
```json
{
  "message": "Successfully removed from favorites",
  "ticker": "AAPL"
}
```

---

### 6. 設定管理

#### GET `/settings`
ユーザー設定を取得

**レスポンス例**
```json
{
  "risk_free_rate": 0.04478,
  "volatility_period": 20,
  "binomial_steps": 100,
  "default_option_type": "call",
  "theme": "light"
}
```

---

#### PUT `/settings`
ユーザー設定を更新

**リクエストボディ**
```json
{
  "risk_free_rate": 0.045,
  "volatility_period": 30,
  "binomial_steps": 150,
  "theme": "dark"
}
```

**レスポンス例**
```json
{
  "message": "Settings updated successfully",
  "settings": {
    "risk_free_rate": 0.045,
    "volatility_period": 30,
    "binomial_steps": 150,
    "theme": "dark"
  }
}
```

---

### 7. データエクスポート

#### POST `/export/csv`
分析結果をCSVでエクスポート

**リクエストボディ**
```json
{
  "ticker": "AAPL",
  "expiration": "2025-12-19",
  "option_type": "call"
}
```

**レスポンス**
CSVファイルのダウンロード

---

#### POST `/export/excel`
複数銘柄の分析結果をExcelでエクスポート

**リクエストボディ**
```json
{
  "tickers": ["AAPL", "MSFT", "GOOGL"],
  "expiration": "2025-12-19",
  "include_charts": true
}
```

**レスポンス**
Excelファイルのダウンロード

---

## 🚨 エラーコード

| コード | HTTPステータス | 説明 |
|--------|---------------|------|
| `TICKER_NOT_FOUND` | 404 | 銘柄が見つかりません |
| `INVALID_TICKER` | 400 | 無効なティッカーコード |
| `NO_OPTIONS_DATA` | 404 | オプションデータがありません |
| `INVALID_EXPIRATION` | 400 | 無効な満期日 |
| `INVALID_PARAMETERS` | 400 | 無効なパラメータ |
| `CALCULATION_ERROR` | 500 | 計算エラー |
| `DATA_FETCH_ERROR` | 502 | データ取得エラー |
| `RATE_LIMIT_EXCEEDED` | 429 | レート制限超過 |
| `INTERNAL_ERROR` | 500 | 内部サーバーエラー |

---

## 📊 レート制限

- **一般エンドポイント**: 100リクエスト/分
- **データ取得エンドポイント**: 30リクエスト/分
- **計算エンドポイント**: 50リクエスト/分

レート制限に達した場合は、`429 Too Many Requests`が返されます。

---

## 🔄 キャッシュ

以下のエンドポイントはキャッシュされます：

- `/tickers/list` - 1時間
- `/options/{ticker}/volatility` - 15分
- `/options/{ticker}` - 5分

キャッシュをバイパスする場合は、`Cache-Control: no-cache`ヘッダーを追加してください。

---

## 📝 注意事項

1. すべての価格データは米ドル（USD）表示
2. ボラティリティは年率（小数）で表現
3. 日付はすべてISO 8601形式（YYYY-MM-DD）
4. タイムスタンプはUTC

---

**最終更新**: 2025-11-10

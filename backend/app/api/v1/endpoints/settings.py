"""
設定管理APIエンドポイント
"""
from fastapi import APIRouter, HTTPException
from app.models.settings import Settings
import json
import os
import logging

logger = logging.getLogger(__name__)

router = APIRouter()

# データファイルパス
DATA_DIR = os.getenv("DATA_DIR", "./data")
SETTINGS_FILE = os.path.join(DATA_DIR, "settings.json")


def load_settings() -> Settings:
    """設定をファイルから読み込む"""
    try:
        if not os.path.exists(SETTINGS_FILE):
            return Settings()

        with open(SETTINGS_FILE, 'r', encoding='utf-8') as f:
            data = json.load(f)
            return Settings(**data)
    except Exception as e:
        logger.error(f"Error loading settings: {e}")
        return Settings()


def save_settings(settings: Settings):
    """設定をファイルに保存"""
    try:
        os.makedirs(DATA_DIR, exist_ok=True)

        with open(SETTINGS_FILE, 'w', encoding='utf-8') as f:
            json.dump(settings.model_dump(), f, indent=2, ensure_ascii=False)
    except Exception as e:
        logger.error(f"Error saving settings: {e}")
        raise


@router.get("", response_model=Settings)
async def get_settings():
    """
    ユーザー設定を取得
    """
    try:
        settings = load_settings()
        return settings
    except Exception as e:
        logger.error(f"Error in get_settings: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.put("")
async def update_settings(settings: Settings):
    """
    ユーザー設定を更新

    - **settings**: 更新する設定
    """
    try:
        save_settings(settings)

        return {
            "message": "Settings updated successfully",
            "settings": settings
        }
    except Exception as e:
        logger.error(f"Error in update_settings: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/reset")
async def reset_settings():
    """
    設定をデフォルト値にリセット
    """
    try:
        default_settings = Settings()
        save_settings(default_settings)

        return {
            "message": "Settings reset to default",
            "settings": default_settings
        }
    except Exception as e:
        logger.error(f"Error in reset_settings: {e}")
        raise HTTPException(status_code=500, detail=str(e))

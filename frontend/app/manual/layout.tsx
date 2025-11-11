'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ReactNode } from 'react';

interface ManualLayoutProps {
  children: ReactNode;
}

const menuItems = [
  {
    title: '📖 はじめに',
    items: [
      { href: '/manual', label: 'マニュアルトップ' },
      { href: '/manual/what-is-options', label: 'オプション取引とは？' },
      { href: '/manual/why-this-app', label: 'このアプリでできること' },
    ],
  },
  {
    title: '🚀 クイックスタート',
    items: [
      { href: '/manual/getting-started', label: '最初の分析' },
      { href: '/manual/reading-results', label: '結果の見方' },
    ],
  },
  {
    title: '⚙️ 機能詳細',
    items: [
      { href: '/manual/features/analysis', label: 'オプション分析' },
      { href: '/manual/features/comparison', label: '銘柄比較' },
      { href: '/manual/features/portfolio', label: 'ポートフォリオ管理' },
      { href: '/manual/features/favorites', label: 'お気に入り' },
      { href: '/manual/features/settings', label: '設定' },
    ],
  },
  {
    title: '📚 基礎知識',
    items: [
      { href: '/manual/basics/greeks', label: 'ギリシャ指標とは？' },
      { href: '/manual/basics/iv', label: 'インプライドボラティリティ' },
      { href: '/manual/basics/pricing', label: '理論価格の計算方法' },
    ],
  },
  {
    title: '❓ ヘルプ',
    items: [
      { href: '/manual/faq', label: 'よくある質問' },
      { href: '/manual/troubleshooting', label: 'トラブルシューティング' },
      { href: '/manual/glossary', label: '用語集' },
    ],
  },
];

export default function ManualLayout({ children }: ManualLayoutProps) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-8">
          {/* サイドバー */}
          <aside className="w-64 shrink-0">
            <div className="sticky top-8 space-y-6">
              {menuItems.map((section, idx) => (
                <div key={idx}>
                  <h3 className="font-bold text-sm text-gray-900 dark:text-white mb-2">
                    {section.title}
                  </h3>
                  <ul className="space-y-1">
                    {section.items.map((item) => {
                      const isActive = pathname === item.href;
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={`block px-3 py-2 rounded text-sm transition ${
                              isActive
                                ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 font-medium'
                                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </aside>

          {/* メインコンテンツ */}
          <main className="flex-1 min-w-0">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-8">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

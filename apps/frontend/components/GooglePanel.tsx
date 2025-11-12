'use client';

import { motion } from 'framer-motion';
import { useFutureStore } from '@/lib/store';

export function GooglePanel() {
  const { calendarEvents, isGoogleConnected } = useFutureStore();

  const getImportanceColor = (importance: 'high' | 'medium' | 'low') => {
    switch (importance) {
      case 'high':
        return 'bg-red-500/20 border-red-500/50 text-red-300';
      case 'medium':
        return 'bg-yellow-500/20 border-yellow-500/50 text-yellow-300';
      case 'low':
        return 'bg-blue-500/20 border-blue-500/50 text-blue-300';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const weekday = ['日', '月', '火', '水', '木', '金', '土'][date.getDay()];
    return `${month}/${day}(${weekday})`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800 shadow-xl"
    >
      {/* ヘッダー */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <h2 className="text-2xl font-bold text-white">Google Sync</h2>
          {isGoogleConnected && (
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex items-center gap-2 px-3 py-1 bg-green-500/20 border border-green-500/50 rounded-full"
            >
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs font-medium text-green-300">Connected</span>
            </motion.div>
          )}
        </div>
        <p className="text-sm text-gray-400">
          Important events in next 30 days
        </p>
      </div>

      {/* Google ロゴ風バッジ */}
      <div className="flex items-center gap-2 mb-6 p-3 bg-gray-800/50 rounded-xl border border-gray-700">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-red-500 to-yellow-500 rounded-lg flex items-center justify-center">
            <span className="text-white text-xs font-bold">G</span>
          </div>
          <div>
            <div className="text-sm font-medium text-gray-200">Google Calendar</div>
            <div className="text-xs text-gray-500">Last sync: Just now</div>
          </div>
        </div>
      </div>

      {/* イベント一覧 */}
      <div className="space-y-3">
        {calendarEvents.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index }}
            className="p-4 bg-gray-800/50 rounded-xl border border-gray-700 hover:border-gray-600 transition-all"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3 className="text-white font-medium flex-1">{event.summary}</h3>
              <span
                className={`px-2 py-1 rounded text-xs font-medium border ${getImportanceColor(
                  event.importance
                )}`}
              >
                {event.importance === 'high' && 'High'}
                {event.importance === 'medium' && 'Med'}
                {event.importance === 'low' && 'Low'}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              <span>{formatDate(event.start)}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Gmail 連携バッジ */}
      <div className="mt-6 p-4 bg-gradient-to-r from-red-500/10 to-orange-500/10 rounded-xl border border-red-500/30">
        <div className="flex items-center gap-2 mb-2">
          <svg className="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
          </svg>
          <span className="text-sm font-medium text-red-300">Gmail Connected</span>
        </div>
        <p className="text-xs text-gray-400">
          Unreplied important mails: 3
        </p>
      </div>
    </motion.div>
  );
}

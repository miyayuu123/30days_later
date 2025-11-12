'use client';

import { motion } from 'framer-motion';
import { FutureVideo } from '@/lib/store';

interface VideoCardProps {
  video: FutureVideo;
}

export function VideoCard({ video }: VideoCardProps) {
  const isPositive = video.type === 'positive';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl"
    >
      {/* 動画 */}
      <video
        key={video.videoUrl}
        className="w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={video.videoUrl} type="video/mp4" />
      </video>

      {/* グラデーションオーバーレイ */}
      <div
        className={`absolute inset-0 ${
          isPositive
            ? 'bg-gradient-to-t from-orange-900/80 via-orange-500/20 to-transparent'
            : 'bg-gradient-to-t from-slate-900/80 via-slate-600/20 to-transparent'
        }`}
      />

      {/* タイトルとスコア */}
      <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
        <div>
          <h3
            className={`text-2xl font-bold mb-1 ${
              isPositive ? 'text-orange-100' : 'text-slate-200'
            }`}
          >
            {isPositive ? 'Positive Future' : 'Negative Future'}
          </h3>
          <p className="text-sm text-white/70">
            You in 30 Days
          </p>
        </div>

        {/* スコアバッジ */}
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className={`px-4 py-2 rounded-full backdrop-blur-sm ${
            isPositive
              ? 'bg-orange-500/30 border border-orange-300/50'
              : 'bg-slate-600/30 border border-slate-400/50'
          }`}
        >
          <span className="text-lg font-bold text-white">{video.score}%</span>
        </motion.div>
      </div>

      {/* 下部情報 */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex flex-wrap gap-2 mb-3">
          {/* イベントチップ */}
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
              isPositive
                ? 'bg-orange-400/30 text-orange-100 border border-orange-300/50'
                : 'bg-slate-600/30 text-slate-200 border border-slate-400/50'
            }`}
          >
            📅 {video.nextEvent}
          </span>

          {/* 生成時刻チップ */}
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm ${
              isPositive
                ? 'bg-orange-400/20 text-orange-100 border border-orange-300/30'
                : 'bg-slate-600/20 text-slate-200 border border-slate-400/30'
            }`}
          >
            🕐 {new Date(video.generatedAt).toLocaleTimeString('ja-JP', {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </div>
      </div>

      {/* 光の粒子エフェクト（Positive用） */}
      {isPositive && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-orange-300 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1.5, 0],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

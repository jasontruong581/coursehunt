'use client'

import { useState } from 'react'
import { Star, Users, Clock, Copy, Check, ExternalLink, Zap } from 'lucide-react'
import { Course, getExpiresLabel, getDiscountPercent } from '@/lib/data'
import clsx from 'clsx'

interface CourseCardProps {
  course: Course
  onOpenModal?: (course: Course) => void
}

export default function CourseCard({ course, onOpenModal }: CourseCardProps) {
  const [copied, setCopied] = useState(false)

  const expires = getExpiresLabel(course.expiresAt)
  const discount = getDiscountPercent(course.originalPrice, course.type)
  const isExpiringSoon = course.expiresAt
    ? course.expiresAt.getTime() - Date.now() < 24 * 3600000
    : false

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation()
    navigator.clipboard.writeText(course.couponCode).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleGetCourse = (e: React.MouseEvent) => {
    e.stopPropagation()
    // Affiliate link — opens Udemy with coupon pre-applied + affiliate tracking
    window.open(course.affiliateUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <article
      className={clsx(
        'relative bg-bg-card border rounded-2xl overflow-hidden card-hover cursor-pointer group',
        course.isFeatured ? 'border-accent/40 shadow-glow' : 'border-bg-border',
      )}
      onClick={() => onOpenModal?.(course)}
    >
      {/* Featured ribbon */}
      {course.isFeatured && (
        <div className="absolute top-0 right-0 z-10">
          <div className="bg-accent text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl tracking-wider">
            ⭐ FEATURED
          </div>
        </div>
      )}

      {/* Thumbnail area */}
      <div className="relative h-36 bg-gradient-to-br from-bg-surface to-bg-hover flex items-center justify-center overflow-hidden">
        {/* Emoji placeholder — replace with <Image> when thumbnails available */}
        <span className="text-5xl select-none group-hover:scale-110 transition-transform duration-300">
          {course.emoji}
        </span>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {course.type === 'free' ? (
            <span className="px-2 py-0.5 rounded-md bg-emerald-brand text-black text-[11px] font-bold">FREE</span>
          ) : (
            <span className="px-2 py-0.5 rounded-md bg-rose-brand text-white text-[11px] font-bold">
              -{discount}%
            </span>
          )}
          {course.isNew && (
            <span className="px-2 py-0.5 rounded-md bg-yellow-400 text-black text-[11px] font-bold">NEW</span>
          )}
          {course.isHot && (
            <span className="px-2 py-0.5 rounded-md bg-red-500 text-white text-[11px] font-bold">🔥 HOT</span>
          )}
        </div>

        {/* Expire timer */}
        <div className={clsx(
          'absolute bottom-3 right-3 flex items-center gap-1 px-2 py-1 rounded-lg',
          'bg-black/60 backdrop-blur-sm text-[11px]',
          isExpiringSoon ? 'text-red-400 blink' : 'text-yellow-300',
        )}>
          <Clock className="w-3 h-3" />
          {expires}
        </div>
      </div>

      {/* Body */}
      <div className="p-4">
        <p className="text-accent text-[11px] font-semibold tracking-wide uppercase mb-1.5">
          {course.categoryLabel}
        </p>

        <h3 className="font-display font-semibold text-[0.9rem] leading-snug mb-2 line-clamp-2 text-[#e2e4ef]
                       group-hover:text-white transition-colors">
          {course.title}
        </h3>

        <p className="text-xs text-gray-500 mb-3">oleh {course.instructor}</p>

        {/* Rating */}
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
          <span className="flex items-center gap-0.5 text-yellow-400">
            <Star className="w-3 h-3 fill-current" />
            <span className="font-semibold text-yellow-300">{course.rating}</span>
          </span>
          <span>({course.reviewCount})</span>
          <span>•</span>
          <Users className="w-3 h-3" />
          <span>{course.studentCount}</span>
        </div>

        {/* Price row */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <span className="text-gray-500 text-sm line-through">${course.originalPrice}</span>
            {course.type === 'free' ? (
              <span className="text-emerald-brand font-bold text-base">FREE</span>
            ) : (
              <span className="text-yellow-300 font-bold text-base">
                ${(course.originalPrice * 0.1).toFixed(2)}
              </span>
            )}
          </div>
          <button
            onClick={handleGetCourse}
            className="flex items-center gap-1 px-3 py-1.5 bg-accent hover:bg-accent-hover
                       text-white rounded-lg text-xs font-semibold transition-all group/btn"
          >
            Lấy ngay
            <ExternalLink className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
          </button>
        </div>

        {/* Coupon code */}
        <div className="flex items-center justify-between bg-bg-surface border border-dashed border-bg-border
                        rounded-xl px-3 py-2">
          <div className="flex items-center gap-2">
            <Zap className="w-3 h-3 text-accent" />
            <code className="font-code text-xs text-rose-brand tracking-widest font-medium">
              {course.couponCode}
            </code>
          </div>
          <button
            onClick={handleCopy}
            className={clsx(
              'flex items-center gap-1 text-xs px-2 py-1 rounded-lg transition-all',
              copied
                ? 'text-emerald-brand bg-emerald-brand/10'
                : 'text-gray-500 hover:text-gray-300 hover:bg-bg-hover',
            )}
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
    </article>
  )
}

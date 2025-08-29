import React from 'react'
import { useTranslation } from 'react-i18next'
import { RiBookReadLine } from '@remixicon/react'
import cn from '@/utils/classnames'
import type { PluginDetail } from '../types'
import { ReadmeShowType, useReadmePanel } from './context'

export const ReadmeEntrance = ({
  detail,
  showType = ReadmeShowType.drawer,
  className,
  showShortTip = false,
}: {
  detail: PluginDetail
  showType?: ReadmeShowType
  className?: string
  showShortTip?: boolean
}) => {
  const { t } = useTranslation()
  const { openReadme } = useReadmePanel()
  const handleReadmeClick = () => {
    if (detail)
      openReadme(detail, showType)
  }
  return (
    <div className={cn('flex flex-col items-start justify-center gap-2 pb-4 pt-0', showType === ReadmeShowType.drawer && 'px-4', className)}>
      {!showShortTip && <div className="relative h-1 w-8 shrink-0">
        <div className="h-px w-full bg-divider-regular"></div>
      </div>}

      <button
        onClick={handleReadmeClick}
        className="group flex w-full items-center justify-start gap-1 transition-opacity hover:text-text-accent-light-mode-only"
      >
        <div className="relative flex h-3 w-3 items-center justify-center overflow-hidden">
          <RiBookReadLine className="h-3 w-3 text-text-tertiary" />
        </div>
        <span className="text-xs font-normal leading-4 text-text-tertiary">
          {!showShortTip ? t('plugin.readmeInfo.needHelpCheckReadme') : t('plugin.readmeInfo.title')}
        </span>
      </button>
    </div>
  )
}

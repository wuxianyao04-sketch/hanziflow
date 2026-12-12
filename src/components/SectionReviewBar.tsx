import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  MessageSquarePlus,
  Trash2,
  X,
} from 'lucide-react';
import type {
  CharSectionReviews,
  HskLevel,
  ReviewSectionKey,
  SearchIndexRow,
  SectionReviewRecord,
} from '../types/hanzi';
import {
  buildCharOrderMap,
  exportReviewsDetailCsv,
  exportReviewsSummaryCsv,
  REVIEW_SECTION_LABELS,
  REVIEW_SECTION_ORDER,
} from '../services/reviewExport';

const QUICK_TAGS: Record<ReviewSectionKey, string[]> = {
  visualScene: [
    '部首义分化误匹配',
    '画面与常用义不贴切',
    '建议更换意象',
    '建议留空',
    '建议补充意象',
  ],
  examples: [
    '例句不够自然',
    '多音字读音不一致',
    '偏书面/难度偏高',
    '拼音或翻译有误',
    '语境不够日常',
  ],
  confusables: [
    '形近字不够贴切',
    '辨析提示有误',
    '缺少高频形近字',
  ],
  phonetic: [
    '读音对比不典型',
    '多音字注音有误',
    '辨音提示不准',
    '朗读发音异常',
  ],
};

interface SectionReviewBarProps {
  char: string;
  section: ReviewSectionKey;
  record?: SectionReviewRecord;
  onSave: (char: string, section: ReviewSectionKey, next: SectionReviewRecord | null) => void;
}

/**
 * Compact inline evaluation & feedback widget embedded inside each of the 4 StudyModule areas.
 * Supports 1-click "已验证无问题" and collapsible "有问题反馈" with quick tags + custom comment.
 */
export function SectionReviewBar({ char, section, record, onSave }: SectionReviewBarProps) {
  const [editorOpen, setEditorOpen] = useState(false);
  const [draft, setDraft] = useState(record?.comment ?? '');

  // Reset editor state cleanly when switching to a different character
  useEffect(() => {
    setEditorOpen(false);
    setDraft(record?.comment ?? '');
  }, [char, section, record?.comment]);

  const isVerified = record?.status === 'verified';
  const isIssue = record?.status === 'issue';

  const handleToggleVerified = () => {
    setEditorOpen(false);
    if (isVerified) {
      onSave(char, section, null);
    } else {
      onSave(char, section, {
        status: 'verified',
        comment: '',
        updatedAt: new Date().toISOString(),
      });
    }
  };

  const handleOpenIssueEditor = () => {
    setDraft(record?.status === 'issue' ? record.comment : '');
    setEditorOpen((open) => !open);
  };

  const handleAppendTag = (tag: string) => {
    setDraft((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return tag;
      if (trimmed.includes(tag)) return trimmed;
      return `${trimmed}；${tag}`;
    });
  };

  const handleSubmitIssue = () => {
    onSave(char, section, {
      status: 'issue',
      comment: draft.trim() || '标记待核查修改',
      updatedAt: new Date().toISOString(),
    });
    setEditorOpen(false);
  };

  return (
    <div className="space-y-2">
      {/* Compact inline action pills */}
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={handleToggleVerified}
          className={`hf-btn inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-[11px] font-semibold ${
            isVerified
              ? 'bg-[#1F4E43] text-[#FAF8F3]'
              : 'border border-[#DDD6C8] bg-[#FAF8F3] text-[#4F5752] hover:border-[#1F4E43] hover:text-[#1F4E43]'
          }`}
          title="标记该板块已核查且无问题"
        >
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
          <span>已验证无问题</span>
        </button>

        <button
          type="button"
          onClick={handleOpenIssueEditor}
          className={`hf-btn inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-[11px] font-semibold ${
            isIssue || editorOpen
              ? 'bg-[#A83324] text-[#FAF8F3]'
              : 'border border-[#DDD6C8] bg-[#FAF8F3] text-[#4F5752] hover:border-[#A83324] hover:text-[#A83324]'
          }`}
          title="标记该板块有问题并填写改进意见"
        >
          <MessageSquarePlus className="h-3 w-3" aria-hidden="true" />
          <span>{isIssue ? '已反馈问题' : '有问题反馈'}</span>
        </button>
      </div>

      {/* Saved issue summary banner (when editor collapsed) */}
      {isIssue && !editorOpen && (
        <div className="flex items-start justify-between gap-2 rounded-[6px] border border-[#A83324]/30 bg-[#FDF3F1] px-3 py-2 text-xs text-[#87261A]">
          <div className="flex min-w-0 items-start gap-1.5">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#A83324]" aria-hidden="true" />
            <span className="break-words">
              <strong>反馈意见：</strong>
              {record?.comment || '已标记有问题'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleOpenIssueEditor}
            className="shrink-0 font-semibold text-[#A83324] underline underline-offset-4"
          >
            编辑
          </button>
        </div>
      )}

      {/* Collapsible issue feedback input drawer */}
      {editorOpen && (
        <div className="space-y-2.5 rounded-[6px] border border-[#DDD6C8] bg-[#F3EFE8]/70 p-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[#87261A]">
              「{char}」· {REVIEW_SECTION_LABELS[section]} · 问题反馈栏
            </span>
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="rounded p-0.5 text-[#4F5752] hover:bg-[#EAE4D9]"
              aria-label="关闭反馈栏"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1">
            {QUICK_TAGS[section].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleAppendTag(tag)}
                className="rounded border border-[#DDD6C8] bg-[#FAF8F3] px-2 py-0.5 text-[11px] font-medium text-[#4F5752] transition-colors hover:border-[#A83324] hover:text-[#A83324]"
              >
                + {tag}
              </button>
            ))}
          </div>

          <textarea
            rows={2}
            name={`review-${char}-${section}`}
            aria-label={`「${char}」${REVIEW_SECTION_LABELS[section]}反馈意见`}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`请填写「${char}」在${REVIEW_SECTION_LABELS[section]}的具体问题或修改建议…`}
            className="w-full rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3] px-2.5 py-2 text-base text-[#1A1D1B] placeholder:text-[#4F5752]/70 focus:border-[#1F4E43] sm:text-xs"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            {record ? (
              <button
                type="button"
                onClick={() => {
                  onSave(char, section, null);
                  setDraft('');
                  setEditorOpen(false);
                }}
                className="inline-flex items-center gap-1 rounded-[6px] px-2 py-1 text-[11px] font-medium text-[#4F5752] hover:bg-[#EAE4D9] hover:text-[#87261A]"
              >
                <Trash2 className="h-3 w-3" aria-hidden="true" />
                <span>清除该项评价</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="rounded-[6px] border border-[#DDD6C8] bg-[#FAF8F3] px-2.5 py-1 text-[11px] font-semibold text-[#4F5752] hover:border-[#1A1D1B]"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleSubmitIssue}
                className="rounded-[6px] bg-[#A83324] px-3 py-1 text-[11px] font-semibold text-[#FAF8F3] transition-colors hover:bg-[#87261A]"
              >
                保存问题反馈
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface ReviewExportModalProps {
  open: boolean;
  onClose: () => void;
  sectionReviews: Record<string, CharSectionReviews>;
  searchIndex: SearchIndexRow[];
  onJumpToChar: (char: string, level?: HskLevel) => void;
  onDeleteReview: (char: string, section: ReviewSectionKey) => void;
  onClearAllReviews: () => void;
}

export function ReviewExportModal({
  open,
  onClose,
  sectionReviews,
  searchIndex,
  onJumpToChar,
  onDeleteReview,
  onClearAllReviews,
}: ReviewExportModalProps) {
  const [filterMode, setFilterMode] = useState<'all' | 'issue' | 'verified'>('all');
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [confirmClearAll, setConfirmClearAll] = useState(false);

  const orderMap = useMemo(() => buildCharOrderMap(searchIndex), [searchIndex]);

  useEffect(() => {
    if (!open) {
      setConfirmClearAll(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const flatItems = useMemo(() => {
    const items: {
      char: string;
      pinyin: string;
      hskLevel?: HskLevel;
      globalIndex: number;
      section: ReviewSectionKey;
      record: SectionReviewRecord;
    }[] = [];

    for (const [ch, rec] of Object.entries(sectionReviews)) {
      if (!rec) continue;
      const meta = orderMap.get(ch);
      for (const sec of REVIEW_SECTION_ORDER) {
        const item = rec[sec];
        if (!item) continue;
        items.push({
          char: ch,
          pinyin: meta?.pinyin ?? '',
          hskLevel: meta?.hskLevel,
          globalIndex: meta?.globalIndex ?? 99999,
          section: sec,
          record: item,
        });
      }
    }

    items.sort((a, b) => {
      if (a.globalIndex !== b.globalIndex) return a.globalIndex - b.globalIndex;
      return REVIEW_SECTION_ORDER.indexOf(a.section) - REVIEW_SECTION_ORDER.indexOf(b.section);
    });
    return items;
  }, [sectionReviews, orderMap]);

  if (!open) return null;

  const verifiedCount = flatItems.filter((x) => x.record.status === 'verified').length;
  const issueCount = flatItems.filter((x) => x.record.status === 'issue').length;
  const uniqueCharsCount = new Set(flatItems.map((x) => x.char)).size;

  const displayedItems = flatItems.filter((x) => {
    if (filterMode === 'issue') return x.record.status === 'issue';
    if (filterMode === 'verified') return x.record.status === 'verified';
    return true;
  });

  const triggerExport = (kind: 'summary' | 'detail', onlyIssues: boolean) => {
    const count =
      kind === 'summary'
        ? exportReviewsSummaryCsv(sectionReviews, searchIndex, onlyIssues)
        : exportReviewsDetailCsv(sectionReviews, searchIndex, onlyIssues);
    setExportNotice(
      count > 0
        ? `已导出 ${count} 条记录（UTF-8 BOM CSV，可直接用 Excel / WPS 打开）`
        : '当前筛选条件下暂无可导出的评价记录',
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-export-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#181614]/50 p-4 backdrop-blur-[2px] overscroll-contain"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[86vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[#DFD4C2] bg-[#FFFDF9] shadow-xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#ECE3D5] bg-[#F8F5EE] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#245F50]/12 text-[#1D4E41]">
              <FileSpreadsheet className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 id="review-export-modal-title" className="font-serif-cn text-lg font-bold text-[#181614]">
                汉字核查评价清单与表格导出
              </h2>
              <p className="tabular-nums text-xs text-[#575047]">
                共核查 {uniqueCharsCount} 字 · 已验证无问题 {verifiedCount} 项 · 有问题反馈{' '}
                <strong className="text-[#B43424]">{issueCount}</strong> 项
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="hf-btn rounded-xl p-1.5 text-[#575047] hover:bg-[#ECE3D5]"
            aria-label="关闭窗口"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Export Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECE3D5] bg-[#FFFDF9] px-6 py-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', `全部 (${flatItems.length})`],
                ['issue', `有问题反馈 (${issueCount})`],
                ['verified', `已验证无问题 (${verifiedCount})`],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                aria-pressed={filterMode === k}
                onClick={() => setFilterMode(k)}
                className={`hf-btn tabular-nums rounded-lg px-3 py-1 text-xs font-semibold ${
                  filterMode === k
                    ? 'bg-[#181614] text-white'
                    : 'bg-[#F2ECE0] text-[#575047] hover:bg-[#E7DEC9]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={flatItems.length === 0}
              onClick={() => triggerExport('summary', false)}
              className="hf-btn inline-flex items-center gap-1.5 rounded-xl bg-[#245F50] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1D4E41] disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>导出按字汇总表 (.csv)</span>
            </button>
            <button
              type="button"
              disabled={issueCount === 0}
              onClick={() => triggerExport('detail', true)}
              className="hf-btn inline-flex items-center gap-1.5 rounded-xl bg-[#B43424] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#98291B] disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>仅导出问题明细表 (.csv)</span>
            </button>
          </div>
        </div>

        <div aria-live="polite">
          {exportNotice && (
            <div className="border-b border-[#D4E3DA] bg-[#F3FAF6] px-6 py-2 text-xs font-medium text-[#1D4E41]">
              {exportNotice}
            </div>
          )}
        </div>

        {/* Review List */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-4">
          {displayedItems.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#665E54]">
              暂无评价记录。在右侧字义动态意象、日常情景例句、形近字对比辨析或易混读音对比区域点击「已验证无问题」或「有问题反馈」即可自动记录于此。
            </div>
          ) : (
            <div className="space-y-2">
              {displayedItems.map((it) => (
                <div
                  key={`${it.char}-${it.section}`}
                  className="flex items-start justify-between gap-3 rounded-xl border border-[#E8DEC9] bg-[#F8F5EE] px-4 py-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToChar(it.char, it.hskLevel);
                        onClose();
                      }}
                      className="hf-btn flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl border border-[#DDD1BE] bg-white hover:border-[#B43424]"
                      title={`跳转到「${it.char}」详情`}
                      aria-label={`跳转到「${it.char}」详情`}
                    >
                      <span className="font-hanzi text-xl font-bold leading-none text-[#181614]">
                        {it.char}
                      </span>
                      <span className="mt-0.5 text-[9px] text-[#665E54]" translate="no">{it.pinyin}</span>
                    </button>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-[#ECE3D5] px-1.5 py-0.5 text-[10px] font-bold text-[#575047]">
                          {it.hskLevel === 7 ? 'HSK 7–9' : `HSK ${it.hskLevel ?? ''}`}
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-[#2F2A24]">
                          {REVIEW_SECTION_LABELS[it.section]}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            it.record.status === 'verified'
                              ? 'bg-[#245F50]/14 text-[#1D4E41]'
                              : 'bg-[#B43424]/14 text-[#98291B]'
                          }`}
                        >
                          {it.record.status === 'verified' ? '✓ 已验证无问题' : '! 有问题反馈'}
                        </span>
                      </div>

                      {it.record.comment && (
                        <p className="break-words text-xs text-[#2F2A24]">{it.record.comment}</p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteReview(it.char, it.section)}
                    className="hf-btn shrink-0 rounded-lg p-1.5 text-[#665E54] hover:bg-[#B43424]/10 hover:text-[#B43424]"
                    title="删除此条评价"
                    aria-label={`删除「${it.char}」的${REVIEW_SECTION_LABELS[it.section]}评价`}
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer with 2-step confirmation for destructive clear-all */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#ECE3D5] bg-[#F8F5EE]/80 px-6 py-3">
          {flatItems.length > 0 ? (
            confirmClearAll ? (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-[#98291B]">
                  确定清空全部 {flatItems.length} 条本地评价？此操作不可撤销
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAllReviews();
                    setConfirmClearAll(false);
                  }}
                  className="hf-btn rounded-lg bg-[#B43424] px-2.5 py-1 font-semibold text-white hover:bg-[#98291B]"
                >
                  确认清空
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClearAll(false)}
                  className="hf-btn rounded-lg border border-[#DDD1BE] bg-white px-2.5 py-1 font-medium text-[#575047] hover:bg-[#F2ECE0]"
                >
                  取消
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClearAll(true)}
                className="text-xs font-medium text-[#665E54] hover:text-[#B43424] hover:underline"
              >
                清空全部本地评价
              </button>
            )
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="hf-btn rounded-xl bg-[#181614] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2F2A24]"
          >
            完成返回
          </button>
        </div>
      </div>
    </div>
  );
}

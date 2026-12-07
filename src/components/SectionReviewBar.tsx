import { useEffect, useState } from 'react';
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
          className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
            isVerified
              ? 'bg-[#2F6F5E] text-white shadow-xs'
              : 'border border-[#D5C9B6] bg-white/85 text-[#4C453D] hover:border-[#2F6F5E] hover:text-[#235648]'
          }`}
          title="标记该板块已核查且无问题"
        >
          <CheckCircle2 className="h-3 w-3" />
          <span>已验证无问题</span>
        </button>

        <button
          type="button"
          onClick={handleOpenIssueEditor}
          className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
            isIssue || editorOpen
              ? 'bg-[#B83B2A] text-white shadow-xs'
              : 'border border-[#D5C9B6] bg-white/85 text-[#4C453D] hover:border-[#B83B2A] hover:text-[#9E2A1B]'
          }`}
          title="标记该板块有问题并填写改进意见"
        >
          <MessageSquarePlus className="h-3 w-3" />
          <span>{isIssue ? '已反馈问题' : '有问题反馈'}</span>
        </button>
      </div>

      {/* Saved issue summary banner (when editor collapsed) */}
      {isIssue && !editorOpen && (
        <div className="flex items-start justify-between gap-2 rounded-xl border border-[#B83B2A]/30 bg-[#FFF5F3] px-3 py-2 text-xs text-[#8E261A]">
          <div className="flex items-start gap-1.5 min-w-0">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B83B2A]" />
            <span className="break-words">
              <strong>反馈意见：</strong>
              {record?.comment || '已标记有问题'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleOpenIssueEditor}
            className="shrink-0 font-semibold text-[#B83B2A] hover:underline"
          >
            编辑
          </button>
        </div>
      )}

      {/* Collapsible issue feedback input drawer */}
      {editorOpen && (
        <div className="space-y-2.5 rounded-xl border border-[#E2B8AE] bg-[#FFFDF9] p-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[#9E2A1B]">
              「{char}」· {REVIEW_SECTION_LABELS[section]} · 问题反馈栏
            </span>
            <button
              type="button"
              onClick={() => setEditorOpen(false)}
              className="rounded p-0.5 text-[#8A7E70] hover:bg-[#F3ECE0]"
              aria-label="关闭反馈栏"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1">
            {QUICK_TAGS[section].map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => handleAppendTag(tag)}
                className="rounded-md border border-[#E6D5C6] bg-[#FAF4EC] px-2 py-0.5 text-[10px] font-medium text-[#6B5040] transition hover:border-[#B83B2A] hover:bg-[#B83B2A]/10 hover:text-[#9E2A1B]"
              >
                + {tag}
              </button>
            ))}
          </div>

          <textarea
            rows={2}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={`请填写「${char}」在${REVIEW_SECTION_LABELS[section]}的具体问题或修改建议…`}
            className="w-full rounded-lg border border-[#DDD2C0] bg-[#FAF7F1] px-2.5 py-2 text-xs text-[#1F1D1A] placeholder:text-[#9A9083] focus:border-[#B83B2A] focus:bg-white focus:outline-none"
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
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium text-[#8A7E70] hover:bg-[#F3ECE0] hover:text-[#9E2A1B]"
              >
                <Trash2 className="h-3 w-3" />
                <span>清除该项评价</span>
              </button>
            ) : (
              <span />
            )}

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="rounded-lg border border-[#DDD2C0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#5B5349] hover:bg-[#F5EFE4]"
              >
                取消
              </button>
              <button
                type="button"
                onClick={handleSubmitIssue}
                className="rounded-lg bg-[#B83B2A] px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-[#9C2E1F]"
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

  if (!open) return null;

  const orderMap = buildCharOrderMap(searchIndex);
  const flatItems: {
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
      flatItems.push({
        char: ch,
        pinyin: meta?.pinyin ?? '',
        hskLevel: meta?.hskLevel,
        globalIndex: meta?.globalIndex ?? 99999,
        section: sec,
        record: item,
      });
    }
  }

  flatItems.sort((a, b) => {
    if (a.globalIndex !== b.globalIndex) return a.globalIndex - b.globalIndex;
    return REVIEW_SECTION_ORDER.indexOf(a.section) - REVIEW_SECTION_ORDER.indexOf(b.section);
  });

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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]">
      <div className="flex max-h-[86vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#E5DAC8] bg-[#FFFDF9] shadow-xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#EFE7DB] bg-[#FAF5EB] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2F6F5E]/12 text-[#235648]">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-serif-cn text-lg font-bold text-[#1F1D1A]">
                汉字核查评价清单与表格导出
              </h2>
              <p className="text-xs text-[#6E6458]">
                共核查 {uniqueCharsCount} 字 · 已验证无问题 {verifiedCount} 项 · 有问题反馈{' '}
                <strong className="text-[#B83B2A]">{issueCount}</strong> 项
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-[#6F665B] hover:bg-[#EFE7DA]"
            aria-label="关闭窗口"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Export Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE7DB] bg-[#FFFDF9] px-6 py-3">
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
                onClick={() => setFilterMode(k)}
                className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                  filterMode === k
                    ? 'bg-[#1F1D1A] text-white'
                    : 'bg-[#F3ECE0] text-[#5A5248] hover:bg-[#E8DEC9]'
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
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#2F6F5E] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#235648] disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" />
              <span>导出按字汇总表 (.csv)</span>
            </button>
            <button
              type="button"
              disabled={issueCount === 0}
              onClick={() => triggerExport('detail', true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#B83B2A] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#9C2E1F] disabled:opacity-40"
            >
              <Download className="h-3.5 w-3.5" />
              <span>仅导出问题明细表 (.csv)</span>
            </button>
          </div>
        </div>

        {exportNotice && (
          <div className="border-b border-[#D4E3DA] bg-[#F3FAF6] px-6 py-2 text-xs font-medium text-[#235648]">
            {exportNotice}
          </div>
        )}

        {/* Review List */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {displayedItems.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#7B7266]">
              暂无评价记录。在右侧字义动态意象、日常情景例句、形近字对比辨析或易混读音对比区域点击「已验证无问题」或「有问题反馈」即可自动记录于此。
            </div>
          ) : (
            <div className="space-y-2">
              {displayedItems.map((it) => (
                <div
                  key={`${it.char}-${it.section}`}
                  className="flex items-start justify-between gap-3 rounded-2xl border border-[#EAE1D4] bg-[#FAF7F1] px-4 py-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => {
                        onJumpToChar(it.char, it.hskLevel);
                        onClose();
                      }}
                      className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-xl border border-[#DDD2C0] bg-white transition hover:border-[#B83B2A]"
                      title="跳转到该字详情"
                    >
                      <span className="font-hanzi text-xl font-bold leading-none text-[#1F1D1A]">
                        {it.char}
                      </span>
                      <span className="mt-0.5 text-[9px] text-[#8C7E6E]">{it.pinyin}</span>
                    </button>

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-[#EFE7DA] px-1.5 py-0.5 text-[10px] font-bold text-[#6E6356]">
                          {it.hskLevel === 7 ? 'HSK 7-9' : `HSK ${it.hskLevel ?? ''}`}
                        </span>
                        <span className="rounded-md bg-white px-2 py-0.5 text-[11px] font-semibold text-[#3C362F]">
                          {REVIEW_SECTION_LABELS[it.section]}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            it.record.status === 'verified'
                              ? 'bg-[#2F6F5E]/14 text-[#235648]'
                              : 'bg-[#B83B2A]/14 text-[#9E2A1B]'
                          }`}
                        >
                          {it.record.status === 'verified' ? '✓ 已验证无问题' : '! 有问题反馈'}
                        </span>
                      </div>

                      {it.record.comment && (
                        <p className="break-words text-xs text-[#3F3830]">{it.record.comment}</p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onDeleteReview(it.char, it.section)}
                    className="shrink-0 rounded-lg p-1.5 text-[#8E8477] hover:bg-[#B83B2A]/10 hover:text-[#B83B2A]"
                    title="删除此条评价"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-[#EFE7DB] bg-[#FAF5EB]/70 px-6 py-3">
          {flatItems.length > 0 ? (
            <button
              type="button"
              onClick={onClearAllReviews}
              className="text-xs font-medium text-[#8A7E70] hover:text-[#B83B2A] hover:underline"
            >
              清空全部本地评价
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#1F1D1A] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#3A352E]"
          >
            完成返回
          </button>
        </div>
      </div>
    </div>
  );
}

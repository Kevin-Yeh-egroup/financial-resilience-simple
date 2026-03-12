'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Spinner } from '@/components/ui/spinner';

interface Question {
  id: number;
  question: string;
  options: Array<{ label: string; score: number }>;
}

const questions: Question[] = [
  {
    id: 1,
    question: '如果家庭主要收入突然減少一半，三個月內的生活會是：',
    options: [
      { label: '基本生活仍能維持，不需借錢', score: 3 },
      { label: '需要明顯縮減開支，但還撐得住', score: 2 },
      { label: '很快出現生活困難', score: 1 },
      { label: '幾乎立刻無法負擔生活', score: 0 },
    ],
  },
  {
    id: 2,
    question: '若現在沒有收入，家庭儲蓄可支撐：',
    options: [
      { label: '超過 3 個月生活費', score: 3 },
      { label: '1–3 個月', score: 2 },
      { label: '不到 1 個月', score: 1 },
      { label: '幾乎沒有儲蓄', score: 0 },
    ],
  },
  {
    id: 3,
    question: '目前家庭的債務狀況是：',
    options: [
      { label: '幾乎無債，或完全可掌控', score: 3 },
      { label: '有債務但可正常繳款', score: 2 },
      { label: '債務常影響生活安排', score: 1 },
      { label: '債務造成高度壓力或逾期', score: 0 },
    ],
  },
  {
    id: 4,
    question: '面對疾病、意外或重大風險時：',
    options: [
      { label: '有足夠保險或安排，較安心', score: 3 },
      { label: '有基本保障，但仍擔心', score: 2 },
      { label: '只有健保', score: 1 },
      { label: '幾乎沒有任何準備', score: 0 },
    ],
  },
];

type ResultLevel = 'high' | 'medium' | 'low';

interface ResultData {
  level: ResultLevel;
  label: string;
  description: string;
  emoji: string;
  gradientFrom: string;
  gradientTo: string;
  textColor: string;
  badgeColor: string;
}

function getResult(score: number): ResultData {
  if (score >= 9) {
    return {
      level: 'high',
      label: '高財務韌性',
      description: '家庭具有良好的應變能力，面對突發事件時較能維持穩定。建議持續維持，並思考長期的財富規劃。',
      emoji: '🌟',
      gradientFrom: '#E8F9F0',
      gradientTo: '#C6F0D8',
      textColor: '#1A7A4A',
      badgeColor: '#D1F5E3',
    };
  } else if (score >= 5) {
    return {
      level: 'medium',
      label: '中等財務韌性',
      description: '家庭基本能維持運作，但在突發事件下可能仍會感到壓力。可以從儲蓄或保障著手，逐步提升韌性。',
      emoji: '💪',
      gradientFrom: '#FFF8E8',
      gradientTo: '#FFE9B0',
      textColor: '#8A6200',
      badgeColor: '#FFF0C8',
    };
  } else {
    return {
      level: 'low',
      label: '較低財務韌性',
      description: '家庭在面對突發事件時可能較容易出現經濟壓力。現在開始了解並調整，是最好的第一步。',
      emoji: '🌱',
      gradientFrom: '#FFF0EE',
      gradientTo: '#FFD8D2',
      textColor: '#C0392B',
      badgeColor: '#FFE4E0',
    };
  }
}

export default function FinancialResilienceQuiz() {
  const [stage, setStage] = useState<'landing' | 'questionnaire' | 'result'>('landing');
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedScore, setSelectedScore] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResultData | null>(null);

  const handleStartClick = () => {
    setCurrentIndex(0);
    setSelectedScore(null);
    setStage('questionnaire');
  };

  const handleOptionClick = (score: number) => {
    if (selectedScore !== null) return;

    setSelectedScore(score);
    const newAnswers = [...answers];
    newAnswers[currentIndex] = score;
    setAnswers(newAnswers);

    const isLast = currentIndex === questions.length - 1;
    if (isLast) {
      const totalScore = newAnswers.reduce((sum, s) => sum + (s ?? 0), 0);
      const resultData = getResult(totalScore);
      setIsLoading(true);
      setTimeout(() => {
        const timestamp = new Date().toISOString();
        console.log({ timestamp, result: resultData.level, totalScore });
        setResult(resultData);
        setStage('result');
        setIsLoading(false);
      }, 800);
    } else {
      setTimeout(() => {
        setCurrentIndex((prev) => prev + 1);
        setSelectedScore(null);
      }, 500);
    }
  };

  const handleBack = () => {
    if (currentIndex === 0) {
      handleReset();
    } else {
      setCurrentIndex((prev) => prev - 1);
      setSelectedScore(null);
    }
  };

  const handleReset = () => {
    setStage('landing');
    setAnswers(new Array(questions.length).fill(null));
    setCurrentIndex(0);
    setSelectedScore(null);
    setResult(null);
  };

  // Landing Stage
  if (stage === 'landing') {
    return (
      <main
        className="min-h-screen flex items-center justify-center px-5 py-12"
        style={{ background: 'linear-gradient(160deg, #FFF0E8 0%, #FFF8F4 55%, #FFFFFF 100%)' }}
      >
        <div className="w-full max-w-sm">
          {/* 標籤列 */}
          <div className="flex flex-wrap gap-2 mb-7">
            {['快速體驗', '約 30 秒', '測試你的財務韌性'].map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
                style={{ background: '#FFE8DC', color: '#C05830' }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* 主標題 */}
          <h1 className="text-3xl font-bold leading-tight mb-1" style={{ color: '#1A1A1A' }}>
            用 4 題，快速了解
          </h1>
          <h2 className="text-3xl font-bold leading-tight mb-7" style={{ color: '#F47B52' }}>
            你現在的財務韌性狀態
          </h2>

          {/* 說明文字 */}
          <p className="text-sm mb-5 leading-relaxed" style={{ color: '#6B6B6B' }}>
            整理現在的生活，是穩定、吃力，還是需要多留意。
          </p>

          {/* 特點列表 */}
          <div className="space-y-2.5 mb-8">
            {[
              '只需簡單點選，操作簡單',
              '沒有對錯，每種狀況都值得正視',
              '測完立即取得結果，快速了解自我財務韌性',
            ].map((text, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <span
                  className="w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: '#F47B52' }}
                >
                  ✓
                </span>
                <span className="text-sm" style={{ color: '#444444' }}>{text}</span>
              </div>
            ))}
          </div>

          {/* CTA 按鈕 */}
          <button
            onClick={handleStartClick}
            className="w-full py-4 rounded-2xl text-white font-semibold text-base shadow-md active:scale-95 transition-transform duration-150"
            style={{ background: 'linear-gradient(135deg, #F47B52 0%, #F4A56A 100%)' }}
          >
            確認你的財務韌性
          </button>
          <p className="mt-3 text-center text-xs" style={{ color: '#AAAAAA' }}>
            你不需要立刻改變什麼，先把現在的狀況看清楚就好。
          </p>
        </div>
      </main>
    );
  }

  // Questionnaire Stage
  if (stage === 'questionnaire') {
    const q = questions[currentIndex];
    const progress = (currentIndex / questions.length) * 100;

    return (
      <main
        className="min-h-screen flex items-center justify-center px-5 py-10"
        style={{ background: 'linear-gradient(160deg, #FFF0E8 0%, #FFF8F4 55%, #FFFFFF 100%)' }}
      >
        <div className="w-full max-w-sm">
          {/* 進度列 */}
          <div className="mb-6">
            <div className="flex justify-between text-xs mb-2" style={{ color: '#888888' }}>
              <span>第 {currentIndex + 1} 題，共 {questions.length} 題</span>
              <span>{currentIndex} / {questions.length} 完成</span>
            </div>
            <div className="w-full rounded-full h-2" style={{ background: '#F0E0D8' }}>
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #F47B52, #F4A56A)',
                }}
              />
            </div>
          </div>

          {/* 題目卡片 */}
          <div
            className="rounded-2xl p-6 mb-4 shadow-sm"
            style={{ background: '#FFFFFF', border: '1px solid #F5E8E0' }}
          >
            <h3 className="text-base font-semibold mb-5 leading-snug" style={{ color: '#1A1A1A' }}>
              {q.question}
            </h3>
            <div className="space-y-3">
              {q.options.map((option, oIndex) => {
                const storedAnswer = answers[currentIndex];
                const justClicked = selectedScore === option.score;
                const isSelected = justClicked || (selectedScore === null && storedAnswer === option.score);
                const isLocked = selectedScore !== null;
                return (
                  <button
                    key={oIndex}
                    onClick={() => handleOptionClick(option.score)}
                    disabled={isLocked}
                    className="w-full p-3.5 text-left rounded-xl border-2 transition-all duration-200"
                    style={{
                      borderColor: isSelected ? '#F47B52' : '#F0E0D8',
                      background: isSelected ? '#FFF0E8' : isLocked ? '#FAFAFA' : '#FFFFFF',
                      opacity: isLocked && !isSelected ? 0.45 : 1,
                      cursor: isLocked ? (isSelected ? 'default' : 'not-allowed') : 'pointer',
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-5 h-5 rounded-full border-2 flex-shrink-0 mt-0.5 transition-all flex items-center justify-center"
                        style={{
                          borderColor: isSelected ? '#F47B52' : '#D0C0B8',
                          background: isSelected ? '#F47B52' : '#FFFFFF',
                        }}
                      >
                        {isSelected && (
                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                            <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </div>
                      <span className="text-sm font-medium leading-snug" style={{ color: isSelected ? '#C05830' : '#333333' }}>
                        {option.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 計算中提示 */}
          {isLoading && (
            <div className="flex items-center justify-center gap-2 my-4" style={{ color: '#F47B52' }}>
              <Spinner className="w-4 h-4" />
              <span className="text-sm font-medium">計算中...</span>
            </div>
          )}

          {/* 上一題 / 返回首頁 */}
          <button
            onClick={handleBack}
            disabled={isLoading}
            className="w-full py-3 rounded-xl text-sm font-medium border-2 transition-all duration-150 active:scale-95"
            style={{
              borderColor: '#F0D8CC',
              color: '#888888',
              background: 'transparent',
              opacity: isLoading ? 0.5 : 1,
            }}
          >
            {currentIndex === 0 ? '返回首頁' : '上一題'}
          </button>
        </div>
      </main>
    );
  }

  // Result Stage
  if (stage === 'result' && result) {
    return (
      <main
        className="min-h-screen flex items-center justify-center px-5 py-12"
        style={{ background: 'linear-gradient(160deg, #FFF0E8 0%, #FFF8F4 55%, #FFFFFF 100%)' }}
      >
        <div className="w-full max-w-sm">
          {/* 頁首標題 */}
          <p className="text-xs font-medium mb-4 text-center" style={{ color: '#F47B52', letterSpacing: '0.05em' }}>
            你的財務韌性結果
          </p>

          {/* 結果卡片 */}
          <div
            className="rounded-2xl p-7 mb-5 text-center"
            style={{ background: `linear-gradient(135deg, ${result.gradientFrom}, ${result.gradientTo})` }}
          >
            <div className="text-5xl mb-3">{result.emoji}</div>
            <div className="text-2xl font-bold mb-3" style={{ color: result.textColor }}>
              {result.label}
            </div>
            <p className="text-sm leading-relaxed" style={{ color: result.textColor }}>
              {result.description}
            </p>
          </div>

          {/* 邀請文字 */}
          <div
            className="rounded-xl px-5 py-4 mb-5 text-center"
            style={{ background: 'linear-gradient(135deg, #FFF0E8, #FFE4D4)', border: '1.5px solid #F4C4A8' }}
          >
            <p className="text-base font-bold leading-snug" style={{ color: '#C05830' }}>
              邀請大家一起來關注自己的財務韌性
            </p>
          </div>

          {/* Logo 按鈕（含說明文字） */}
          <div className="mb-5">
            <button
              onClick={() => window.open('https://www.familyfinhealth.com/', '_blank')}
              className="w-full rounded-2xl overflow-hidden shadow-md active:scale-95 transition-transform duration-150"
              style={{ border: '1.5px solid #F4C4A8' }}
            >
              <Image
                src="/logo-housekeeper.png"
                alt="好理家在財務健檢網"
                width={600}
                height={160}
                className="w-full object-contain bg-white py-4 px-6"
              />
              <div
                className="w-full py-3 text-sm font-semibold text-center"
                style={{ background: 'linear-gradient(135deg, #F47B52, #F4A56A)', color: '#FFFFFF' }}
              >
                點我前往「好理家在」了解更多 →
              </div>
            </button>
          </div>

          {/* 重新檢測 */}
          <button
            onClick={handleReset}
            className="w-full py-3 rounded-xl text-sm font-medium border-2 transition-all duration-150 active:scale-95"
            style={{ borderColor: '#F0D8CC', color: '#888888', background: 'transparent' }}
          >
            重新檢測
          </button>
        </div>
      </main>
    );
  }

  return null;
}

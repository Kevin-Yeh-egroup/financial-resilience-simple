'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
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
  color: string;
  bgColor: string;
}

function getResult(score: number): ResultData {
  if (score >= 9) {
    return {
      level: 'high',
      label: '高財務韌性',
      description: '家庭具有良好的應變能力，面對突發事件時較能維持穩定。',
      color: 'text-green-700',
      bgColor: 'bg-green-100',
    };
  } else if (score >= 5) {
    return {
      level: 'medium',
      label: '中等財務韌性',
      description: '家庭基本能維持運作，但在突發事件下可能仍會感到壓力。',
      color: 'text-yellow-700',
      bgColor: 'bg-yellow-100',
    };
  } else {
    return {
      level: 'low',
      label: '較低財務韌性',
      description: '家庭在面對突發事件時可能較容易出現經濟壓力。',
      color: 'text-red-700',
      bgColor: 'bg-red-100',
    };
  }
}

export default function FinancialResilienceQuiz() {
  const [stage, setStage] = useState<'landing' | 'questionnaire' | 'result'>('landing');
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResultData | null>(null);
  const questionnaireRef = useRef<HTMLDivElement>(null);

  const handleStartClick = () => {
    setStage('questionnaire');
    setTimeout(() => {
      questionnaireRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  };

  const handleAnswerSelect = (questionIndex: number, score: number) => {
    const newAnswers = [...answers];
    newAnswers[questionIndex] = score;
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    const totalScore = answers.reduce((sum, score) => sum + (score ?? 0), 0);
    const resultData = getResult(totalScore);

    setIsLoading(true);

    // Simulate calculation delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Record data for live statistics
    const timestamp = new Date().toISOString();
    console.log({
      timestamp,
      result: resultData.level,
      totalScore,
    });

    setResult(resultData);
    setStage('result');
    setIsLoading(false);
  };

  const handleReset = () => {
    setStage('landing');
    setAnswers(new Array(questions.length).fill(null));
    setResult(null);
  };

  const isFormComplete = answers.every((answer) => answer !== null);

  // Landing Stage
  if (stage === 'landing') {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-50 to-white px-4">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">30秒財務韌性檢測</h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            一起快速檢視家庭面對突發狀況時的準備程度
            <br />
            <span className="text-base">完成只需 30 秒</span>
          </p>
          <Button onClick={handleStartClick} size="lg" className="w-full bg-blue-600 hover:bg-blue-700 text-white">
            開始檢測
          </Button>
        </div>
      </main>
    );
  }

  // Questionnaire Stage
  if (stage === 'questionnaire') {
    return (
      <main className="min-h-screen bg-white px-4 py-8" ref={questionnaireRef}>
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">財務韌性檢測</h2>
            <p className="text-sm text-gray-500">
              已回答 {answers.filter((a) => a !== null).length} / {questions.length} 題
            </p>
          </div>

          <div className="space-y-8">
            {questions.map((q, qIndex) => (
              <Card key={q.id} className="p-6 border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">{q.question}</h3>
                <div className="space-y-3">
                  {q.options.map((option, oIndex) => (
                    <button
                      key={oIndex}
                      onClick={() => handleAnswerSelect(qIndex, option.score)}
                      className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                        answers[qIndex] === option.score
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex-shrink-0 mt-1 ${
                            answers[qIndex] === option.score
                              ? 'border-blue-500 bg-blue-500'
                              : 'border-gray-300 bg-white'
                          }`}
                        />
                        <span className="text-gray-800 font-medium">{option.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-8 flex gap-3">
            <Button
              onClick={handleStartClick}
              variant="outline"
              className="flex-1 border-gray-300"
            >
              返回
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={!isFormComplete || isLoading}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <Spinner className="w-4 h-4" />
                  計算中...
                </span>
              ) : (
                '查看結果'
              )}
            </Button>
          </div>
        </div>
      </main>
    );
  }

  // Result Stage
  if (stage === 'result' && result) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-50 to-white px-4 py-8">
        <div className="text-center max-w-md">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">你的財務韌性結果</h1>

          <div className={`${result.bgColor} rounded-2xl p-8 mb-6`}>
            <div className={`text-5xl font-bold ${result.color} mb-3`}>{result.label}</div>
            <p className={`text-lg ${result.color}`}>{result.description}</p>
          </div>

          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <p className="text-gray-700 text-sm leading-relaxed">
              了解更多家庭財務韌性資訊
              <br />
              <span className="font-semibold">請至「好理家在」</span>
            </p>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => window.open('https://example.com/financial-analysis', '_blank')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white"
            >
              前往完整財務韌性分析
            </Button>
            <Button
              onClick={handleReset}
              variant="outline"
              className="w-full border-gray-300"
            >
              重新檢測
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return null;
}

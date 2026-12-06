'use client';

import { useEffect, useRef } from 'react';
import type { Answer, QuizQuestion } from '../../data/question-bank';
import { trackSprintEvent } from './sprint-analytics';

const email = 'thabka99@gmail.com';
const subject = '[ONTHIDAUTHAU-30] Quan tâm gói ôn 30 ngày';
const body = 'Mình muốn nhận email nếu gói ôn thi đấu thầu 30 ngày mở đăng ký. Mình hiểu mức giá dự kiến là 79.000đ và đây chưa phải đơn mua.';
const signupLink = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

export function StudySprint({ exam, answers, score }: {
  exam: QuizQuestion[];
  answers: Record<number, Answer>;
  score: number;
}) {
  const result = useRef<HTMLHeadingElement>(null);
  const viewed = useRef(false);
  const clicked = useRef(false);
  const missed = exam.flatMap((question, index) =>
    answers[question.id] && answers[question.id] !== question.answer ? [index + 1] : []
  );
  const unanswered = exam.length - Object.keys(answers).length;
  const suggested = missed.slice(0, 3);

  useEffect(() => {
    if (viewed.current) return;
    viewed.current = true;
    result.current?.focus();
    trackSprintEvent('sprint_result_view');
  }, []);

  return (
    <>
      <h2 className="examResult" ref={result} tabIndex={-1}>{score}/{exam.length} câu đúng</h2>
      <section className="studySprint" aria-labelledby="study-sprint-title">
        <p className="studySprintLabel">GỢI Ý ÔN TIẾP</p>
        <h3 id="study-sprint-title">Buổi ôn tới nên bắt đầu từ đâu?</h3>
        {suggested.length > 0 ? (
          <>
            <p>Bạn trả lời sai {missed.length} câu{unanswered > 0 ? ` và bỏ trống ${unanswered} câu` : ''}. Hãy xem lại các câu dưới đây trước, rồi tự trả lời lại mà không nhìn đáp án.</p>
            <ul className="studySprintQuestions" aria-label="Câu nên ôn lại">
              {suggested.map((number) => (
                <li key={number}><a href={`#exam-question-${number}`}>Câu {number}</a></li>
              ))}
            </ul>
          </>
        ) : unanswered > 0 ? (
          <p>Bạn còn {unanswered} câu bỏ trống. Hãy thử làm đủ một đề để biết mình cần ôn lại phần nào.</p>
        ) : (
          <p>Bạn làm đúng cả đề này. Hãy thử một đề ngẫu nhiên mới để kiểm tra xem mình có giữ được kết quả không.</p>
        )}
        <div className="studySprintOffer">
          <h4>Gói ôn 30 ngày · dự kiến 79.000đ</h4>
          <p>Ôn lại câu sai, xem giải thích và học theo lịch đến ngày thi. Đề thi thử vẫn miễn phí.</p>
          <a className="studySprintLink" href={signupLink} onClick={() => {
            if (clicked.current) return;
            clicked.current = true;
            trackSprintEvent('sprint_interest_click');
          }}>Nhận thông báo khi mở gói</a>
          <p className="studySprintNote">Nút sẽ mở ứng dụng email. Hãy bấm Gửi để đăng ký nhận thông báo, không cần thanh toán. Email của bạn chỉ dùng để báo khi gói mở.</p>
          <details className="studySprintNote">
            <summary>Không mở được ứng dụng email?</summary>
            <p>Gửi tới <a href={signupLink}>{email}</a> với tiêu đề <strong>{subject}</strong>.</p>
          </details>
        </div>
      </section>
    </>
  );
}

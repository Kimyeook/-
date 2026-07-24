export interface TypingItem {
  id: string;
  title?: string;
  text: string;
}

export const TYPING_DATA = {
  ko: {
    short: [
      { id: 'ks-1', text: '가는 말이 고와야 오는 말이 곱다.' },
      { id: 'ks-2', text: '티끌 모아 태산이다.' },
      { id: 'ks-3', text: '세 살 버릇 여든까지 간다.' },
      { id: 'ks-4', text: '백지장도 맞들면 낫다.' },
      { id: 'ks-5', text: '시작이 반이다.' },
      { id: 'ks-6', text: '늦었다고 생각할 때가 가장 빠르다.' },
      { id: 'ks-7', text: '실패는 성공의 어머니이다.' },
      { id: 'ks-8', text: '호랑이도 제 말 하면 온다.' },
      { id: 'ks-9', text: '공든 탑이 무너지랴.' },
      { id: 'ks-10', text: '웃는 얼굴에 침 못 뱉는다.' },
      { id: 'ks-11', text: '고생 끝에 낙이 온다.' },
      { id: 'ks-12', text: '천 리 길도 한 걸음부터 시작한다.' },
      { id: 'ks-13', text: '뜻이 있는 곳에 길이 있다.' },
      { id: 'ks-14', text: '돌다리도 두들겨 보고 건너라.' },
      { id: 'ks-15', text: '말 한마디로 천 냥 빚을 갚는다.' },
      { id: 'ks-16', text: '우물을 파도 한 우물을 파라.' },
      { id: 'ks-17', text: '아는 것이 힘이다.' },
      { id: 'ks-18', text: '꿈을 크게 가져라, 깨어져도 그 조각이 크다.' },
      { id: 'ks-19', text: '오늘 할 일을 내일로 미루지 마라.' },
      { id: 'ks-20', text: '함께라면 어떤 어려운 일도 해낼 수 있다.' }
    ],
    long: [
      {
        id: 'kl-1',
        title: '메밀꽃 필 무렵 - 이효석',
        text: '여름 장이란 애시당초에 글러서 해는 아직 중천에 있건만 장판은 벌써 쓸쓸하고 더운 햇발이 벌레처럼 달아오르게 한다. 장돌뱅이 타관 사람들의 모습이 곳곳에서 눈에 띈다.'
      },
      {
        id: 'kl-2',
        title: '소나기 - 황순원',
        text: '소년은 개울가에서 소녀를 보자 곧 윤초시네 증손녀딸이라는 걸 알 수 있었다. 소녀는 개울물에 손을 씻고 있었고 개울가에 앉아 물장구를 치고 있었다.'
      },
      {
        id: 'kl-3',
        title: '별 헤는 밤 - 윤동주',
        text: '계절이 지나가는 하늘에는 가을로 가득 차 있습니다. 나는 아무 걱정도 없이 가을 속의 별들을 다 헤일 듯합니다. 가슴 속에 하나 둘 새겨지는 별을 이제 다 못 헤는 것은 쉬이 아침이 오는 까닭입니다.'
      },
      {
        id: 'kl-4',
        title: '어린 왕자 - 생텍쥐페리',
        text: '가장 중요한 것은 눈에 보이지 않아. 마음으로 보아야만 잘 볼 수 있어. 네 장미꽃을 그토록 소중하게 만든 건 네가 그것을 위해 소비한 시간 때문이야.'
      },
      {
        id: 'kl-5',
        title: '동백꽃 - 김유정',
        text: '오늘도 또 우리 수탉이 콕콕 쪼이었다. 내가 점심을 먹고 나무하러 갈 때까지는 가만히 있더니만, 알지도 못하는 소리를 지르며 기세등등하게 덤벼든다.'
      }
    ],
    words: [
      '행복', '사랑', '꿈', '희망', '가족', '샤니맘', '타자타자', '한글', '무지개',
      '하늘', '바다', '구름', '햇살', '바람', '꽃길', '우정', '마음', '열정',
      '도전', '성공', '지혜', '미소', '초록', '감사', '평화', '자연', '별빛',
      '달빛', '용기', '인내', '배움', '창의', '아침', '저녁', '단비', '웃음'
    ]
  },
  en: {
    short: [
      { id: 'es-1', text: "print('Hello, World!')" },
      { id: 'es-2', text: 'for i in range(10):' },
      { id: 'es-3', text: 'def typing_game():' },
      { id: 'es-4', text: 'import random, time' },
      { id: 'es-5', text: 'if score > 100:' },
      { id: 'es-6', text: 'while True:' },
      { id: 'es-7', text: 'const items = [1, 2, 3];' },
      { id: 'es-8', text: 'Practice makes perfect.' },
      { id: 'es-9', text: 'Actions speak louder than words.' },
      { id: 'es-10', text: 'Where there is a will, there is a way.' },
      { id: 'es-11', text: 'Every cloud has a silver lining.' },
      { id: 'es-12', text: 'Knowledge is power.' },
      { id: 'es-13', text: 'Better late than never.' },
      { id: 'es-14', text: 'Stay hungry, stay foolish.' },
      { id: 'es-15', text: 'Simplicity is the soul of efficiency.' }
    ],
    long: [
      {
        id: 'el-1',
        title: 'Python Philosophy',
        text: "Python is an interpreted, high-level and general-purpose programming language. Python's design philosophy emphasizes code readability and simplicity."
      },
      {
        id: 'el-2',
        title: 'Steve Jobs Quote',
        text: 'Your time is limited, so do not waste it living someone else life. Do not be trapped by dogma which is living with the results of other people thinking.'
      },
      {
        id: 'el-3',
        title: 'The Great Gatsby',
        text: 'In my younger and more vulnerable years my father gave me some advice that I have been turning over in my mind ever since.'
      },
      {
        id: 'el-4',
        title: 'Clean Code Principle',
        text: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.'
      }
    ],
    words: [
      'react', 'python', 'javascript', 'typing', 'shani', 'keyboard', 'future', 'dream',
      'master', 'coding', 'script', 'function', 'variable', 'browser', 'speed', 'design',
      'simple', 'clean', 'modern', 'canvas', 'rainbow', 'flower', 'cloud', 'ocean',
      'sunshine', 'coffee', 'happy', 'awesome', 'bright', 'gentle', 'wonder', 'magic'
    ]
  }
};

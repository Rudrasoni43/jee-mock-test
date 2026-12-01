/**
 * ============================================================================
 * MATHEMATICS QUESTION BANK (200 Questions: 10 Chapters × 20 Questions each)
 * 10 JEE Main + 10 JEE Advanced per chapter
 * ============================================================================
 */
export const MATH_QUESTIONS = [
  // =========================================================================
  // CHAPTER 1: Quadratic Equations & Complex Numbers (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'MAT-QUA-M01',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $\\alpha$ and $\\beta$ are the roots of $x^2 - 3x + 5 = 0$, what is the value of $\\alpha^3 + \\beta^3$?',
    options: ['$-18$', '$18$', '$27$', '$-9$'],
    correctAnswer: 0,
    solution:
      'From Vieta’s formulas, $\\alpha + \\beta = 3$ and $\\alpha\\beta = 5$. Thus $\\alpha^3 + \\beta^3 = (\\alpha + \\beta)^3 - 3\\alpha\\beta(\\alpha + \\beta) = 27 - 45 = -18$.',
  },
  {
    id: 'MAT-QUA-M02',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $z = \\dfrac{1 + 2i}{1 - i}$, find the value of $2|z|^2$.',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      '$|z|^2 = \\frac{|1 + 2i|^2}{|1 - i|^2} = \\frac{1 + 4}{1 + 1} = \\frac{5}{2}$, so $2|z|^2 = 5$.',
  },
  {
    id: 'MAT-QUA-M03',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'For what value of $k$ does the quadratic equation $x^2 - (k + 1)x + k = 0$ have equal roots?',
    options: ['$1$', '$0$', '$-1$', '$2$'],
    correctAnswer: 0,
    solution:
      'Discriminant $D = (k+1)^2 - 4k = (k-1)^2 = 0 \\implies k = 1$.',
  },
  {
    id: 'MAT-QUA-M04',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'If $\\omega$ is a non-real cube root of unity, find the value of $(1 - \\omega + \\omega^2)^6 + (1 + \\omega - \\omega^2)^6$.',
    correctAnswer: 128,
    tolerance: 0,
    solution:
      'Using $1 + \\omega + \\omega^2 = 0$: $(1 - \\omega + \\omega^2)^6 = (-2\\omega)^6 = 64$ and $(1 + \\omega - \\omega^2)^6 = (-2\\omega^2)^6 = 64$, so sum $= 128$.',
  },
  {
    id: 'MAT-QUA-M05',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the principal argument $\\text{Arg}(z)$ of $z = -1 - i\\sqrt{3}$ in $(-\\pi, \\pi]$?',
    options: ['$-\\dfrac{2\\pi}{3}$', '$\\dfrac{2\\pi}{3}$', '$-\\dfrac{\\pi}{3}$', '$\\dfrac{4\\pi}{3}$'],
    correctAnswer: 0,
    solution:
      '$z$ lies in the third quadrant with $\\tan\\alpha = \\sqrt{3} \\implies \\alpha = \\pi/3$. Thus $\\text{Arg}(z) = -(\\pi - \\pi/3) = -\\frac{2\\pi}{3}$.',
  },
  {
    id: 'MAT-QUA-M06',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Find the number of real solutions of the equation $|x|^2 - 5|x| + 6 = 0$.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$(|x| - 2)(|x| - 3) = 0 \\implies |x| = 2$ or $3 \\implies x \\in \\{\\pm 2, \\pm 3\\}$, giving $4$ real solutions.',
  },
  {
    id: 'MAT-QUA-M07',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $x^2 + ax + 12 = 0$ and $x^2 + bx + 15 = 0$ have a common positive root and $a + b = -15$, what is the common root?',
    options: ['$3$', '$4$', '$5$', '$2$'],
    correctAnswer: 0,
    solution:
      'Let $r$ be the common root. Subtracting equations: $(a - b)r - 3 = 0$. Also checking factors of $12$ and $15$: common positive divisor is $3$. At $r = 3$: $9 + 3a + 12 = 0 \\implies a = -7$, and $9 + 3b + 15 = 0 \\implies b = -8$, giving $a + b = -15$.',
  },
  {
    id: 'MAT-QUA-M08',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'The locus of complex number $z$ satisfying $|z - 2i| = |z + 2|$ in the Argand plane is:',
    options: [
      'The straight line $x + y = 0$',
      'The straight line $x - y = 0$',
      'A circle of radius $2$',
      'The imaginary axis',
    ],
    correctAnswer: 0,
    solution:
      'Perpendicular bisector of $(0, 2)$ and $(-2, 0)$: $x^2 + (y-2)^2 = (x+2)^2 + y^2 \\implies -4y + 4 = 4x + 4 \\implies x + y = 0$.',
  },
  {
    id: 'MAT-QUA-M09',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Find the least positive integer $n$ such that $\\left(\\dfrac{1 + i}{1 - i}\\right)^n = 1$.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$\\frac{1 + i}{1 - i} = \\frac{(1 + i)^2}{2} = i$. Least positive integer $n$ with $i^n = 1$ is $n = 4$.',
  },
  {
    id: 'MAT-QUA-M10',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $a, b, c \\in \\mathbb{R}$ and $1 + 2i$ is a root of $x^2 + px + q = 0$ ($p, q \\in \\mathbb{R}$), what is the value of $p + q$?',
    options: ['$3$', '$7$', '$-3$', '$5$'],
    correctAnswer: 0,
    solution:
      'Complex roots of real quadratics occur in conjugate pairs, so roots are $1 \\pm 2i$. Sum $= -p = 2 \\implies p = -2$; product $= q = 1 + 4 = 5$. Thus $p + q = 3$.',
  },
  {
    id: 'MAT-QUA-A01',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book / JEE Adv Style',
    question:
      'Let $z$ be a complex number satisfying $|z - 3 - 4i| \\le 2$. Find the maximum possible value of $|z|$.',
    correctAnswer: 7,
    tolerance: 0,
    solution:
      '$|z| \\le |z - (3 + 4i)| + |3 + 4i| \\le 2 + 5 = 7$.',
  },
  {
    id: 'MAT-QUA-A02',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If $\\alpha, \\beta$ are the roots of $x^2 - x + 1 = 0$, what is the value of $\\alpha^{2025} + \\beta^{2025}$?',
    options: ['$-2$', '$2$', '$1$', '$-1$'],
    correctAnswer: 0,
    solution:
      'Roots are $-\\omega$ and $-\\omega^2$, which satisfy $z^3 = -1$. Since $2025 = 3 \\times 675$ (odd multiple of $3$), $\\alpha^{2025} = (-1)^{675} = -1$ and $\\beta^{2025} = -1$, so sum $= -2$.',
  },
  {
    id: 'MAT-QUA-A03',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'Black Book Style',
    question:
      'Let $f(x) = x^2 + ax + b$ ($a, b \\in \\mathbb{R}$) have both roots real and strictly greater than $1$. Which conditions must necessarily hold?',
    options: [
      '$a^2 - 4b \\ge 0$',
      '$f(1) = 1 + a + b > 0$',
      '$-a/2 > 1$ (i.e., $a < -2$)',
      '$b > 1$',
    ],
    correctAnswer: [0, 1, 2, 3],
    solution:
      'Location of roots $> 1$ requires $D \\ge 0$, $f(1) > 0$, and vertex $-a/2 > 1$. Moreover, since $\\alpha, \\beta > 1$, their product $b = \\alpha\\beta > 1$. All four hold.',
  },
  {
    id: 'MAT-QUA-A04',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If $z_1, z_2, z_3$ are the vertices of an equilateral triangle inscribed in the circle $|z| = 2$ and $z_1 = 1 + i\\sqrt{3}$, find $|z_1 + z_2 + z_3|$.',
    correctAnswer: 0,
    tolerance: 0,
    solution:
      'For an equilateral triangle inscribed in $|z| = 2$, the centroid coincides with the circumcentre ($0$), so $\\frac{z_1 + z_2 + z_3}{3} = 0 \\implies |z_1 + z_2 + z_3| = 0$.',
  },
  {
    id: 'MAT-QUA-A05',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'For real $x$, what is the set of all values taken by the rational expression $y = \\dfrac{x^2 + x + 1}{x^2 - x + 1}$?',
    options: [
      '$\\left[\\dfrac{1}{3},\\ 3\\right]$',
      '$\\left[-3,\\ 3\\right]$',
      '$\\left[0,\\ 3\\right]$',
      '$(-\\infty, 1/3] \\cup [3, \\infty)$',
    ],
    correctAnswer: 0,
    solution:
      'Rearranging: $(y - 1)x^2 - (y + 1)x + (y - 1) = 0$. Real $x$ requires $D = (y+1)^2 - 4(y-1)^2 \\ge 0 \\implies (3y - 1)(y - 3) \\le 0 \\implies y \\in [1/3, 3]$.',
  },
  {
    id: 'MAT-QUA-A06',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Find the least positive integer $k$ for which the quadratic expression $(k - 2)x^2 + 8x + (k + 4) > 0$ holds for all $x \\in \\mathbb{R}$.',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      'Requires $k - 2 > 0$ ($k > 2$) and $D < 0 \\implies 64 - 4(k - 2)(k + 4) < 0 \\implies k^2 + 2k - 24 > 0 \\implies (k+6)(k-4) > 0 \\implies k > 4$. Least integer is $k = 5$.',
  },
  {
    id: 'MAT-QUA-A07',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If $|z_1| = 1, |z_2| = 2, |z_3| = 3$ and $|9z_1 z_2 + 4z_1 z_3 + z_2 z_3| = 12$, what is the value of $|z_1 + z_2 + z_3|$?',
    options: ['$2$', '$3$', '$6$', '$12$'],
    correctAnswer: 0,
    solution:
      'Notice $z_1\\bar{z}_1 = 1, z_2\\bar{z}_2 = 4, z_3\\bar{z}_3 = 9$. Factoring $|z_1 z_2 z_3|$: $|9z_1 z_2 + 4z_1 z_3 + z_2 z_3| = |z_1 z_2 z_3|\\left|\\frac{9}{z_3} + \\frac{4}{z_2} + \\frac{1}{z_1}\\right| = 6|\\bar{z}_3 + \\bar{z}_2 + \\bar{z}_1| = 6|z_1 + z_2 + z_3| = 12 \\implies |z_1 + z_2 + z_3| = 2$.',
  },
  {
    id: 'MAT-QUA-A08',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'If $z^2 + z + 1 = 0$, evaluate $\\displaystyle \\sum_{n=1}^{6} \\left(z^n + \\frac{1}{z^n}\\right)^2$.',
    correctAnswer: 12,
    tolerance: 0,
    solution:
      '$z$ is $\\omega$ or $\\omega^2$. For $n$ not divisible by $3$ ($n = 1, 2, 4, 5$), $z^n + z^{-n} = -1 \\implies (-1)^2 = 1$. For $n = 3, 6$, $z^n + z^{-n} = 2 \\implies 2^2 = 4$. Total $= 4(1) + 2(4) = 12$.',
  },
  {
    id: 'MAT-QUA-A09',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If $a, b, c$ are distinct positive real numbers and the equations $ax^2 + 2bx + c = 0$ and $dx^2 + 2ex + f = 0$ have a common root, where $a, b, c$ are in G.P., then which statements are true?',
    options: [
      '$b^2 = ac$',
      'The common root of $ax^2 + 2bx + c = 0$ is real and repeated, equal to $-b/a$',
      '$-\\sqrt{c/a}$ is a root of $dx^2 + 2ex + f = 0$',
      '$d, e, f$ must necessarily be in G.P.',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Since $a, b, c$ are in G.P., $b^2 = ac$, so $ax^2 + 2bx + c = (\\sqrt{a}x + \\sqrt{c})^2 = 0$ has repeated root $x = -\\sqrt{c/a} = -b/a$. Substituting into the second quadratic gives $d(c/a) - 2e\\sqrt{c/a} + f = 0$, which does not force $d,e,f$ to be in G.P.',
  },
  {
    id: 'MAT-QUA-A10',
    subject: 'Mathematics',
    chapter: 'Quadratic Equations & Complex Numbers',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each complex-plane condition in Column I with the geometric locus of $z$ in Column II.',
    matrixRows: [
      'A. $\\arg\\left(\\dfrac{z - 1}{z + 1}\\right) = \\dfrac{\\pi}{2}$',
      'B. $|z - 1| + |z + 1| = 4$',
      'C. $|z - 1| = |z + 1|$',
      'D. $|z - 2i| = 3$',
    ],
    matrixCols: [
      'p. Semicircle',
      'q. Ellipse',
      'r. Straight line (imaginary axis)',
      's. Circle of radius $3$',
    ],
    correctAnswer: {
      A: ['p'],
      B: ['q'],
      C: ['r'],
      D: ['s'],
    },
    solution:
      '- **A**: Subtends $\\pi/2$ on one side of $[-1, 1]$ $\\to$ semicircle (**p**).\n- **B**: Sum of distances to foci $\\pm 1$ is constant ($4 > 2$) $\\to$ ellipse (**q**).\n- **C**: Perpendicular bisector of $\\pm 1$ $\\to$ imaginary axis (**r**).\n- **D**: Circle centred at $2i$ of radius $3$ (**s**).',
  },

  // =========================================================================
  // CHAPTER 2: Sequences, Series & Binomial Theorem (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'MAT-SEQ-M01',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Find the coefficient of $x^4$ in the expansion of $\\left(2x^2 - \\dfrac{1}{x}\\right)^5$.',
    correctAnswer: 80,
    tolerance: 0,
    solution:
      '$T_{r+1} = \\binom{5}{r}2^{5-r}(-1)^r x^{10-3r}$. Set $10 - 3r = 4 \\implies r = 2$, giving $\\binom{5}{2}2^3(-1)^2 = 80$.',
  },
  {
    id: 'MAT-SEQ-M02',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'The sum of the first $n$ terms of an A.P. is $S_n = 3n^2 + 5n$. What is its $10^{\\text{th}}$ term?',
    options: ['$62$', '$60$', '$65$', '$58$'],
    correctAnswer: 0,
    solution:
      '$a_n = S_n - S_{n-1} = 3(n^2 - (n-1)^2) + 5 = 6n + 2$. At $n = 10$, $a_{10} = 62$.',
  },
  {
    id: 'MAT-SEQ-M03',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'If the $3^{\\text{rd}}$ term of a G.P. is $4$, find the product of its first $5$ terms.',
    correctAnswer: 1024,
    tolerance: 0,
    solution:
      'Terms are $a/r^2, a/r, a, ar, ar^2$ where $a = T_3 = 4$. Product $= a^5 = 4^5 = 1024$.',
  },
  {
    id: 'MAT-SEQ-M04',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the term independent of $x$ in the expansion of $\\left(x + \\dfrac{1}{x}\\right)^{10}$?',
    options: ['$\\binom{10}{5} = 252$', '$210$', '$120$', '$45$'],
    correctAnswer: 0,
    solution:
      '$T_{r+1} = \\binom{10}{r}x^{10 - 2r}$. Setting $10 - 2r = 0 \\implies r = 5$, giving $\\binom{10}{5} = 252$.',
  },
  {
    id: 'MAT-SEQ-M05',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Find the sum of the infinite geometric series $3 + 1 + \\dfrac{1}{3} + \\dfrac{1}{9} + \\dots$, multiplied by $2$.',
    correctAnswer: 9,
    tolerance: 0,
    solution:
      '$S_\\infty = \\frac{a}{1 - r} = \\frac{3}{1 - 1/3} = \\frac{9}{2}$. Multiplying by $2$ gives $9$.',
  },
  {
    id: 'MAT-SEQ-M06',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'For positive real numbers $a, b, c$, what is the minimum possible value of $(a + b + c)\\left(\\dfrac{1}{a} + \\dfrac{1}{b} + \\dfrac{1}{c}\\right)$?',
    options: ['$9$', '$3$', '$6$', '$1$'],
    correctAnswer: 0,
    solution:
      'By Cauchy–Schwarz or AM-HM inequality, $(a+b+c)\\left(\\frac{1}{a}+\\frac{1}{b}+\\frac{1}{c}\\right) \\ge 3^2 = 9$ (attained when $a = b = c$).',
  },
  {
    id: 'MAT-SEQ-M07',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'What is the remainder when $5^{20}$ is divided by $24$?',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      '$5^{20} = (25)^{10} = (24 + 1)^{10} \\equiv 1^{10} \\equiv 1 \\pmod{24}$.',
  },
  {
    id: 'MAT-SEQ-M08',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $a, b, c$ are in H.P., then $\\dfrac{1}{a}, \\dfrac{1}{b}, \\dfrac{1}{c}$ are in A.P., and $b$ equals:',
    options: [
      '$\\dfrac{2ac}{a + c}$',
      '$\\dfrac{a + c}{2}$',
      '$\\sqrt{ac}$',
      '$\\dfrac{ac}{a + c}$',
    ],
    correctAnswer: 0,
    solution:
      'Harmonic mean of $a$ and $c$ is $b = \\frac{2ac}{a + c}$.',
  },
  {
    id: 'MAT-SEQ-M09',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate the binomial sum $\\displaystyle \\sum_{r=0}^{10} \\binom{10}{r} 2^r$, and find the units? No: evaluate $\\displaystyle \\sum_{r=0}^{5} \\binom{5}{r} 2^r$.',
    correctAnswer: 243,
    tolerance: 0,
    solution:
      'By binomial theorem, $\\sum_{r=0}^5 \\binom{5}{r} 2^r = (1 + 2)^5 = 3^5 = 243$.',
  },
  {
    id: 'MAT-SEQ-M10',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'The sum of the squares of the first $10$ natural numbers $\\displaystyle \\sum_{k=1}^{10} k^2$ is:',
    options: ['$385$', '$3025$', '$55$', '$365$'],
    correctAnswer: 0,
    solution:
      '$\\sum_{k=1}^n k^2 = \\frac{n(n+1)(2n+1)}{6} = \\frac{10 \\times 11 \\times 21}{6} = 385$.',
  },
  {
    id: 'MAT-SEQ-A01',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'Evaluate the infinite telescoping sum $S = \\displaystyle \\sum_{n=1}^{\\infty} \\dfrac{1}{n(n+1)(n+2)}$.',
    options: ['$1/4$', '$1/2$', '$1/6$', '$3/4$'],
    correctAnswer: 0,
    solution:
      '$\\frac{1}{n(n+1)(n+2)} = \\frac{1}{2}\\left(\\frac{1}{n(n+1)} - \\frac{1}{(n+1)(n+2)}\\right)$. Telescoping yields $S = \\frac{1}{2}\\left(\\frac{1}{2} - 0\\right) = \\frac{1}{4}$.',
  },
  {
    id: 'MAT-SEQ-A02',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book / JEE Adv Style',
    question:
      'If $a, b, c > 0$ and $a + b + c = 12$, find the maximum possible value of $a^2 b c$.',
    correctAnswer: 324,
    tolerance: 0,
    solution:
      'Apply $\\text{AM} \\ge \\text{GM}$ to $\\frac{a}{2}, \\frac{a}{2}, b, c$: $\\frac{a/2 + a/2 + b + c}{4} = 3 \\ge \\left(\\frac{a^2 b c}{4}\\right)^{1/4} \\implies a^2 b c \\le 4 \\times 3^4 = 324$.',
  },
  {
    id: 'MAT-SEQ-A03',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Evaluate the arithmetico-geometric sum $S = 1 + \\dfrac{2}{2} + \\dfrac{3}{4} + \\dfrac{4}{8} + \\dots$ to infinity.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      'For $|r| < 1$, $\\sum_{n=1}^\\infty n r^{n-1} = \\frac{1}{(1 - r)^2}$. With $r = 1/2$, $S = \\frac{1}{(1/2)^2} = 4$.',
  },
  {
    id: 'MAT-SEQ-A04',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'Evaluate $\\displaystyle \\sum_{r=0}^{n} (r + 1) \\binom{n}{r}$.',
    options: [
      '$(n + 2) 2^{n-1}$',
      '$(n + 1) 2^n$',
      '$n 2^{n-1}$',
      '$(n + 2) 2^n$',
    ],
    correctAnswer: 0,
    solution:
      'Split into $\\sum r\\binom{n}{r} + \\sum \\binom{n}{r} = n 2^{n-1} + 2^n = (n + 2)2^{n-1}$.',
  },
  {
    id: 'MAT-SEQ-A05',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For the expansion of $(1 + x)^{20}$, which statements are correct?',
    options: [
      'Sum of all binomial coefficients is $2^{20}$',
      'Sum of coefficients at odd places equals sum at even places, each being $2^{19}$',
      'The numerically greatest binomial coefficient is $\\binom{20}{10}$',
      'Coefficient of $x^5$ equals coefficient of $x^{14}$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Standard binomial properties: sum is $2^{20}$, odd/even split is $2^{19}$ each, middle term $\\binom{20}{10}$ is maximum, and $\\binom{20}{5} = \\binom{20}{15} \\neq \\binom{20}{14}$.',
  },
  {
    id: 'MAT-SEQ-A06',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Find the coefficient of $x^5$ in $(1 + x + x^2 + x^3)^4$.',
    correctAnswer: 40,
    tolerance: 0,
    solution:
      '$(1 + x + x^2 + x^3)^4 = (1 - x^4)^4 (1 - x)^{-4}$. Coefficient of $x^5$ is $\\binom{5 + 3}{3} - 4\\binom{1 + 3}{3} = 56 - 16 = 40$.',
  },
  {
    id: 'MAT-SEQ-A07',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'Find the greatest integer less than or equal to $(\\sqrt{3} + 1)^6$.',
    options: ['$415$', '$416$', '$414$', '$417$'],
    correctAnswer: 0,
    solution:
      'Let $R = (\\sqrt{3}+1)^6 = I + f$ and $f\' = (\\sqrt{3}-1)^6 \\in (0, 1)$. Then $I + f + f\' = 2[27 + 15(9) + 15(3) + 1] = 416$. Since $f + f\' = 1$, $I = 415$.',
  },
  {
    id: 'MAT-SEQ-A08',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Evaluate $\\displaystyle \\sum_{r=0}^{6} \\binom{6}{r}^2$.',
    correctAnswer: 924,
    tolerance: 0,
    solution:
      'By Vandermonde’s identity, $\\sum_{r=0}^n \\binom{n}{r}^2 = \\binom{2n}{n} = \\binom{12}{6} = 924$.',
  },
  {
    id: 'MAT-SEQ-A09',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'If $x, y, z$ are distinct positive numbers in G.P. and $\\log_x a, \\log_y a, \\log_z a$ are well-defined ($a > 0, a \\neq 1$), then $\\log_x a, \\log_y a, \\log_z a$ are in:',
    options: ['H.P.', 'A.P.', 'G.P.', 'A.G.P.'],
    correctAnswer: 0,
    solution:
      'Since $x, y, z$ are in G.P., $\\log_a x, \\log_a y, \\log_a z$ are in A.P., so their reciprocals $\\log_x a, \\log_y a, \\log_z a$ are in H.P.',
  },
  {
    id: 'MAT-SEQ-A10',
    subject: 'Mathematics',
    chapter: 'Sequences, Series & Binomial Theorem',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each series or binomial identity in Column I with its exact value in Column II.',
    matrixRows: [
      'A. $\\sum_{k=1}^{4} k^3$',
      'B. Coefficient of $x^2 y^3$ in $(x + y)^5$',
      'C. Remainder of $7^{10}$ modulo $6$',
      'D. $\\sum_{r=0}^{4} (-1)^r \\binom{4}{r}$',
    ],
    matrixCols: ['p. $0$', 'q. $1$', 'r. $10$', 's. $100$'],
    correctAnswer: {
      A: ['s'],
      B: ['r'],
      C: ['q'],
      D: ['p'],
    },
    solution:
      '- **A**: $(1+2+3+4)^2 = 100$ (**s**).\n- **B**: $\\binom{5}{2} = 10$ (**r**).\n- **C**: $7 \\equiv 1 \\pmod 6 \\implies 1$ (**q**).\n- **D**: $(1 - 1)^4 = 0$ (**p**).',
  },

  // =========================================================================
  // CHAPTER 3: Permutations, Combinations & Probability (10 Main + 10 Adv)
  // =========================================================================
  {
    id: 'MAT-PNC-M01',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'How many $4$-digit numbers strictly greater than $3000$ can be formed using the digits $1, 2, 3, 4, 5$ without repetition?',
    correctAnswer: 72,
    tolerance: 0,
    solution:
      'Thousands digit $\\in \\{3, 4, 5\\}$ ($3$ ways); remaining $3$ positions from $4$ digits in ${}^4P_3 = 24$ ways. Total $= 3 \\times 24 = 72$.',
  },
  {
    id: 'MAT-PNC-M02',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Two fair six-sided dice are rolled simultaneously. What is the probability that the sum of the numbers shown is at least $10$?',
    options: ['$1/6$', '$1/12$', '$1/9$', '$5/36$'],
    correctAnswer: 0,
    solution:
      'Favourable pairs for sum $\\ge 10$: $(4,6),(5,5),(6,4),(5,6),(6,5),(6,6)$ — $6$ out of $36$, giving $1/6$.',
  },
  {
    id: 'MAT-PNC-M03',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'How many distinct arrangements can be formed using all the letters of the word `APPLE`?',
    correctAnswer: 60,
    tolerance: 0,
    solution:
      '$5$ letters with $P$ repeated twice: $\\frac{5!}{2!} = 60$.',
  },
  {
    id: 'MAT-PNC-M04',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A polygon has $44$ diagonals. How many sides does this polygon have?',
    options: ['$11$', '$10$', '$12$', '$9$'],
    correctAnswer: 0,
    solution:
      '$\\frac{n(n-3)}{2} = 44 \\implies n(n-3) = 88 \\implies n = 11$.',
  },
  {
    id: 'MAT-PNC-M05',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $P(A) = 0.4$, $P(B) = 0.5$, and $A, B$ are independent events, what is $P(A \\cup B)$?',
    options: ['$0.7$', '$0.9$', '$0.2$', '$0.8$'],
    correctAnswer: 0,
    solution:
      '$P(A \\cup B) = P(A) + P(B) - P(A)P(B) = 0.4 + 0.5 - 0.2 = 0.7$.',
  },
  {
    id: 'MAT-PNC-M06',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In how many ways can $6$ distinct beads be strung into a circular necklace (where clockwise and anticlockwise arrangements are considered identical)?',
    correctAnswer: 60,
    tolerance: 0,
    solution:
      'Number of necklace arrangements of $n$ beads $= \\frac{(n-1)!}{2} = \\frac{5!}{2} = 60$.',
  },
  {
    id: 'MAT-PNC-M07',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A fair coin is tossed $4$ times. What is the probability of obtaining at least $3$ heads?',
    options: ['$5/16$', '$1/4$', '$3/8$', '$1/16$'],
    correctAnswer: 0,
    solution:
      '$P(X \\ge 3) = \\frac{\\binom{4}{3} + \\binom{4}{4}}{2^4} = \\frac{4 + 1}{16} = \\frac{5}{16}$.',
  },
  {
    id: 'MAT-PNC-M08',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Find the number of non-negative integral solutions to $x + y + z = 7$.',
    correctAnswer: 36,
    tolerance: 0,
    solution:
      'Stars-and-bars formula: $\\binom{7 + 3 - 1}{3 - 1} = \\binom{9}{2} = 36$.',
  },
  {
    id: 'MAT-PNC-M09',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the exponent (highest power) of $3$ dividing $30!$?',
    options: ['$14$', '$13$', '$10$', '$15$'],
    correctAnswer: 0,
    solution:
      'Legendre’s formula: $\\lfloor 30/3 \\rfloor + \\lfloor 30/9 \\rfloor + \\lfloor 30/27 \\rfloor = 10 + 3 + 1 = 14$.',
  },
  {
    id: 'MAT-PNC-M10',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A committee of $3$ persons is to be formed from $4$ men and $3$ women such that at least $1$ woman is included. How many such committees are possible?',
    correctAnswer: 31,
    tolerance: 0,
    solution:
      'Total committees minus all-men committees $= \\binom{7}{3} - \\binom{4}{3} = 35 - 4 = 31$.',
  },
  {
    id: 'MAT-PNC-A01',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Five letters are placed randomly into five addressed envelopes. What is the probability that NO letter goes into its correct envelope?',
    options: ['$11/30$', '$9/20$', '$13/30$', '$7/24$'],
    correctAnswer: 0,
    solution:
      'Derangements $D_5 = 44$. Probability $= \\frac{44}{120} = \\frac{11}{30}$.',
  },
  {
    id: 'MAT-PNC-A02',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'Find the number of ways of distributing $5$ distinct balls into $3$ identical boxes such that no box remains empty.',
    correctAnswer: 25,
    tolerance: 0,
    solution:
      'Stirling number of the second kind $S(5, 3) = \\frac{1}{3!}[3^5 - 3(2^5) + 3(1^5)] = \\frac{1}{6}[243 - 96 + 3] = 25$.',
  },
  {
    id: 'MAT-PNC-A03',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Bag I contains $3$ red and $4$ black balls, and Bag II contains $4$ red and $5$ black balls. One ball is transferred from Bag I to Bag II, and then a ball drawn from Bag II is found to be red. What is the probability that the transferred ball was black?',
    options: ['$16/31$', '$15/31$', '$12/31$', '$19/31$'],
    correctAnswer: 0,
    solution:
      'By Bayes’ theorem: $P(B|R) = \\frac{(4/7)(4/10)}{(3/7)(5/10) + (4/7)(4/10)} = \\frac{16}{15 + 16} = \\frac{16}{31}$.',
  },
  {
    id: 'MAT-PNC-A04',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'Find the rank of the word `SMALL` when all its distinct permutations are arranged in dictionary (alphabetical) order.',
    correctAnswer: 58,
    tolerance: 0,
    solution:
      'Sorted letters: A, L, L, M, S. Words starting with A: $4!/2! = 12$; L: $4! = 24$; M: $4!/2! = 12$ ($48$ so far). Starting with SA: $3!/2! = 3$; SL: $3! = 6$ ($57$ so far). Next word is `SMALL` itself, so rank $= 58$.',
  },
  {
    id: 'MAT-PNC-A05',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Let $A$ and $B$ be two events with $0 < P(A) < 1$ and $0 < P(B) < 1$. Which statements are always equivalent to $A$ and $B$ being independent?',
    options: [
      '$P(A \\cap B) = P(A)P(B)$',
      '$P(A | B) = P(A)$',
      '$A^c$ and $B^c$ are independent',
      '$P(A \\cup B) = P(A) + P(B)$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Independence means $P(A \\cap B) = P(A)P(B) \\iff P(A|B) = P(A) \\iff P(A^c \\cap B^c) = P(A^c)P(B^c)$. Option D represents mutually exclusive events.',
  },
  {
    id: 'MAT-PNC-A06',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Find the total number of positive divisors of $720$, excluding $1$ and $720$.',
    correctAnswer: 28,
    tolerance: 0,
    solution:
      '$720 = 2^4 \\cdot 3^2 \\cdot 5^1$. Total divisors $= (4+1)(2+1)(1+1) = 30$. Excluding $1$ and $720$ leaves $28$.',
  },
  {
    id: 'MAT-PNC-A07',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'A box contains $10$ bulbs of which $3$ are defective. Four bulbs are drawn at random without replacement. What is the expected number of defective bulbs drawn?',
    options: ['$1.2$', '$1.0$', '$0.9$', '$1.5$'],
    correctAnswer: 0,
    solution:
      'By linearity of expectation, $E[X] = n \\cdot \\frac{D}{N} = 4 \\times \\frac{3}{10} = 1.2$.',
  },
  {
    id: 'MAT-PNC-A08',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Find the number of triangles that can be formed by joining $12$ points in a plane, out of which $5$ are collinear and no other three are collinear.',
    correctAnswer: 210,
    tolerance: 0,
    solution:
      '$\\binom{12}{3} - \\binom{5}{3} = 220 - 10 = 210$.',
  },
  {
    id: 'MAT-PNC-A09',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Two players $A$ and $B$ alternately toss a fair coin, with $A$ starting first. The first to get a head wins. What is the probability that $A$ wins?',
    options: ['$2/3$', '$1/2$', '$3/4$', '$1/3$'],
    correctAnswer: 0,
    solution:
      '$P(A) = \\frac{1}{2} + \\left(\\frac{1}{2}\\right)^3 + \\left(\\frac{1}{2}\\right)^5 + \\dots = \\frac{1/2}{1 - 1/4} = \\frac{2}{3}$.',
  },
  {
    id: 'MAT-PNC-A10',
    subject: 'Mathematics',
    chapter: 'Permutations, Combinations & Probability',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each counting / probability problem in Column I with its value in Column II.',
    matrixRows: [
      'A. Number of onto functions from a $4$-element set to a $2$-element set',
      'B. Number of $1$-$1$ (injective) functions from a $3$-element set to a $4$-element set',
      'C. Number of subsets of a $4$-element set',
      'D. Derangements $D_4$ of $4$ objects',
    ],
    matrixCols: ['p. $9$', 'q. $14$', 'r. $16$', 's. $24$'],
    correctAnswer: {
      A: ['q'],
      B: ['s'],
      C: ['r'],
      D: ['p'],
    },
    solution:
      '- **A**: $2^4 - 2 = 14$ (**q**).\n- **B**: ${}^4P_3 = 24$ (**s**).\n- **C**: $2^4 = 16$ (**r**).\n- **D**: $D_4 = 9$ (**p**).',
  },

  // =========================================================================
  // CHAPTER 4: Matrices & Determinants (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'MAT-MAT-M01',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $A$ is a $3 \\times 3$ non-singular matrix with $|A| = 4$, what is $|2\\,\\text{adj}(A)|$?',
    options: ['$128$', '$32$', '$64$', '$256$'],
    correctAnswer: 0,
    solution:
      '$|2\\,\\text{adj}(A)| = 2^3 |A|^{3-1} = 8 \\times 16 = 128$.',
  },
  {
    id: 'MAT-MAT-M02',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $A = \\begin{pmatrix} 2 & 3 \\\\ 1 & 4 \\end{pmatrix}$, find the determinant of $A^2$.',
    correctAnswer: 25,
    tolerance: 0,
    solution:
      '$|A| = 8 - 3 = 5$, so $|A^2| = |A|^2 = 25$.',
  },
  {
    id: 'MAT-MAT-M03',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the determinant of any skew-symmetric matrix of odd order (such as $3 \\times 3$)?',
    options: ['$0$', '$1$', '$-1$', 'Depends on entries'],
    correctAnswer: 0,
    solution:
      '$|A^T| = |-A| = (-1)^n |A|$. For odd $n$, $|A| = -|A| \\implies |A| = 0$.',
  },
  {
    id: 'MAT-MAT-M04',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'For what value of $k$ does the system $x + 2y = 5$ and $3x + ky = 15$ have infinitely many solutions?',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      'Coincident lines require $\\frac{1}{3} = \\frac{2}{k} = \\frac{5}{15} \\implies k = 6$.',
  },
  {
    id: 'MAT-MAT-M05',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $A = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$, what is $A^T A$?',
    options: ['$I_2$', '$O$', '$2I_2$', '$-I_2$'],
    correctAnswer: 0,
    solution:
      '$A$ is an orthogonal rotation matrix, so $A^T A = I_2$.',
  },
  {
    id: 'MAT-MAT-M06',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate the determinant $\\begin{vmatrix} 1 & \\omega & \\omega^2 \\\\ \\omega & \\omega^2 & 1 \\\\ \\omega^2 & 1 & \\omega \\end{vmatrix}$ where $\\omega$ is a non-real cube root of unity.',
    correctAnswer: 0,
    tolerance: 0,
    solution:
      'Adding columns $C_1 \\to C_1 + C_2 + C_3$ gives $1 + \\omega + \\omega^2 = 0$ in every entry of column $1$, so the determinant is $0$.',
  },
  {
    id: 'MAT-MAT-M07',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $A$ and $B$ are invertible matrices of the same order, then $(AB)^{-1}$ equals:',
    options: ['$B^{-1} A^{-1}$', '$A^{-1} B^{-1}$', '$A B$', '$B A$'],
    correctAnswer: 0,
    solution:
      'By the reversal law for matrix inverses, $(AB)^{-1} = B^{-1}A^{-1}$.',
  },
  {
    id: 'MAT-MAT-M08',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'How many distinct $3 \\times 3$ matrices can be formed whose entries belong solely to $\\{0, 1\\}$?',
    correctAnswer: 512,
    tolerance: 0,
    solution:
      'Each of the $9$ entries has $2$ choices, giving $2^9 = 512$ matrices.',
  },
  {
    id: 'MAT-MAT-M09',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'NTA Abhyas Style',
    question:
      'If $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$, what is $A^{10}$?',
    options: [
      '$\\begin{pmatrix} 1 & 20 \\\\ 0 & 1 \\end{pmatrix}$',
      '$\\begin{pmatrix} 1 & 1024 \\\\ 0 & 1 \\end{pmatrix}$',
      '$\\begin{pmatrix} 1 & 10 \\\\ 0 & 1 \\end{pmatrix}$',
      '$\\begin{pmatrix} 10 & 20 \\\\ 0 & 10 \\end{pmatrix}$',
    ],
    correctAnswer: 0,
    solution:
      'Writing $A = I + 2N$ with $N^2 = O$ gives $A^n = I + 2nN = \\begin{pmatrix} 1 & 2n \\\\ 0 & 1 \\end{pmatrix}$. At $n = 10$, entry $(1,2)$ is $20$.',
  },
  {
    id: 'MAT-MAT-M10',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'For a $3 \\times 3$ matrix $A$ with $|A| = 3$, what is $|\\text{adj}(\\text{adj}(A))|$?',
    options: ['$81$', '$27$', '$9$', '$243$'],
    correctAnswer: 0,
    solution:
      '$|\\text{adj}(\\text{adj}(A))| = |A|^{(n-1)^2} = 3^{2^2} = 3^4 = 81$.',
  },
  {
    id: 'MAT-MAT-A01',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'Black Book / JEE Adv Style',
    question:
      'Let $A$ be a $3 \\times 3$ real matrix satisfying $A^2 - 5A + 6I = O$. Which statements are necessarily true?',
    options: [
      '$A$ is invertible with $A^{-1} = \\dfrac{1}{6}(5I - A)$',
      'Every eigenvalue of $A$ lies in $\\{2, 3\\}$',
      '$A^3 = 19A - 30I$',
      '$\\det(A)$ must equal $6$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      '$A(5I - A) = 6I \\implies A^{-1} = \\frac{1}{6}(5I - A)$, eigenvalues satisfy $\\lambda^2 - 5\\lambda + 6 = 0$, and $A^3 = 5A^2 - 6A = 19A - 30I$. However, $A = 2I$ gives $\\det(A) = 8 \\neq 6$.',
  },
  {
    id: 'MAT-MAT-A02',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If $A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 4 & 9 \\end{pmatrix}$, find $\\det(A)$.',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'Vandermonde determinant $\\prod_{i > j} (x_i - x_j) = (2-1)(3-1)(3-2) = 1 \\cdot 2 \\cdot 1 = 2$.',
  },
  {
    id: 'MAT-MAT-A03',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'If $A$ and $B$ are $3 \\times 3$ matrices such that $AB = O$ and $A$ is non-zero, then:',
    options: [
      'At least one of $A$ or $B$ must be singular ($\\det = 0$)',
      '$B$ must be the zero matrix $O$',
      'Both $A$ and $B$ must be invertible',
      '$\\det(A + B) = 0$',
    ],
    correctAnswer: 0,
    solution:
      'If both were invertible, $A^{-1}ABB^{-1} = O \\implies I = O$, impossible. Hence $\\det(A)\\det(B) = 0$, so at least one is singular.',
  },
  {
    id: 'MAT-MAT-A04',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Let $P$ be a $3 \\times 3$ matrix satisfying $P^2 - P + I = O$. Find the trace of $P^6$.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'Multiplying by $(P + I)$ gives $P^3 + I = O \\implies P^3 = -I \\implies P^6 = I_3$. Thus $\\text{tr}(P^6) = \\text{tr}(I_3) = 3$.',
  },
  {
    id: 'MAT-MAT-A05',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For any real square matrix $A$ of order $n$, which statements are always true?',
    options: [
      '$A + A^T$ is always symmetric',
      '$A - A^T$ is always skew-symmetric',
      '$A A^T$ is always symmetric',
      'Every diagonal entry of $A - A^T$ equals zero',
    ],
    correctAnswer: [0, 1, 2, 3],
    solution:
      '$(A + A^T)^T = A^T + A$; $(A - A^T)^T = -(A - A^T)$ (forcing diagonal entries $a_{ii} - a_{ii} = 0$); $(A A^T)^T = A A^T$. All four are true.',
  },
  {
    id: 'MAT-MAT-A06',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'The homogeneous system $x + y + z = 0$, $2x + ky + 4z = 0$, $3x + 4y + 5z = 0$ has a non-trivial solution. Find the value of $k$.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'Setting coefficient determinant $= 0$: $1(5k - 16) - 1(10 - 12) + 1(8 - 3k) = 2k - 6 = 0 \\implies k = 3$.',
  },
  {
    id: 'MAT-MAT-A07',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If $\\Delta(x) = \\begin{vmatrix} x & x^2 & 1+x^3 \\\\ 2x & 4x^2 & 1+8x^3 \\\\ 3x & 9x^2 & 1+27x^3 \\end{vmatrix}$, how many real values of $x$ satisfy $\\Delta(x) = 0$?',
    options: ['$2$', '$1$', '$3$', '$0$'],
    correctAnswer: 0,
    solution:
      'Splitting column 3 into $(1,1,1)$ and $(x^3, 8x^3, 27x^3)$ gives $\\Delta(x) = 2x^3(1 + 6x^3) = 0$, which has $2$ real roots: $x = 0$ and $x = -(1/6)^{1/3}$.',
  },
  {
    id: 'MAT-MAT-A08',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'If $A$ is a $3 \\times 3$ orthogonal matrix ($A^T A = I_3$) with $\\det(A) = 1$, find $|\\det(A - I_3)|$.',
    correctAnswer: 0,
    tolerance: 0,
    solution:
      '$(A - I)^T = A^{-1} - I = -A^{-1}(A - I)$. Taking determinants for order $3$: $\\det(A - I) = (-1)^3 (1) \\det(A - I) = -\\det(A - I) \\implies \\det(A - I) = 0$.',
  },
  {
    id: 'MAT-MAT-A09',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If $A$ is an idempotent matrix ($A^2 = A$) and $I$ is the identity matrix of the same order, what does $(I + A)^4 - 15A$ simplify to?',
    options: ['$I$', '$I + A$', '$I - A$', '$16I$'],
    correctAnswer: 0,
    solution:
      '$(I + A)^4 = I + (\\binom{4}{1} + \\binom{4}{2} + \\binom{4}{3} + \\binom{4}{4})A = I + 15A$, so $(I + A)^4 - 15A = I$.',
  },
  {
    id: 'MAT-MAT-A10',
    subject: 'Mathematics',
    chapter: 'Matrices & Determinants',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Let $A$ be a $3 \\times 3$ matrix with $\\det(A) = 2$. Match each derived matrix in Column I with its determinant in Column II.',
    matrixRows: [
      'A. $3A$',
      'B. $A^{-1}$',
      'C. $\\text{adj}(A)$',
      'D. $A^3$',
    ],
    matrixCols: ['p. $1/2$', 'q. $4$', 'r. $8$', 's. $54$'],
    correctAnswer: {
      A: ['s'],
      B: ['p'],
      C: ['q'],
      D: ['r'],
    },
    solution:
      '- **A**: $3^3 |A| = 54$ (**s**).\n- **B**: $1/|A| = 1/2$ (**p**).\n- **C**: $|A|^{3-1} = 4$ (**q**).\n- **D**: $|A|^3 = 8$ (**r**).',
  },

  // =========================================================================
  // CHAPTER 5: Trigonometry, Straight Lines & Circles (10 Main + 10 Adv)
  // =========================================================================
  {
    id: 'MAT-TRG-M01',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Find the square of the length of the common chord ($L^2$) of the circles $x^2 + y^2 = 16$ and $(x - 4)^2 + y^2 = 16$.',
    correctAnswer: 48,
    tolerance: 0,
    solution:
      'Common chord is $x = 2$. Half-length $= \\sqrt{16 - 4} = \\sqrt{12}$, so $L^2 = (2\\sqrt{12})^2 = 48$.',
  },
  {
    id: 'MAT-TRG-M02',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the perpendicular distance from the point $(3, 4)$ to the straight line $3x - 4y + 12 = 0$?',
    options: ['$1$', '$5$', '$12/5$', '$7/5$'],
    correctAnswer: 0,
    solution:
      '$d = \\frac{|3(3) - 4(4) + 12|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|9 - 16 + 12|}{5} = \\frac{5}{5} = 1$.',
  },
  {
    id: 'MAT-TRG-M03',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $\\sin\\theta + \\cos\\theta = \\dfrac{1}{2}$, what is the value of $\\sin 2\\theta$?',
    options: ['$-3/4$', '$3/4$', '$-1/4$', '$1/4$'],
    correctAnswer: 0,
    solution:
      'Squaring both sides: $1 + \\sin 2\\theta = \\frac{1}{4} \\implies \\sin 2\\theta = -\\frac{3}{4}$.',
  },
  {
    id: 'MAT-TRG-M04',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Find the radius of the circle $x^2 + y^2 - 6x + 8y - 11 = 0$.',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      'Centre $(3, -4)$, radius $r = \\sqrt{3^2 + (-4)^2 - (-11)} = \\sqrt{9 + 16 + 11} = \\sqrt{36} = 6$.',
  },
  {
    id: 'MAT-TRG-M05',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the maximum value of $3\\sin x + 4\\cos x + 5$ for $x \\in \\mathbb{R}$?',
    options: ['$10$', '$12$', '$5$', '$8$'],
    correctAnswer: 0,
    solution:
      '$3\\sin x + 4\\cos x \\le \\sqrt{3^2 + 4^2} = 5$, so maximum value is $5 + 5 = 10$.',
  },
  {
    id: 'MAT-TRG-M06',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Find the length of the tangent drawn from the point $(5, 5)$ to the circle $x^2 + y^2 - 2x - 4y - 4 = 0$.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$L = \\sqrt{S_1} = \\sqrt{25 + 25 - 10 - 20 - 4} = \\sqrt{16} = 4$.',
  },
  {
    id: 'MAT-TRG-M07',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the value of $\\tan 15^\\circ + \\cot 15^\\circ$?',
    options: ['$4$', '$2$', '$2\\sqrt{3}$', '$4\\sqrt{3}$'],
    correctAnswer: 0,
    solution:
      '$\\tan\\theta + \\cot\\theta = \\frac{2}{\\sin 2\\theta} = \\frac{2}{\\sin 30^\\circ} = 4$.',
  },
  {
    id: 'MAT-TRG-M08',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Two parallel lines $5x + 12y - 7 = 0$ and $5x + 12y + 19 = 0$ are given. Find the perpendicular distance between them.',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      '$d = \\frac{|19 - (-7)|}{\\sqrt{5^2 + 12^2}} = \\frac{26}{13} = 2$.',
  },
  {
    id: 'MAT-TRG-M09',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'How many solutions does the equation $\\cos x = 0$ have in $[0, 2\\pi]$?',
    options: ['$2$', '$1$', '$3$', '$4$'],
    correctAnswer: 0,
    solution:
      '$\\cos x = 0$ in $[0, 2\\pi]$ at $x = \\pi/2$ and $3\\pi/2$, giving $2$ solutions.',
  },
  {
    id: 'MAT-TRG-M10',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If the lines $2x + 3y = 5$ and $kx - 4y = 7$ are mutually perpendicular, what is the value of $k$?',
    options: ['$6$', '$-6$', '$8/3$', '$-8/3$'],
    correctAnswer: 0,
    solution:
      'Slopes $m_1 = -2/3$ and $m_2 = k/4$. Setting $m_1 m_2 = -1$ gives $-\\frac{2k}{12} = -1 \\implies k = 6$.',
  },
  {
    id: 'MAT-TRG-A01',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'What is the exact value of $\\cos\\dfrac{\\pi}{7} \\cos\\dfrac{2\\pi}{7} \\cos\\dfrac{4\\pi}{7}$?',
    options: ['$-1/8$', '$1/8$', '$-1/4$', '$1/16$'],
    correctAnswer: 0,
    solution:
      '$\\frac{\\sin(8\\pi/7)}{8\\sin(\\pi/7)} = \\frac{-\\sin(\\pi/7)}{8\\sin(\\pi/7)} = -\\frac{1}{8}$.',
  },
  {
    id: 'MAT-TRG-A02',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'Two circles $x^2 + y^2 - 2x - 4y - 4 = 0$ and $x^2 + y^2 - 10x - 10y + 46 = 0$ are given. Find the number of common tangents that can be drawn to these two circles.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$C_1(1, 2), r_1 = 3$ and $C_2(5, 5), r_2 = 2$. Distance $C_1 C_2 = \\sqrt{4^2 + 3^2} = 5 = r_1 + r_2$, so they touch externally and share $3$ common tangents.',
  },
  {
    id: 'MAT-TRG-A03',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'What is the reflection of the point $(4, -13)$ across the line $5x + y + 6 = 0$?',
    options: ['$(-1, -14)$', '$(1, 14)$', '$(-4, 13)$', '$(3, -12)$'],
    correctAnswer: 0,
    solution:
      '$\\frac{x - 4}{5} = \\frac{y + 13}{1} = \\frac{-2(20 - 13 + 6)}{25 + 1} = \\frac{-26}{26} = -1 \\implies (x, y) = (-1, -14)$.',
  },
  {
    id: 'MAT-TRG-A04',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'If $A + B + C = \\pi$ and $\\tan A = 1, \\tan B = 2$, find $\\tan C$.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'In a triangle, $\\tan A + \\tan B + \\tan C = \\tan A \\tan B \\tan C \\implies 1 + 2 + \\tan C = 2\\tan C \\implies \\tan C = 3$.',
  },
  {
    id: 'MAT-TRG-A05',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Two circles $S_1: x^2 + y^2 + 2g_1 x + 2f_1 y + c_1 = 0$ and $S_2: x^2 + y^2 + 2g_2 x + 2f_2 y + c_2 = 0$ intersect orthogonally. Which statements are true?',
    options: [
      '$2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$',
      'The tangents at each point of intersection are perpendicular',
      'Distance squared between centres equals $r_1^2 + r_2^2$',
      'The radical axis passes through both centres',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Orthogonality means radii at intersection are perpendicular ($d^2 = r_1^2 + r_2^2$), yielding $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$. The radical axis is perpendicular to the line joining centres.',
  },
  {
    id: 'MAT-TRG-A06',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Find the total number of real solutions of the equation $\\sin x = \\dfrac{x}{10}$ for $x \\in \\mathbb{R}$.',
    correctAnswer: 7,
    tolerance: 0,
    solution:
      'Since $x/10 \\in [-1, 1]$ requires $|x| \\le 10 < 3.2\\pi$, for $x > 0$ the line $y = x/10$ cuts $\\sin x$ once in $(0, \\pi)$ and twice in $(2\\pi, 3\\pi)$ ($3$ positive roots). By odd symmetry there are $3$ negative roots plus $x = 0$, totaling $7$.',
  },
  {
    id: 'MAT-TRG-A07',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'What is the radius of the director circle of the circle $x^2 + y^2 - 4x + 6y - 12 = 0$?',
    options: ['$5\\sqrt{2}$', '$5$', '$10$', '$2\\sqrt{5}$'],
    correctAnswer: 0,
    solution:
      'Radius of given circle $r = \\sqrt{4 + 9 + 12} = 5$. Radius of director circle $= \\sqrt{2}r = 5\\sqrt{2}$.',
  },
  {
    id: 'MAT-TRG-A08',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In a triangle $ABC$ with sides $a = 5, b = 6, c = 7$, find the value of $15\\cos C$.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$\\cos C = \\frac{a^2 + b^2 - c^2}{2ab} = \\frac{25 + 36 - 49}{60} = \\frac{12}{60} = \\frac{1}{5}$, so $15\\cos C = 3$.',
  },
  {
    id: 'MAT-TRG-A09',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'The equation of the circumcircle of the triangle formed by the coordinate axes and the line $\\dfrac{x}{a} + \\dfrac{y}{b} = 1$ is:',
    options: [
      '$x^2 + y^2 - ax - by = 0$',
      '$x^2 + y^2 + ax + by = 0$',
      '$x^2 + y^2 - 2ax - 2by = 0$',
      '$x^2 + y^2 = a^2 + b^2$',
    ],
    correctAnswer: 0,
    solution:
      'Right-angled at $(0, 0)$, so the hypotenuse joining $(a, 0)$ and $(0, b)$ is a diameter: $(x - a)x + y(y - b) = 0 \\implies x^2 + y^2 - ax - by = 0$.',
  },
  {
    id: 'MAT-TRG-A10',
    subject: 'Mathematics',
    chapter: 'Trigonometry, Straight Lines & Circles',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each triangle centre in Column I for the triangle with vertices $A(0, 0), B(6, 0), C(0, 8)$ with its coordinates in Column II.',
    matrixRows: [
      'A. Orthocentre',
      'B. Circumcentre',
      'C. Incentre',
      'D. Centroid',
    ],
    matrixCols: ['p. $(0, 0)$', 'q. $(3, 4)$', 'r. $(2, 2)$', 's. $(2, 8/3)$'],
    correctAnswer: {
      A: ['p'],
      B: ['q'],
      C: ['r'],
      D: ['s'],
    },
    solution:
      'Right-angled at $A(0,0)$ with hypotenuse $BC = 10$:\n- **A (Orthocentre)**: $(0, 0)$ (**p**).\n- **B (Circumcentre)**: Midpoint of $BC = (3, 4)$ (**q**).\n- **C (Incentre)**: $r = \\frac{6+8-10}{2} = 2 \\implies (2, 2)$ (**r**).\n- **D (Centroid)**: $(2, 8/3)$ (**s**).',
  },

  // =========================================================================
  // CHAPTER 6: Conic Sections (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'MAT-CON-M01',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If a focal chord of the parabola $y^2 = 16x$ has one endpoint at $(1, 4)$, what are the coordinates of its other endpoint?',
    options: ['$(16, -16)$', '$(4, -8)$', '$(9, -12)$', '$(16, 16)$'],
    correctAnswer: 0,
    solution:
      'Here $a = 4$, $(4t_1^2, 8t_1) = (1, 4) \\implies t_1 = 1/2$. For a focal chord, $t_2 = -1/t_1 = -2$, giving $(4(-2)^2, 8(-2)) = (16, -16)$.',
  },
  {
    id: 'MAT-CON-M02',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Find the length of the latus rectum of the ellipse $9x^2 + 16y^2 = 144$, multiplied by $2$.',
    correctAnswer: 9,
    tolerance: 0,
    solution:
      '$\\frac{x^2}{16} + \\frac{y^2}{9} = 1 \\implies a = 4, b = 3$. Latus rectum $= \\frac{2b^2}{a} = \\frac{18}{4} = 4.5$. Multiplying by $2$ gives $9$.',
  },
  {
    id: 'MAT-CON-M03',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the eccentricity $e$ of a rectangular hyperbola $x^2 - y^2 = a^2$?',
    options: ['$\\sqrt{2}$', '$2$', '$\\sqrt{3}$', '$3/2$'],
    correctAnswer: 0,
    solution:
      'For a rectangular hyperbola ($a = b$), $e = \\sqrt{1 + b^2/a^2} = \\sqrt{2}$.',
  },
  {
    id: 'MAT-CON-M04',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'NTA Abhyas Style',
    question:
      'For what value of $c$ does the line $y = 2x + c$ touch the parabola $y^2 = 8x$?',
    options: ['$1$', '$2$', '$4$', '$1/2$'],
    correctAnswer: 0,
    solution:
      'Tangency condition for $y = mx + c$ to $y^2 = 4ax$ ($a = 2, m = 2$) is $c = \\frac{a}{m} = \\frac{2}{2} = 1$.',
  },
  {
    id: 'MAT-CON-M05',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Find the distance between the two foci of the ellipse $\\dfrac{x^2}{25} + \\dfrac{y^2}{9} = 1$.',
    correctAnswer: 8,
    tolerance: 0,
    solution:
      '$c = \\sqrt{a^2 - b^2} = \\sqrt{25 - 9} = 4$. Distance between foci $= 2c = 8$.',
  },
  {
    id: 'MAT-CON-M06',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the equation of the directrix of the parabola $y^2 = -12x$?',
    options: ['$x = 3$', '$x = -3$', '$y = 3$', '$y = -3$'],
    correctAnswer: 0,
    solution:
      'Comparing with $y^2 = -4ax$ gives $a = 3$. Directrix is $x = a = 3$.',
  },
  {
    id: 'MAT-CON-M07',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'For the hyperbola $\\dfrac{x^2}{9} - \\dfrac{y^2}{16} = 1$, find $3e$, where $e$ is its eccentricity.',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      '$e = \\sqrt{1 + \\frac{16}{9}} = \\frac{5}{3}$, so $3e = 5$.',
  },
  {
    id: 'MAT-CON-M08',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the locus of the point of intersection of perpendicular tangents to the parabola $y^2 = 4ax$?',
    options: [
      'The directrix $x + a = 0$',
      'The tangent at vertex $x = 0$',
      'The latus rectum $x = a$',
      'The circle $x^2 + y^2 = a^2$',
    ],
    correctAnswer: 0,
    solution:
      'The director circle of a parabola degenerates into its directrix $x + a = 0$.',
  },
  {
    id: 'MAT-CON-M09',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A point $P$ moves on the ellipse $\\dfrac{x^2}{49} + \\dfrac{y^2}{24} = 1$ with foci $S$ and $S\'$. Find the value of $PS + PS\'$.',
    correctAnswer: 14,
    tolerance: 0,
    solution:
      'By the focal property of an ellipse, $PS + PS\' = 2a = 2(7) = 14$.',
  },
  {
    id: 'MAT-CON-M10',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'The tangent to the hyperbola $x^2 - y^2 = 16$ at $(5, 3)$ is:',
    options: ['$5x - 3y = 16$', '$5x + 3y = 16$', '$3x - 5y = 16$', '$5x - 3y = 4$'],
    correctAnswer: 0,
    solution:
      'By $T = 0$: $x x_1 - y y_1 = 16 \\implies 5x - 3y = 16$.',
  },
  {
    id: 'MAT-CON-A01',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'An ellipse $\\dfrac{x^2}{25} + \\dfrac{y^2}{16} = 1$ has foci $S, S\'$. Perpendiculars $SM$ and $S\'N$ are dropped from the foci onto any tangent to the ellipse. Find the product $SM \\cdot S\'N$.',
    correctAnswer: 16,
    tolerance: 0,
    solution:
      'For $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$, the product of focal perpendiculars onto any tangent is $b^2 = 16$.',
  },
  {
    id: 'MAT-CON-A02',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If a normal to the parabola $y^2 = 4ax$ at parameter $t_1$ meets the parabola again at $t_2$, then:',
    options: [
      '$t_2 = -t_1 - \\dfrac{2}{t_1}$',
      '$t_2 = -t_1 + \\dfrac{2}{t_1}$',
      '$t_1 t_2 = -1$',
      '$t_2 = 2t_1$',
    ],
    correctAnswer: 0,
    solution:
      'Chord slope $\\frac{2}{t_1 + t_2}$ equals normal slope $-t_1 \\implies t_1 + t_2 = -\\frac{2}{t_1} \\implies t_2 = -t_1 - \\frac{2}{t_1}$.',
  },
  {
    id: 'MAT-CON-A03',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'Find the radius squared ($R^2$) of the director circle of the ellipse $\\dfrac{x^2}{20} + \\dfrac{y^2}{5} = 1$.',
    correctAnswer: 25,
    tolerance: 0,
    solution:
      'Director circle of $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ is $x^2 + y^2 = a^2 + b^2 = 20 + 5 = 25$.',
  },
  {
    id: 'MAT-CON-A04',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Consider the parabola $y^2 = 4x$ and the point $P(1, 2)$ on it. Which statements are correct?',
    options: [
      'Equation of the tangent at $P$ is $x - y + 1 = 0$',
      'Equation of the normal at $P$ is $x + y - 3 = 0$',
      'The tangent at $P$ meets the directrix at $(-1, 0)$',
      'Focus of the parabola is $(2, 0)$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      '$a = 1$, focus $(1, 0)$. Tangent $2y = 2(x + 1) \\implies x - y + 1 = 0$, which meets directrix $x = -1$ at $(-1, 0)$. Normal has slope $-1$ through $(1, 2)$: $x + y - 3 = 0$.',
  },
  {
    id: 'MAT-CON-A05',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If $e_1$ and $e_2$ are the eccentricities of a hyperbola and its conjugate hyperbola respectively, what is $\\dfrac{1}{e_1^2} + \\dfrac{1}{e_2^2}$?',
    options: ['$1$', '$2$', '$1/2$', '$4$'],
    correctAnswer: 0,
    solution:
      '$e_1^2 = \\frac{a^2 + b^2}{a^2}$ and $e_2^2 = \\frac{a^2 + b^2}{b^2}$, so $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = \\frac{a^2 + b^2}{a^2 + b^2} = 1$.',
  },
  {
    id: 'MAT-CON-A06',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'Find the shortest distance between the parabola $y^2 = 4x$ and the circle $(x - 5)^2 + y^2 = 1$.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'Shortest distance lies along a common normal through circle centre $(5, 0)$. Normal $y = -tx + 2t + t^3$ passes through $(5, 0) \\implies t(t^2 - 3) = 0$. At $t = \\pm\\sqrt{3}$, $P(3, \\pm 2\\sqrt{3})$ gives minimum distance $PC = \\sqrt{(5-3)^2 + 12} = 4$. Subtracting radius $1$ gives $3$.',
  },
  {
    id: 'MAT-CON-A07',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'How many real normals can be drawn from the point $(3, 0)$ to the parabola $y^2 = 4x$?',
    options: ['$3$', '$2$', '$1$', '$0$'],
    correctAnswer: 0,
    solution:
      'Normal $y = -tx + 2t + t^3$ passing through $(h, 0)$ gives $t(t^2 + 2 - h) = 0$. Since $h = 3 > 2$, $t = 0, \\pm 1$ are $3$ distinct real normals.',
  },
  {
    id: 'MAT-CON-A08',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'A tangent to the hyperbola $xy = 4$ forms a triangle with the coordinate axes. Find the area of this triangle.',
    correctAnswer: 8,
    tolerance: 0,
    solution:
      'For the rectangular hyperbola $xy = c^2$ ($c^2 = 4$), the tangent at any point cuts the axes to form a triangle of constant area $2c^2 = 2(4) = 8$.',
  },
  {
    id: 'MAT-CON-A09',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'The maximum area of an inscribed rectangle inside the ellipse $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$ (sides parallel to axes) is:',
    options: ['$2ab$', '$ab$', '$4ab$', '$\\pi ab$'],
    correctAnswer: 0,
    solution:
      'For vertex $(a\\cos\\theta, b\\sin\\theta)$, area $= 4ab\\cos\\theta\\sin\\theta = 2ab\\sin 2\\theta \\le 2ab$.',
  },
  {
    id: 'MAT-CON-A10',
    subject: 'Mathematics',
    chapter: 'Conic Sections',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each conic property in Column I with its value in Column II.',
    matrixRows: [
      'A. Length of latus rectum of $y^2 = 8x$',
      'B. Eccentricity of $x^2 + 4y^2 = 16$ (squared, i.e. $4e^2$)',
      'C. Slope of asymptotes of $x^2/4 - y^2/9 = 1$ (positive slope $\\times 2$)',
      'D. Maximum number of normals from a point to an ellipse',
    ],
    matrixCols: ['p. $3$', 'q. $4$', 'r. $8$', 's. $12$'],
    correctAnswer: {
      A: ['r'],
      B: ['p'],
      C: ['p'],
      D: ['q'],
    },
    solution:
      '- **A**: $4a = 8$ (**r**).\n- **B**: $e^2 = 1 - 4/16 = 3/4 \\implies 4e^2 = 3$ (**p**).\n- **C**: $b/a = 3/2 \\implies 2(3/2) = 3$ (**p**).\n- **D**: Quartic in $\\tan(\\theta/2)$ gives at most $4$ normals (**q**).',
  },

  // =========================================================================
  // CHAPTER 7: Limits, Continuity & Differentiability (10 Main + 10 Adv)
  // =========================================================================
  {
    id: 'MAT-LCD-M01',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate $\\displaystyle \\lim_{x \\to 0} \\frac{\\sin x - x}{x^3}$.',
    options: ['$-1/6$', '$1/6$', '$-1/3$', '$0$'],
    correctAnswer: 0,
    solution:
      'Using $\\sin x = x - x^3/6 + O(x^5)$, the limit is $-1/6$.',
  },
  {
    id: 'MAT-LCD-M02',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $f(x) = \\begin{cases} \\dfrac{\\sin 5x}{x}, & x \\neq 0 \\\\ k, & x = 0 \\end{cases}$ is continuous at $x = 0$, find $k$.',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      '$\\lim_{x \\to 0} \\frac{\\sin 5x}{x} = 5 = k$.',
  },
  {
    id: 'MAT-LCD-M03',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate $\\displaystyle \\lim_{x \\to \\infty} \\left(1 + \\frac{3}{x}\\right)^{2x}$.',
    options: ['$e^6$', '$e^3$', '$e^2$', '$1$'],
    correctAnswer: 0,
    solution:
      'Form $1^\\infty$: $\\exp\\left(\\lim_{x\\to\\infty} 2x \\cdot \\frac{3}{x}\\right) = e^6$.',
  },
  {
    id: 'MAT-LCD-M04',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'How many points in the open interval $(-3, 3)$ is the function $f(x) = |x| + |x - 2|$ non-differentiable?',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'Sharp corners occur where the arguments of the moduli vanish: $x = 0$ and $x = 2$ ($2$ points).',
  },
  {
    id: 'MAT-LCD-M05',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $y = x^x$ ($x > 0$), what is $\\dfrac{dy}{dx}$?',
    options: [
      '$x^x(1 + \\ln x)$',
      '$x \\cdot x^{x-1}$',
      '$x^x \\ln x$',
      '$x^{x-1}(1 + \\ln x)$',
    ],
    correctAnswer: 0,
    solution:
      '$\\ln y = x\\ln x \\implies \\frac{1}{y}\\frac{dy}{dx} = 1 + \\ln x \\implies \\frac{dy}{dx} = x^x(1 + \\ln x)$.',
  },
  {
    id: 'MAT-LCD-M06',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate $\\displaystyle \\lim_{x \\to 0} \\frac{1 - \\cos 4x}{x^2}$.',
    correctAnswer: 8,
    tolerance: 0,
    solution:
      '$\\lim_{x \\to 0} \\frac{2\\sin^2(2x)}{x^2} = 2 \\times 2^2 = 8$.',
  },
  {
    id: 'MAT-LCD-M07',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the derivative of $\\sin^{-1}(\\cos x)$ with respect to $x$ for $x \\in (0, \\pi)$?',
    options: ['$-1$', '$1$', '$\\cos x$', '$-\\sin x$'],
    correctAnswer: 0,
    solution:
      'For $x \\in (0, \\pi)$, $\\frac{\\pi}{2} - x \\in (-\\frac{\\pi}{2}, \\frac{\\pi}{2})$, so $\\sin^{-1}(\\cos x) = \\frac{\\pi}{2} - x$, whose derivative is $-1$.',
  },
  {
    id: 'MAT-LCD-M08',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'If $f(x) = x^2 + 3x + 2$ and $g(x) = f^{-1}(x)$ for $x \\ge -3/2$, find $\\frac{1}{g\'(6)}$ (or find $f\'(1)$ since $f(1) = 6$). Let’s ask: Find $5 \\cdot g\'(6)$.',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      'At $x = 1$, $f(1) = 6$, so $g(6) = 1$. Since $f\'(x) = 2x + 3$, $f\'(1) = 5$, giving $g\'(6) = \\frac{1}{f\'(1)} = \\frac{1}{5} \\implies 5 g\'(6) = 1$.',
  },
  {
    id: 'MAT-LCD-M09',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate $\\displaystyle \\lim_{x \\to 2} \\frac{x^5 - 32}{x - 2}$.',
    options: ['$80$', '$16$', '$32$', '$40$'],
    correctAnswer: 0,
    solution:
      'Using $\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}$: $5 \\times 2^4 = 80$.',
  },
  {
    id: 'MAT-LCD-M10',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $x = a\\cos^3\\theta$ and $y = a\\sin^3\\theta$, what is $\\dfrac{dy}{dx}$ at $\\theta = \\dfrac{\\pi}{4}$?',
    options: ['$-1$', '$1$', '$0$', '$-\\sqrt{3}$'],
    correctAnswer: 0,
    solution:
      '$\\frac{dy}{dx} = \\frac{3a\\sin^2\\theta\\cos\\theta}{-3a\\cos^2\\theta\\sin\\theta} = -\\tan\\theta$. At $\\theta = \\pi/4$, $\\frac{dy}{dx} = -1$.',
  },
  {
    id: 'MAT-LCD-A01',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'If $\\displaystyle \\lim_{x \\to 0} \\frac{a e^x - b\\cos x + c e^{-x}}{x\\sin x} = 2$, find $a + b + c$.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      'Series expansion requires $a - b + c = 0$, $a - c = 0$, and $\\frac{a + b + c}{2} = 2 \\implies a + b + c = 4$.',
  },
  {
    id: 'MAT-LCD-A02',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Let $f(x) = x|x|$. Which statement is true about $f(x)$ at $x = 0$?',
    options: [
      '$f(x)$ is differentiable at $x = 0$ with $f\'(0) = 0$, but $f\'\'(0)$ does not exist',
      '$f(x)$ is not differentiable at $x = 0$',
      '$f\'\'(0) = 2$',
      '$f(x)$ is discontinuous at $x = 0$',
    ],
    correctAnswer: 0,
    solution:
      '$f\'(x) = 2|x|$ everywhere (so $f\'(0) = 0$), which has a sharp corner at $x = 0$, so $f\'\'(0)$ does not exist.',
  },
  {
    id: 'MAT-LCD-A03',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'Evaluate $\\displaystyle \\lim_{x \\to 0} \\frac{\\tan x - \\sin x}{x^3}$, multiplied by $12$.',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      '$\\tan x - \\sin x = \\tan x(1 - \\cos x) \\sim x \\cdot \\frac{x^2}{2} = \\frac{x^3}{2}$, so limit is $\\frac{1}{2}$, and $12 \\times \\frac{1}{2} = 6$.',
  },
  {
    id: 'MAT-LCD-A04',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Consider $f(x) = [x]$ (greatest integer function) on $(0, 3)$. Which statements are correct?',
    options: [
      '$f(x)$ is discontinuous at $x = 1$ and $x = 2$',
      '$g(x) = (x - 1)[x]$ is continuous at $x = 1$',
      '$g(x) = (x - 1)[x]$ is differentiable at $x = 1$',
      '$f(x)$ is continuous from the right at every integer',
    ],
    correctAnswer: [0, 1, 3],
    solution:
      'At $x = 1$, $g(1^-) = 0$, $g(1^+) = 0$ (continuous), while $LHD = \\lim_{h\\to 0^+} \\frac{-h(0)}{-h} = 0$ and $RHD = \\lim_{h\\to 0^+} \\frac{h(1)}{h} = 1$ (non-differentiable).',
  },
  {
    id: 'MAT-LCD-A05',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'If $f: \\mathbb{R} \\to \\mathbb{R}$ satisfies $f(x + y) = f(x) + f(y) + 2xy$ for all $x, y \\in \\mathbb{R}$ and $f\'(0) = 3$, what is $f(4)$?',
    options: ['$28$', '$16$', '$24$', '$12$'],
    correctAnswer: 0,
    solution:
      '$f(0) = 0$. $f\'(x) = \\lim_{h\\to 0} \\frac{f(h) + 2xh}{h} = f\'(0) + 2x = 3 + 2x$. Integrating with $f(0) = 0$ gives $f(x) = x^2 + 3x$, so $f(4) = 16 + 12 = 28$.',
  },
  {
    id: 'MAT-LCD-A06',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Evaluate $\\displaystyle \\lim_{n \\to \\infty} \\left(\\frac{1}{n^2} + \\frac{2}{n^2} + \\dots + \\frac{n}{n^2}\\right)$, multiplied by $10$.',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      '$\\lim_{n\\to\\infty} \\frac{n(n+1)}{2n^2} = \\frac{1}{2}$, so $10 \\times \\frac{1}{2} = 5$.',
  },
  {
    id: 'MAT-LCD-A07',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Evaluate $\\displaystyle \\lim_{x \\to 0} \\left(\\frac{a^x + b^x + c^x}{3}\\right)^{1/x}$ for $a, b, c > 0$.',
    options: ['$(abc)^{1/3}$', '$\\frac{a+b+c}{3}$', '$abc$', '$e^{a+b+c}$'],
    correctAnswer: 0,
    solution:
      '$1^\\infty$ form: $\\exp\\left(\\lim_{x\\to 0} \\frac{(a^x-1) + (b^x-1) + (c^x-1)}{3x}\\right) = \\exp\\left(\\frac{\\ln a + \\ln b + \\ln c}{3}\\right) = (abc)^{1/3}$.',
  },
  {
    id: 'MAT-LCD-A08',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'How many points of discontinuity does $f(x) = [\\sin x]$ have in the open interval $(0, 2\\pi)$?',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'On $(0, 2\\pi)$, $[\\sin x] = 0$ on $(0, \\pi/2) \\cup (\\pi/2, \\pi)$, $[\\sin(\\pi/2)] = 1$ (removable discontinuity at $x = \\pi/2$), and $[\\sin x] = -1$ on $(\\pi, 2\\pi)$ (jump discontinuity at $x = \\pi$). Thus there are $2$ points of discontinuity.',
  },
  {
    id: 'MAT-LCD-A09',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If $y = \\sqrt{\\sin x + \\sqrt{\\sin x + \\sqrt{\\sin x + \\dots}}}$ ($\\sin x > 0$), what is $(2y - 1)\\dfrac{dy}{dx}$?',
    options: ['$\\cos x$', '$-\\cos x$', '$\\sin x$', '$2\\cos x$'],
    correctAnswer: 0,
    solution:
      '$y^2 = \\sin x + y \\implies (2y - 1)\\frac{dy}{dx} = \\cos x$.',
  },
  {
    id: 'MAT-LCD-A10',
    subject: 'Mathematics',
    chapter: 'Limits, Continuity & Differentiability',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each limit as $x \\to 0$ in Column I with its value in Column II.',
    matrixRows: [
      'A. $\\lim_{x\\to 0} \\frac{\\ln(1 + 3x)}{x}$',
      'B. $\\lim_{x\\to 0} \\frac{e^{2x} - 1}{x}$',
      'C. $\\lim_{x\\to 0} \\frac{\\sin 4x}{\\tan x}$',
      'D. $\\lim_{x\\to 0} \\frac{1 - \\cos x}{x}$',
    ],
    matrixCols: ['p. $0$', 'q. $2$', 'r. $3$', 's. $4$'],
    correctAnswer: {
      A: ['r'],
      B: ['q'],
      C: ['s'],
      D: ['p'],
    },
    solution:
      '- **A**: $3$ (**r**).\n- **B**: $2$ (**q**).\n- **C**: $4$ (**s**).\n- **D**: $0$ (**p**).',
  },

  // =========================================================================
  // CHAPTER 8: Applications of Derivatives (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'MAT-AOD-M01',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Find the absolute minimum value of $f(x) = x^3 - 3x + 5$ on the closed interval $[0, 3]$.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$f\'(x) = 3x^2 - 3 = 0 \\implies x = 1$. Values: $f(0) = 5, f(1) = 3, f(3) = 23$. Minimum is $3$.',
  },
  {
    id: 'MAT-AOD-M02',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'The interval on which $f(x) = x^2 - 4x + 7$ is strictly increasing is:',
    options: ['$(2, \\infty)$', '$(-\\infty, 2)$', '$(0, \\infty)$', '$(-2, 2)$'],
    correctAnswer: 0,
    solution:
      '$f\'(x) = 2x - 4 > 0 \\implies x > 2$.',
  },
  {
    id: 'MAT-AOD-M03',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'The radius of a spherical balloon increases at $2\\text{ cm/s}$. Find the rate of increase of its surface area (in $\\text{cm}^2/\\text{s}$, divided by $\\pi$) when the radius is $5\\text{ cm}$.',
    correctAnswer: 80,
    tolerance: 0,
    solution:
      '$S = 4\\pi r^2 \\implies \\frac{dS}{dt} = 8\\pi r \\frac{dr}{dt} = 8\\pi(5)(2) = 80\\pi\\text{ cm}^2/\\text{s}$. Dividing by $\\pi$ gives $80$.',
  },
  {
    id: 'MAT-AOD-M04',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the slope of the normal to the curve $y = x^3 - 2x + 1$ at $x = 2$?',
    options: ['$-1/10$', '$10$', '$1/10$', '$-10$'],
    correctAnswer: 0,
    solution:
      '$\\frac{dy}{dx} = 3x^2 - 2$. At $x = 2$, $m_t = 10$, so normal slope $m_n = -1/10$.',
  },
  {
    id: 'MAT-AOD-M05',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Find the value of $c$ guaranteed by Rolle’s Theorem for $f(x) = x^2 - 4x + 3$ on $[1, 3]$.',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      '$f(1) = f(3) = 0$. Setting $f\'(c) = 2c - 4 = 0$ gives $c = 2$.',
  },
  {
    id: 'MAT-AOD-M06',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'At what angle do the curves $y^2 = 4x$ and $x^2 = 4y$ intersect at the point $(4, 4)$?',
    options: [
      '$\\tan^{-1}(3/4)$',
      '$\\pi/4$',
      '$\\pi/2$',
      '$\\tan^{-1}(4/3)$',
    ],
    correctAnswer: 0,
    solution:
      'At $(4, 4)$: $m_1 = \\frac{2}{y} = \\frac{1}{2}$ and $m_2 = \\frac{x}{2} = 2$. $\\tan\\theta = \\left|\\frac{2 - 1/2}{1 + 1}\\right| = \\frac{3}{4}$.',
  },
  {
    id: 'MAT-AOD-M07',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Find the minimum value of $f(x) = e^x + e^{-x}$ for $x \\in \\mathbb{R}$.',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'By AM-GM, $e^x + e^{-x} \\ge 2\\sqrt{e^x e^{-x}} = 2$ (attained at $x = 0$).',
  },
  {
    id: 'MAT-AOD-M08',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A rectangular sheet of perimeter $36\\text{ cm}$ is rotated or maximized in area: what are the dimensions giving the maximum rectangle area?',
    options: ['$9\\text{ cm} \\times 9\\text{ cm}$', '$10\\text{ cm} \\times 8\\text{ cm}$', '$12\\text{ cm} \\times 6\\text{ cm}$', '$15\\text{ cm} \\times 3\\text{ cm}$'],
    correctAnswer: 0,
    solution:
      'For fixed perimeter $2(x + y) = 36 \\implies x + y = 18$, area $xy$ is maximized when $x = y = 9\\text{ cm}$.',
  },
  {
    id: 'MAT-AOD-M09',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'For $f(x) = x - \\sin x$ on $\\mathbb{R}$, $f(x)$ is:',
    options: [
      'Strictly increasing on $\\mathbb{R}$',
      'Strictly decreasing on $\\mathbb{R}$',
      'Has infinitely many local maxima',
      'Constant on $[0, 2\\pi]$',
    ],
    correctAnswer: 0,
    solution:
      '$f\'(x) = 1 - \\cos x \\ge 0$ everywhere and equals $0$ only at isolated points $2n\\pi$, so $f(x)$ is strictly increasing on $\\mathbb{R}$.',
  },
  {
    id: 'MAT-AOD-M10',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Using Lagrange’s Mean Value Theorem for $f(x) = \\sqrt{x}$ on $[1, 9]$, find $c$ such that $f\'(c) = \\dfrac{f(9) - f(1)}{9 - 1}$.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$\\frac{1}{2\\sqrt{c}} = \\frac{3 - 1}{8} = \\frac{1}{4} \\implies \\sqrt{c} = 2 \\implies c = 4$.',
  },
  {
    id: 'MAT-AOD-A01',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which of the following numbers is the largest?',
    options: ['$e^{\\pi}$', '$\\pi^{e}$', '$3^e$', '$e^3$'],
    correctAnswer: 0,
    solution:
      '$g(x) = \\frac{\\ln x}{x}$ strictly decreases on $[e, \\infty)$. Since $e < 3 < \\pi$, $\\frac{\\ln e}{e} > \\frac{\\ln 3}{3} > \\frac{\\ln \\pi}{\\pi}$, proving $e^\\pi$ is largest.',
  },
  {
    id: 'MAT-AOD-A02',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'Find the number of real roots of the cubic equation $x^3 - 3x + 1 = 0$.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$f\'(x) = 3(x^2 - 1) = 0$ at $x = \\pm 1$. $f(-1) = 3 > 0$ and $f(1) = -1 < 0$. Since $f(-1) f(1) < 0$, the cubic has $3$ distinct real roots.',
  },
  {
    id: 'MAT-AOD-A03',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'What is the maximum volume of a right circular cylinder that can be inscribed inside a sphere of radius $R$?',
    options: [
      '$\\dfrac{4\\pi R^3}{3\\sqrt{3}}$',
      '$\\dfrac{2\\pi R^3}{3\\sqrt{3}}$',
      '$\\dfrac{4\\pi R^3}{3}$',
      '$\\dfrac{\\pi R^3}{\\sqrt{3}}$',
    ],
    correctAnswer: 0,
    solution:
      'With half-height $x$, radius $r = \\sqrt{R^2 - x^2}$ and volume $V = 2\\pi(R^2 - x^2)x$. Setting $V\'(x) = 0$ gives $x = R/\\sqrt{3}$, yielding $V_{\\max} = \\frac{4\\pi R^3}{3\\sqrt{3}}$.',
  },
  {
    id: 'MAT-AOD-A04',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'Black Book Style',
    question:
      'For the function $f(x) = \\dfrac{\\ln x}{x}$ ($x > 0$), which statements are true?',
    options: [
      '$f(x)$ attains its global maximum at $x = e$',
      '$f(x)$ has an inflection point at $x = e^{3/2}$',
      'For $0 < x < e$, $f(x)$ is strictly increasing',
      '$\\lim_{x\\to\\infty} f(x) = 1$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      '$f\'(x) = \\frac{1 - \\ln x}{x^2}$ (max at $x = e$, increasing on $(0, e)$). $f\'\'(x) = \\frac{2\\ln x - 3}{x^3} = 0$ at $x = e^{3/2}$. Also $\\lim_{x\\to\\infty} f(x) = 0$.',
  },
  {
    id: 'MAT-AOD-A05',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For $f(x) = (x - 1)^2(x - 3)^2$, find the sum of the values of $x$ at which $f(x)$ attains a local minimum or local maximum.',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      'Critical points are $x = 1$ (local min), $x = 2$ (local max by symmetry), and $x = 3$ (local min). Sum $= 1 + 2 + 3 = 6$.',
  },
  {
    id: 'MAT-AOD-A06',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'How many critical points does $f(x) = |x^2 - 4|$ have on $\\mathbb{R}$?',
    options: ['$3$', '$2$', '$1$', '$0$'],
    correctAnswer: 0,
    solution:
      '$f\'(x) = 0$ at $x = 0$ (local max $= 4$), and $f\'(x)$ does not exist at sharp corners $x = \\pm 2$ (local min $= 0$). Total $= 3$ critical points.',
  },
  {
    id: 'MAT-AOD-A07',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'The tangent to the curve $y = x e^{x^2}$ at the point $(1, e)$ passes through the point $(a, 4e)$. Find $a$.',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      '$y\' = e^{x^2}(1 + 2x^2) \\implies y\'(1) = 3e$. Tangent: $y - e = 3e(x - 1)$. Substituting $(a, 4e)$ gives $3e = 3e(a - 1) \\implies a = 2$.',
  },
  {
    id: 'MAT-AOD-A08',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'For any $x \\in (0, \\pi/2)$, which inequality holds strictly?',
    options: [
      '$\\dfrac{2}{\\pi}x < \\sin x < x < \\tan x$',
      '$\\sin x < \\dfrac{2}{\\pi}x < x < \\tan x$',
      '$x < \\sin x < \\tan x$',
      '$\\tan x < x < \\sin x$',
    ],
    correctAnswer: 0,
    solution:
      'By concavity of $\\sin x$ on $[0, \\pi/2]$, $\\sin x$ lies above the secant $\\frac{2}{\\pi}x$, while $\\sin x < x < \\tan x$ holds for all $x \\in (0, \\pi/2)$.',
  },
  {
    id: 'MAT-AOD-A09',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Let $p(x) = x^3 + ax^2 + bx + c$ be a polynomial such that $p(1) = 1$, $p(2) = 2$, and $p(3) = 3$. Find $p(4)$.',
    correctAnswer: 10,
    tolerance: 0,
    solution:
      'Consider $g(x) = p(x) - x$. Since $g(1) = g(2) = g(3) = 0$ and leading coefficient is $1$, $p(x) - x = (x-1)(x-2)(x-3)$. Thus $p(4) = 4 + 6 = 10$.',
  },
  {
    id: 'MAT-AOD-A10',
    subject: 'Mathematics',
    chapter: 'Applications of Derivatives',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each function in Column I with the number of local extrema on $\\mathbb{R}$ in Column II.',
    matrixRows: [
      'A. $f(x) = x^3 + x$',
      'B. $f(x) = x^2 + 2x + 5$',
      'C. $f(x) = x^3 - 3x$',
      'D. $f(x) = x^4 - 2x^2$',
    ],
    matrixCols: ['p. $0$', 'q. $1$', 'r. $2$', 's. $3$'],
    correctAnswer: {
      A: ['p'],
      B: ['q'],
      C: ['r'],
      D: ['s'],
    },
    solution:
      '- **A**: $f\'(x) = 3x^2 + 1 > 0 \\implies 0$ extrema (**p**).\n- **B**: Parabola $\\implies 1$ min (**q**).\n- **C**: $f\'(x) = 3(x^2-1) \\implies 2$ extrema (**r**).\n- **D**: $f\'(x) = 4x(x^2-1) \\implies 3$ extrema (**s**).',
  },

  // =========================================================================
  // CHAPTER 9: Definite & Indefinite Integration (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'MAT-INT-M01',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate $I = \\displaystyle \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$.',
    options: ['$\\pi/4$', '$\\pi/2$', '$\\pi$', '$\\pi/8$'],
    correctAnswer: 0,
    solution:
      'Using King’s property $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$, $2I = \\int_0^{\\pi/2} 1\\,dx = \\pi/2 \\implies I = \\pi/4$.',
  },
  {
    id: 'MAT-INT-M02',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate $\\displaystyle \\int_{-3}^{3} x^5 \\cos^2 x\\,dx$.',
    correctAnswer: 0,
    tolerance: 0,
    solution:
      'The integrand $x^5 \\cos^2 x$ is an odd function on the symmetric interval $[-3, 3]$, so the integral equals $0$.',
  },
  {
    id: 'MAT-INT-M03',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate $\\displaystyle \\int e^x (\\sin x + \\cos x)\\,dx$.',
    options: [
      '$e^x \\sin x + C$',
      '$e^x \\cos x + C$',
      '$-e^x \\sin x + C$',
      '$e^x (\\sin x - \\cos x) + C$',
    ],
    correctAnswer: 0,
    solution:
      'Using $\\int e^x[f(x) + f\'(x)]\\,dx = e^x f(x) + C$ with $f(x) = \\sin x$ gives $e^x \\sin x + C$.',
  },
  {
    id: 'MAT-INT-M04',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Find the area bounded by the parabola $y = x^2$, the $x$-axis, and the lines $x = 0$ and $x = 3$.',
    correctAnswer: 9,
    tolerance: 0,
    solution:
      '$\\text{Area} = \\int_0^3 x^2\\,dx = \\left[\\frac{x^3}{3}\\right]_0^3 = 9$.',
  },
  {
    id: 'MAT-INT-M05',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate $\\displaystyle \\int \\frac{dx}{x^2 + 9}$.',
    options: [
      '$\\dfrac{1}{3}\\tan^{-1}\\left(\\dfrac{x}{3}\\right) + C$',
      '$\\tan^{-1}\\left(\\dfrac{x}{3}\\right) + C$',
      '$\\dfrac{1}{9}\\tan^{-1}\\left(\\dfrac{x}{3}\\right) + C$',
      '$\\ln(x^2 + 9) + C$',
    ],
    correctAnswer: 0,
    solution:
      '$\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\tan^{-1}(x/a) + C$ with $a = 3$.',
  },
  {
    id: 'MAT-INT-M06',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate $\\displaystyle \\int_0^4 [x]\\,dx$, where $[x]$ denotes the greatest integer function.',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      '$\\int_0^1 0 + \\int_1^2 1 + \\int_2^3 2 + \\int_3^4 3 = 0 + 1 + 2 + 3 = 6$.',
  },
  {
    id: 'MAT-INT-M07',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $F(x) = \\displaystyle \\int_0^{x^2} \\sqrt{1 + t^3}\\,dt$, what is $F\'(x)$?',
    options: [
      '$2x\\sqrt{1 + x^6}$',
      '$\\sqrt{1 + x^6}$',
      '$2x\\sqrt{1 + x^3}$',
      '$\\sqrt{1 + x^3}$',
    ],
    correctAnswer: 0,
    solution:
      'By Newton–Leibniz rule, $F\'(x) = \\sqrt{1 + (x^2)^3} \\cdot \\frac{d}{dx}(x^2) = 2x\\sqrt{1 + x^6}$.',
  },
  {
    id: 'MAT-INT-M08',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Find the area enclosed between the parabolas $y^2 = 4x$ and $x^2 = 4y$, multiplied by $3$.',
    correctAnswer: 16,
    tolerance: 0,
    solution:
      'Standard area between $y^2 = 4ax$ and $x^2 = 4ay$ ($a = 1$) is $\\frac{16a^2}{3} = \\frac{16}{3}$. Multiplying by $3$ gives $16$.',
  },
  {
    id: 'MAT-INT-M09',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate $\\displaystyle \\int_0^{\\pi} |\\cos x|\\,dx$.',
    options: ['$2$', '$0$', '$1$', '$4$'],
    correctAnswer: 0,
    solution:
      '$\\int_0^{\\pi/2} \\cos x\\,dx + \\int_{\\pi/2}^\\pi (-\\cos x)\\,dx = 1 + 1 = 2$.',
  },
  {
    id: 'MAT-INT-M10',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Evaluate $\\displaystyle \\int_1^e \\frac{\\ln x}{x}\\,dx$.',
    options: ['$1/2$', '$1$', '$2$', '$e - 1$'],
    correctAnswer: 0,
    solution:
      'Put $u = \\ln x \\implies du = dx/x$: $\\int_0^1 u\\,du = 1/2$.',
  },
  {
    id: 'MAT-INT-A01',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'Evaluate $I = \\displaystyle \\int_{-2}^{2} (|x| + |x - 1|)\\,dx$.',
    correctAnswer: 9,
    tolerance: 0,
    solution:
      '$\\int_{-2}^2 |x|\\,dx = 4$ and $\\int_{-2}^2 |x - 1|\\,dx = \\frac{9}{2} + \\frac{1}{2} = 5$. Total $= 9$.',
  },
  {
    id: 'MAT-INT-A02',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Evaluate $I = \\displaystyle \\int_0^{\\pi/2} \\ln(\\sin x)\\,dx$.',
    options: [
      '$-\\dfrac{\\pi}{2}\\ln 2$',
      '$\\dfrac{\\pi}{2}\\ln 2$',
      '$-\\pi\\ln 2$',
      '$0$',
    ],
    correctAnswer: 0,
    solution:
      'Standard Euler integral: $I = -\\frac{\\pi}{2}\\ln 2$.',
  },
  {
    id: 'MAT-INT-A03',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'Evaluate $\\displaystyle \\int_0^{10\\pi} |\\sin x|\\,dx$.',
    correctAnswer: 20,
    tolerance: 0,
    solution:
      '$|\\sin x|$ has period $\\pi$ and $\\int_0^\\pi \\sin x\\,dx = 2$. Over $[0, 10\\pi]$, integral $= 10 \\times 2 = 20$.',
  },
  {
    id: 'MAT-INT-A04',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Evaluate $\\displaystyle \\int_{-\\pi/4}^{\\pi/4} \\frac{x + \\sin x}{1 + \\cos^2 x}\\,dx$.',
    options: ['$0$', '$\\pi/2$', '$\\pi/4$', '$1$'],
    correctAnswer: 0,
    solution:
      'Numerator $x + \\sin x$ is odd while denominator $1 + \\cos^2 x$ is even, making the integrand odd on $[-\\pi/4, \\pi/4]$, so the integral is $0$.',
  },
  {
    id: 'MAT-INT-A05',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'Evaluate $\\displaystyle \\int_1^3 \\frac{\\sqrt{x}}{\\sqrt{4 - x} + \\sqrt{x}}\\,dx$.',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      'By $\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx$ ($a + b = 4$), $2I = \\int_1^3 1\\,dx = 2 \\implies I = 1$.',
  },
  {
    id: 'MAT-INT-A06',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For $I_n = \\displaystyle \\int_0^{\\pi/2} \\sin^n x\\,dx$ ($n \\ge 2$), which statements hold (Wallis’s formula)?',
    options: [
      '$I_n = \\dfrac{n - 1}{n} I_{n-2}$',
      '$I_n = \\displaystyle \\int_0^{\\pi/2} \\cos^n x\\,dx$',
      '$I_4 = \\dfrac{3\\pi}{16}$',
      '$I_3 = \\dfrac{1}{3}$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'By Wallis’s reduction: $I_n = \\frac{n-1}{n}I_{n-2}$, $I_4 = \\frac{3}{4}\\cdot\\frac{1}{2}\\cdot\\frac{\\pi}{2} = \\frac{3\\pi}{16}$, and $I_3 = \\frac{2}{3} \\neq \\frac{1}{3}$.',
  },
  {
    id: 'MAT-INT-A07',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'Evaluate $\\displaystyle \\int_0^{\\pi} \\frac{x \\sin x}{1 + \\cos^2 x}\\,dx$.',
    options: ['$\\dfrac{\\pi^2}{4}$', '$\\dfrac{\\pi^2}{2}$', '$\\pi^2$', '$\\dfrac{\\pi^2}{8}$'],
    correctAnswer: 0,
    solution:
      'By King’s property: $2I = \\pi \\int_0^\\pi \\frac{\\sin x}{1 + \\cos^2 x}\\,dx = \\pi[-\\tan^{-1}(\\cos x)]_0^\\pi = \\pi(\\frac{\\pi}{4} - (-\\frac{\\pi}{4})) = \\frac{\\pi^2}{2} \\implies I = \\frac{\\pi^2}{4}$.',
  },
  {
    id: 'MAT-INT-A08',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Find the area bounded by the curve $y = |x - 1|$ and $y = 1$.',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      'The curves intersect at $(0, 1)$ and $(2, 1)$ with vertex at $(1, 0)$, forming a triangle of base $2$ and height $1$, so area $= \\frac{1}{2}(2)(1) = 1$.',
  },
  {
    id: 'MAT-INT-A09',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'Evaluate $\\displaystyle \\int \\frac{dx}{x(x^5 + 1)}$.',
    options: [
      '$\\dfrac{1}{5}\\ln\\left|\\dfrac{x^5}{x^5 + 1}\\right| + C$',
      '$\\ln\\left|\\dfrac{x^5}{x^5 + 1}\\right| + C$',
      '$\\dfrac{1}{5}\\ln\\left|\\dfrac{x^5 + 1}{x^5}\\right| + C$',
      '$\\dfrac{1}{5}\\ln|x^5 + 1| + C$',
    ],
    correctAnswer: 0,
    solution:
      'Multiply numerator and denominator by $x^4$ and set $t = x^5$: $\\frac{1}{5}\\int \\frac{dt}{t(t+1)} = \\frac{1}{5}\\ln\\left|\\frac{x^5}{x^5 + 1}\\right| + C$.',
  },
  {
    id: 'MAT-INT-A10',
    subject: 'Mathematics',
    chapter: 'Definite & Indefinite Integration',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each definite integral in Column I with its exact numerical value in Column II.',
    matrixRows: [
      'A. $\\int_0^1 x e^{x^2}\\,dx$',
      'B. $\\int_0^{\\pi/2} \\sin^2 x\\,dx$',
      'C. $\\int_{-1}^1 x^3 \\cos x\\,dx$',
      'D. $\\int_0^2 |x - 1|\\,dx$',
    ],
    matrixCols: [
      'p. $0$',
      'q. $1$',
      'r. $(e - 1)/2$',
      's. $\\pi/4$',
    ],
    correctAnswer: {
      A: ['r'],
      B: ['s'],
      C: ['p'],
      D: ['q'],
    },
    solution:
      '- **A**: $\\frac{1}{2}(e - 1)$ (**r**).\n- **B**: $\\pi/4$ (**s**).\n- **C**: Odd integrand $\\implies 0$ (**p**).\n- **D**: $1/2 + 1/2 = 1$ (**q**).',
  },

  // =========================================================================
  // CHAPTER 10: Differential Equations, Vectors & 3D (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'MAT-VEC-M01',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'The solution of $\\dfrac{dy}{dx} + y\\tan x = \\sec x$ passing through $(0, 0)$ is:',
    options: ['$y = \\sin x$', '$y = \\cos x$', '$y = \\tan x$', '$y = x\\cos x$'],
    correctAnswer: 0,
    solution:
      'Integrating factor $\\text{IF} = \\sec x$. Then $y\\sec x = \\int \\sec^2 x\\,dx = \\tan x + C$. At $(0, 0)$, $C = 0 \\implies y = \\sin x$.',
  },
  {
    id: 'MAT-VEC-M02',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Find the angle (in degrees) between the vectors $\\vec{a} = \\hat{i} + \\hat{j}$ and $\\vec{b} = \\hat{j} + \\hat{k}$.',
    correctAnswer: 60,
    tolerance: 0,
    solution:
      '$\\cos\\theta = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|} = \\frac{1}{\\sqrt{2}\\sqrt{2}} = \\frac{1}{2} \\implies \\theta = 60^\\circ$.',
  },
  {
    id: 'MAT-VEC-M03',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What are the order and degree respectively of the differential equation $\\left(\\dfrac{d^2y}{dx^2}\\right)^3 + \\left(\\dfrac{dy}{dx}\\right)^4 + y = 0$?',
    options: ['$2$ and $3$', '$3$ and $2$', '$2$ and $4$', '$4$ and $2$'],
    correctAnswer: 0,
    solution:
      'Highest derivative is second order ($d^2y/dx^2$), raised to power $3$, so order $= 2$ and degree $= 3$.',
  },
  {
    id: 'MAT-VEC-M04',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Find the perpendicular distance of the point $(2, 1, 3)$ from the plane $2x - 2y + z + 4 = 0$.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$d = \\frac{|2(2) - 2(1) + 3 + 4|}{\\sqrt{4 + 4 + 1}} = \\frac{9}{3} = 3$.',
  },
  {
    id: 'MAT-VEC-M05',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the scalar projection of $\\vec{a} = 2\\hat{i} - \\hat{j} + 2\\hat{k}$ onto $\\vec{b} = \\hat{i} + 2\\hat{j} + 2\\hat{k}$?',
    options: ['$4/3$', '$2$', '$4/9$', '$1$'],
    correctAnswer: 0,
    solution:
      '$\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{2 - 2 + 4}{\\sqrt{1 + 4 + 4}} = \\frac{4}{3}$.',
  },
  {
    id: 'MAT-VEC-M06',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'If $l, m, n$ are direction cosines of a line, find the value of $l^2 + m^2 + n^2$.',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      'Direction cosines of any line in $\\mathbb{R}^3$ satisfy $l^2 + m^2 + n^2 = 1$.',
  },
  {
    id: 'MAT-VEC-M07',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the area of a parallelogram whose adjacent sides are $\\vec{a} = \\hat{i} + 2\\hat{j} + 3\\hat{k}$ and $\\vec{b} = -3\\hat{i} - 2\\hat{j} + \\hat{k}$?',
    options: ['$\\sqrt{180}$', '$\\sqrt{90}$', '$12$', '$6\\sqrt{3}$'],
    correctAnswer: 0,
    solution:
      '$\\vec{a}\\times\\vec{b} = (2 + 6)\\hat{i} - (1 + 9)\\hat{j} + (-2 + 6)\\hat{k} = 8\\hat{i} - 10\\hat{j} + 4\\hat{k}$, so $|\\vec{a}\\times\\vec{b}| = \\sqrt{64 + 100 + 16} = \\sqrt{180}$.',
  },
  {
    id: 'MAT-VEC-M08',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'The vectors $\\vec{u} = 2\\hat{i} + \\lambda\\hat{j} + \\hat{k}$ and $\\vec{v} = \\hat{i} - 2\\hat{j} + 4\\hat{k}$ are orthogonal. Find $\\lambda$.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$\\vec{u}\\cdot\\vec{v} = 2 - 2\\lambda + 4 = 0 \\implies \\lambda = 3$.',
  },
  {
    id: 'MAT-VEC-M09',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the general solution of the differential equation $\\dfrac{dy}{dx} = e^{x - y}$?',
    options: [
      '$e^y = e^x + C$',
      '$e^{-y} = e^x + C$',
      '$y = e^x + C$',
      '$e^{x+y} = C$',
    ],
    correctAnswer: 0,
    solution:
      'Separating variables: $e^y\\,dy = e^x\\,dx \\implies e^y = e^x + C$.',
  },
  {
    id: 'MAT-VEC-M10',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the acute angle between the planes $2x - y + z = 6$ and $x + y + 2z = 7$?',
    options: ['$\\pi/3$', '$\\pi/4$', '$\\pi/6$', '$\\pi/2$'],
    correctAnswer: 0,
    solution:
      '$\\cos\\theta = \\frac{|2 - 1 + 2|}{\\sqrt{6}\\sqrt{6}} = \\frac{3}{6} = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{3}$.',
  },
  {
    id: 'MAT-VEC-A01',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Let $\\vec{a} = \\hat{i} + \\hat{j}$, $\\vec{b} = \\hat{j} + \\hat{k}$, and $\\vec{c} = \\hat{k} + \\hat{i}$. Match each quantity in Column I with its value in Column II.',
    matrixRows: [
      'A. Scalar triple product $[\\vec{a}\\ \\vec{b}\\ \\vec{c}]$',
      'B. Dot product $\\vec{a} \\cdot \\vec{b}$',
      'C. Magnitude $|\\vec{a} \\times \\vec{b}|^2$',
      'D. Volume of tetrahedron with edges $\\vec{a}, \\vec{b}, \\vec{c}$',
    ],
    matrixCols: ['p. $1$', 'q. $2$', 'r. $3$', 's. $1/3$'],
    correctAnswer: {
      A: ['q'],
      B: ['p'],
      C: ['r'],
      D: ['s'],
    },
    solution:
      '$[\\vec{a}\\ \\vec{b}\\ \\vec{c}] = 2$, $\\vec{a}\\cdot\\vec{b} = 1$, $|\\vec{a}\\times\\vec{b}|^2 = 3$, tetrahedron volume $= 2/6 = 1/3$.',
  },
  {
    id: 'MAT-VEC-A02',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Black Book Style',
    question:
      'Find $d^2$, the square of the shortest distance between the two skew lines $\\vec{r} = (2\\hat{i}) + \\lambda(\\hat{i} + \\hat{k})$ and $\\vec{r} = (2\\hat{j} + 2\\hat{k}) + \\mu(\\hat{j} - \\hat{k})$.',
    correctAnswer: 12,
    tolerance: 0,
    solution:
      '$\\vec{a}_2 - \\vec{a}_1 = (-2, 2, 2)$ and $\\vec{b}_1 \\times \\vec{b}_2 = (-1, 1, 1)$ with $|\\vec{b}_1 \\times \\vec{b}_2| = \\sqrt{3}$. Shortest distance $d = \\frac{|(-2)(-1) + 2(1) + 2(1)|}{\\sqrt{3}} = \\frac{6}{\\sqrt{3}} = 2\\sqrt{3} \\implies d^2 = 12$.',
  },
  {
    id: 'MAT-VEC-A03',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If $\\vec{a}, \\vec{b}, \\vec{c}$ are unit vectors satisfying $\\vec{a} + \\vec{b} + \\vec{c} = \\vec{0}$, what is $\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}$?',
    options: ['$-3/2$', '$3/2$', '$-3$', '$0$'],
    correctAnswer: 0,
    solution:
      '$|\\vec{a} + \\vec{b} + \\vec{c}|^2 = 0 \\implies 1 + 1 + 1 + 2(\\vec{a}\\cdot\\vec{b} + \\vec{b}\\cdot\\vec{c} + \\vec{c}\\cdot\\vec{a}) = 0 \\implies \\sum \\vec{a}\\cdot\\vec{b} = -\\frac{3}{2}$.',
  },
  {
    id: 'MAT-VEC-A04',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'Black Book Style',
    question:
      'Which statements regarding vector triple product and Lagrange’s identity are always true for vectors $\\vec{a}, \\vec{b}, \\vec{c} \\in \\mathbb{R}^3$?',
    options: [
      '$\\vec{a} \\times (\\vec{b} \\times \\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$',
      '$|\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2$',
      '$\\vec{a} \\times (\\vec{b} \\times \\vec{c}) + \\vec{b} \\times (\\vec{c} \\times \\vec{a}) + \\vec{c} \\times (\\vec{a} \\times \\vec{b}) = \\vec{0}$',
      'Vector cross product is associative: $(\\vec{a}\\times\\vec{b})\\times\\vec{c} = \\vec{a}\\times(\\vec{b}\\times\\vec{c})$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Options A (BAC-CAB), B (Lagrange’s identity), and C (Jacobi identity) are fundamental vector identities; the cross product is not associative.',
  },
  {
    id: 'MAT-VEC-A05',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If $y(x)$ satisfies $x\\dfrac{dy}{dx} + 2y = x^2$ ($x > 0$) with $y(1) = 1$, find $16 \\cdot y(2)$.',
    correctAnswer: 19,
    tolerance: 0,
    solution:
      '$\\text{IF} = x^2$, so $\\frac{d}{dx}(x^2 y) = x^3 \\implies x^2 y = \\frac{x^4}{4} + C$. At $(1, 1)$, $C = \\frac{3}{4}$. At $x = 2$, $4 y(2) = 4 + \\frac{3}{4} = \\frac{19}{4}$, so $16 \\cdot y(2) = 19$.',
  },
  {
    id: 'MAT-VEC-A06',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'What is the orthogonal trajectory family of the family of rectangular hyperbolas $xy = c$?',
    options: [
      '$x^2 - y^2 = k$',
      '$x^2 + y^2 = k$',
      '$y = kx$',
      '$y^2 = kx$',
    ],
    correctAnswer: 0,
    solution:
      '$y + x\\frac{dy}{dx} = 0 \\implies \\frac{dy}{dx} = -\\frac{y}{x}$. Replacing $\\frac{dy}{dx}$ by $-\\frac{dx}{dy}$ gives $-\\frac{dx}{dy} = -\\frac{y}{x} \\implies x\\,dx - y\\,dy = 0 \\implies x^2 - y^2 = k$.',
  },
  {
    id: 'MAT-VEC-A07',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A plane passes through $(2, 1, 1)$ and is perpendicular to the vector $\\hat{i} + 2\\hat{j} + 2\\hat{k}$. Find the $z$-intercept of this plane.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'Equation: $1(x - 2) + 2(y - 1) + 2(z - 1) = 0 \\implies x + 2y + 2z = 6$. Setting $x = y = 0$ gives $z$-intercept $= 3$.',
  },
  {
    id: 'MAT-VEC-A08',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Black Book Style',
    question:
      'What is the value of $[\\vec{a} + \\vec{b}\\ \\ \\vec{b} + \\vec{c}\\ \\ \\vec{c} + \\vec{a}]$ in terms of $[\\vec{a}\\ \\vec{b}\\ \\vec{c}]$?',
    options: [
      '$2[\\vec{a}\\ \\vec{b}\\ \\vec{c}]$',
      '$[\\vec{a}\\ \\vec{b}\\ \\vec{c}]$',
      '$0$',
      '$3[\\vec{a}\\ \\vec{b}\\ \\vec{c}]$',
    ],
    correctAnswer: 0,
    solution:
      'Expanding via linearity of the determinant/triple product leaves $2[\\vec{a}\\ \\vec{b}\\ \\vec{c}]$.',
  },
  {
    id: 'MAT-VEC-A09',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Find the perpendicular distance from the origin to the plane passing through $(3, 0, 0)$, $(0, 3, 0)$, and $(0, 0, 6)$.',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'Plane equation: $\\frac{x}{3} + \\frac{y}{3} + \\frac{z}{6} = 1 \\implies 2x + 2y + z = 6$. Distance from origin $= \\frac{6}{\\sqrt{2^2 + 2^2 + 1^2}} = \\frac{6}{3} = 2$.',
  },
  {
    id: 'MAT-VEC-A10',
    subject: 'Mathematics',
    chapter: 'Differential Equations, Vectors & 3D',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For the homogeneous differential equation $\\dfrac{dy}{dx} = \\dfrac{y}{x} + \\tan\\left(\\dfrac{y}{x}\\right)$, substituting $y = vx$ yields the solution ($C$ is a constant):',
    options: [
      '$\\sin(y/x) = C x$',
      '$\\cos(y/x) = C x$',
      '$\\tan(y/x) = C x$',
      '$y = C x$',
    ],
    correctAnswer: 0,
    solution:
      '$v + x\\frac{dv}{dx} = v + \\tan v \\implies \\cot v\\,dv = \\frac{dx}{x} \\implies \\ln|\\sin v| = \\ln|x| + \\ln C \\implies \\sin(y/x) = Cx$.',
  },
];

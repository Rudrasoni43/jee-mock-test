/**
 * ============================================================================
 * PHYSICS QUESTION BANK (200 Questions: 10 Chapters × 20 Questions each)
 * 10 JEE Main + 10 JEE Advanced per chapter
 * ============================================================================
 */
export const PHYSICS_QUESTIONS = [
  // =========================================================================
  // CHAPTER 1: Kinematics & Laws of Motion (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'PHY-KIN-M01',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A projectile is launched from horizontal ground with speed $u = 20\\text{ m/s}$ at $\\theta = 60^\\circ$ with the horizontal ($g = 10\\text{ m/s}^2$). What is the radius of curvature of its trajectory at the highest point?',
    options: ['$10\\text{ m}$', '$20\\text{ m}$', '$5\\text{ m}$', '$40\\text{ m}$'],
    correctAnswer: 0,
    solution:
      'At the highest point, vertical velocity is zero and horizontal speed is $v = u\\cos 60^\\circ = 10\\text{ m/s}$. Normal acceleration is $a_n = g = 10\\text{ m/s}^2$. Thus $R = \\frac{v^2}{g} = \\frac{100}{10} = 10\\text{ m}$.',
  },
  {
    id: 'PHY-KIN-M02',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A particle starts from rest at $t = 0$ and moves along a straight line with acceleration $a(t) = (6t - 6)\\text{ m/s}^2$. Find the total distance (in $\\text{m}$) travelled in the interval $t = 0$ to $t = 3\\text{ s}$.',
    correctAnswer: 8,
    tolerance: 0,
    solution:
      '$v(t) = \\int_0^t (6\\tau - 6)\\,d\\tau = 3t^2 - 6t = 3t(t-2)$, which changes sign at $t = 2\\text{ s}$. Displacement $x(t) = t^3 - 3t^2$, giving $x(2) = -4\\text{ m}$ and $x(3) = 0\\text{ m}$. Total distance $= |-4| + |0 - (-4)| = 8\\text{ m}$.',
  },
  {
    id: 'PHY-KIN-M03',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A car covers the first half of a straight distance at speed $40\\text{ km/h}$ and the second half at speed $60\\text{ km/h}$. What is its average speed over the entire journey?',
    options: ['$48\\text{ km/h}$', '$50\\text{ km/h}$', '$52\\text{ km/h}$', '$45\\text{ km/h}$'],
    correctAnswer: 0,
    solution:
      'For equal distances, average speed is the harmonic mean:\n$$v_{\\text{avg}} = \\frac{2 v_1 v_2}{v_1 + v_2} = \\frac{2 \\times 40 \\times 60}{40 + 60} = 48\\text{ km/h}$$',
  },
  {
    id: 'PHY-KIN-M04',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A swimmer can swim at $5\\text{ km/h}$ in still water and wishes to cross a $1\\text{ km}$ wide river flowing at $3\\text{ km/h}$ along the shortest path. How much time (in minutes) will the crossing take?',
    options: ['$15\\text{ min}$', '$12\\text{ min}$', '$20\\text{ min}$', '$10\\text{ min}$'],
    correctAnswer: 0,
    solution:
      'For the shortest path (zero drift), resultant velocity perpendicular to flow is $v_\\perp = \\sqrt{5^2 - 3^2} = 4\\text{ km/h}$. Time $t = \\frac{1\\text{ km}}{4\\text{ km/h}} = 0.25\\text{ h} = 15\\text{ min}$.',
  },
  {
    id: 'PHY-KIN-M05',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A block of mass $4\\text{ kg}$ rests on a rough horizontal floor ($\\mu_s = 0.5, \\mu_k = 0.4$). A horizontal force $F = 24\\text{ N}$ is applied to it ($g = 10\\text{ m/s}^2$). Find the acceleration of the block in $\\text{m/s}^2$.',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'Limiting friction $f_{\\max} = \\mu_s mg = 0.5 \\times 4 \\times 10 = 20\\text{ N} < 24\\text{ N}$, so the block slides. Kinetic friction $f_k = \\mu_k mg = 0.4 \\times 40 = 16\\text{ N}$. Acceleration $a = \\frac{24 - 16}{4} = 2\\text{ m/s}^2$.',
  },
  {
    id: 'PHY-KIN-M06',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Two blocks of masses $4\\text{ kg}$ and $6\\text{ kg}$ are connected by a light inextensible string over a smooth massless pulley (Atwood machine). Taking $g = 10\\text{ m/s}^2$, what is the tension in the string?',
    options: ['$48\\text{ N}$', '$50\\text{ N}$', '$24\\text{ N}$', '$40\\text{ N}$'],
    correctAnswer: 0,
    solution:
      'Tension in an Atwood machine is $T = \\frac{2 m_1 m_2}{m_1 + m_2} g = \\frac{2 \\times 4 \\times 6}{10} \\times 10 = 48\\text{ N}$.',
  },
  {
    id: 'PHY-KIN-M07',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A ball is thrown vertically upward with speed $30\\text{ m/s}$ ($g = 10\\text{ m/s}^2$). What is the distance travelled by the ball in the $3^{\\text{rd}}$ second of its motion?',
    options: ['$5\\text{ m}$', '$15\\text{ m}$', '$25\\text{ m}$', '$0\\text{ m}$'],
    correctAnswer: 0,
    solution:
      'Time to reach maximum height is $t = u/g = 3\\text{ s}$. Distance in $n^{\\text{th}}$ second during ascent: $s_n = u - \\frac{g}{2}(2n - 1) = 30 - 5(5) = 5\\text{ m}$.',
  },
  {
    id: 'PHY-KIN-M08',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A projectile has a horizontal range equal to $4\\sqrt{3}$ times its maximum height. Find the angle of projection (in degrees) above the horizontal.',
    correctAnswer: 30,
    tolerance: 0,
    solution:
      'We know $R = \\frac{u^2\\sin 2\\theta}{g}$ and $H = \\frac{u^2\\sin^2\\theta}{2g}$, so $\\frac{R}{H} = \\frac{4}{\\tan\\theta}$. Setting $\\frac{4}{\\tan\\theta} = 4\\sqrt{3}$ gives $\\tan\\theta = \\frac{1}{\\sqrt{3}} \\implies \\theta = 30^\\circ$.',
  },
  {
    id: 'PHY-KIN-M09',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A lift of mass $1000\\text{ kg}$ moves upward with an acceleration of $2\\text{ m/s}^2$. Taking $g = 10\\text{ m/s}^2$, what is the tension in the supporting cable?',
    options: ['$12000\\text{ N}$', '$8000\\text{ N}$', '$10000\\text{ N}$', '$2000\\text{ N}$'],
    correctAnswer: 0,
    solution:
      'By Newton’s second law: $T - mg = ma \\implies T = m(g + a) = 1000(10 + 2) = 12000\\text{ N}$.',
  },
  {
    id: 'PHY-KIN-M10',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A bullet moving at $200\\text{ m/s}$ penetrates $4\\text{ cm}$ into a wooden block before stopping. Assuming uniform retardation, how far (in $\\text{cm}$) would it penetrate if its initial speed were $300\\text{ m/s}$?',
    correctAnswer: 9,
    tolerance: 0,
    solution:
      'Stopping distance $s = \\frac{u^2}{2a} \\propto u^2$. Therefore $\\frac{s_2}{s_1} = \\left(\\frac{300}{200}\\right)^2 = \\frac{9}{4}$, so $s_2 = \\frac{9}{4} \\times 4 = 9\\text{ cm}$.',
  },
  {
    id: 'PHY-KIN-A01',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'Irodov / JEE Adv Style',
    question:
      'A smooth wedge of mass $M$ with inclination $\\theta$ rests on a smooth horizontal floor. A block of mass $m$ is released from rest on the inclined face. Which of the following statements is/are correct?',
    options: [
      'Normal reaction between block and wedge is $\\dfrac{Mmg\\cos\\theta}{M + m\\sin^2\\theta}$',
      'Horizontal acceleration of the wedge is $\\dfrac{mg\\sin\\theta\\cos\\theta}{M + m\\sin^2\\theta}$',
      'If $M = m$ and $\\theta = 45^\\circ$, the acceleration of the wedge is $g/3$',
      'The normal reaction is independent of $M$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'In the wedge frame, $N + m a_w \\sin\\theta = mg\\cos\\theta$ and for the wedge $N\\sin\\theta = M a_w$. Solving yields $N = \\frac{Mmg\\cos\\theta}{M + m\\sin^2\\theta}$ and $a_w = \\frac{mg\\sin\\theta\\cos\\theta}{M + m\\sin^2\\theta}$. Setting $M=m, \\theta=45^\\circ$ gives $a_w = g/3$.',
  },
  {
    id: 'PHY-KIN-A02',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Irodov Style',
    question:
      'A uniform chain of length $L = 10\\text{ m}$ rests on a smooth table with $l_0 = 6\\text{ m}$ hanging over the edge. Released from rest ($g = 10\\text{ m/s}^2$), find its speed (in $\\text{m/s}$) when it completely leaves the table.',
    correctAnswer: 8,
    tolerance: 0,
    solution:
      'Loss in gravitational PE equals gain in KE:\n$$\\frac{1}{2}\\lambda L v^2 = \\frac{1}{2}\\lambda g (L^2 - l_0^2) \\implies v = \\sqrt{\\frac{10}{10}(100 - 36)} = 8\\text{ m/s}$$',
  },
  {
    id: 'PHY-KIN-A03',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A particle moves in the $x$-$y$ plane under velocity $\\vec{v} = a\\hat{i} + b x\\hat{j}$, where $a, b$ are positive constants. At $t = 0$, it passes through the origin. What is the equation of its trajectory?',
    options: [
      '$y = \\dfrac{b x^2}{2a}$',
      '$y = \\dfrac{b x^2}{a}$',
      '$y = \\dfrac{a x^2}{2b}$',
      '$x = \\dfrac{b y^2}{2a}$',
    ],
    correctAnswer: 0,
    solution:
      '$\\frac{dx}{dt} = a \\implies x = at$. Also $\\frac{dy}{dt} = bx = abt \\implies y = \\frac{1}{2}abt^2 = \\frac{b x^2}{2a}$.',
  },
  {
    id: 'PHY-KIN-A04',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Irodov Style',
    question:
      'A rod of length $5\\text{ m}$ leans against a vertical wall and horizontal floor. At the instant the lower end is $4\\text{ m}$ from the wall and slides away at $3\\text{ m/s}$, find the downward speed (in $\\text{m/s}$) of the upper end.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      'Constraint: $x^2 + y^2 = 5^2$. At $x = 4$, $y = 3\\text{ m}$. Differentiating: $x\\dot{x} + y\\dot{y} = 0 \\implies |\\dot{y}| = \\frac{x}{y}\\dot{x} = \\frac{4}{3} \\times 3 = 4\\text{ m/s}$.',
  },
  {
    id: 'PHY-KIN-A05',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Two particles are projected simultaneously from the top and bottom of a vertical tower of height $H$ such that they collide mid-air. Particle 1 is projected horizontally with speed $u_1$ from the top, and Particle 2 is projected at angle $\\theta$ above horizontal with speed $u_2$ from the bottom. Which condition must hold?',
    options: [
      '$u_2\\cos\\theta = u_1$',
      '$u_2\\sin\\theta = u_1$',
      '$u_2 = u_1$',
      '$u_2\\tan\\theta = u_1$',
    ],
    correctAnswer: 0,
    solution:
      'Both start at $x = 0$ and suffer the same vertical acceleration $g$. To share the same $x(t)$ at collision time $t > 0$, their horizontal velocity components must be equal: $u_2\\cos\\theta = u_1$.',
  },
  {
    id: 'PHY-KIN-A06',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A block of mass $2\\text{ kg}$ sits on top of a $4\\text{ kg}$ plank resting on a smooth horizontal floor. Friction coefficient between block and plank is $\\mu = 0.5$ ($g = 10\\text{ m/s}^2$). Find the maximum horizontal force $F$ (in $\\text{N}$) that can be applied to the $4\\text{ kg}$ plank without the $2\\text{ kg}$ block slipping on it.',
    correctAnswer: 30,
    tolerance: 0,
    solution:
      'Maximum acceleration that friction can impart to the upper $2\\text{ kg}$ block is $a_{\\max} = \\mu g = 0.5 \\times 10 = 5\\text{ m/s}^2$. For the combined system to move together at $a_{\\max}$, $F_{\\max} = (2 + 4) \\times 5 = 30\\text{ N}$.',
  },
  {
    id: 'PHY-KIN-A07',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'Irodov Style',
    question:
      'A particle is projected up an inclined plane of inclination $\\beta$ with speed $u$ at angle $\\alpha$ with the incline. Which statements are correct?',
    options: [
      'Time of flight on the incline is $\\dfrac{2u\\sin\\alpha}{g\\cos\\beta}$',
      'For maximum range up the incline, $\\alpha = \\dfrac{\\pi}{4} - \\dfrac{\\beta}{2}$',
      'At maximum height from the incline, velocity perpendicular to the incline is zero',
      'The acceleration parallel to the incline is zero',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Components of $g$: $g_\\perp = g\\cos\\beta$ and $g_\\parallel = -g\\sin\\beta$. Setting $y_{\\text{incline}}(T) = 0$ gives $T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}$. Range up the incline is $R = \\frac{u^2}{g\\cos^2\\beta}[\\sin(2\\alpha + \\beta) - \\sin\\beta]$, maximized when $2\\alpha + \\beta = \\pi/2 \\implies \\alpha = \\frac{\\pi}{4} - \\frac{\\beta}{2}$.',
  },
  {
    id: 'PHY-KIN-A08',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A $1\\text{ kg}$ block rests on a rough incline of angle $37^\\circ$ ($\\sin 37^\\circ = 0.6, \\cos 37^\\circ = 0.8$, $g = 10\\text{ m/s}^2$, $\\mu_s = 0.5$). Find the minimum force $F$ (in $\\text{N}$) applied parallel to and up the incline to keep the block from sliding down.',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'Downward gravity component $= mg\\sin 37^\\circ = 10(0.6) = 6\\text{ N}$. Maximum static friction up the incline $= \\mu_s mg\\cos 37^\\circ = 0.5(10)(0.8) = 4\\text{ N}$. Minimum external force up the incline $= 6 - 4 = 2\\text{ N}$.',
  },
  {
    id: 'PHY-KIN-A09',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Irodov Style',
    question:
      'Two ships $A$ and $B$ are initially at $(0, 0)$ and $(d, 0)$. Ship $A$ moves along $+y$ with speed $v$ and ship $B$ moves along $-x$ with speed $v$. What is the minimum distance between them during their motion?',
    options: [
      '$\\dfrac{d}{\\sqrt{2}}$',
      '$\\dfrac{d}{2}$',
      '$d$',
      '$\\dfrac{d}{2\\sqrt{2}}$',
    ],
    correctAnswer: 0,
    solution:
      'In the frame of $A$, $\\vec{v}_{BA} = -v\\hat{i} - v\\hat{j}$, which makes an angle of $45^\\circ$ with the initial separation vector $-d\\hat{i}$. Shortest distance $= d\\sin 45^\\circ = \\frac{d}{\\sqrt{2}}$.',
  },
  {
    id: 'PHY-KIN-A10',
    subject: 'Physics',
    chapter: 'Kinematics & Laws of Motion',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'A particle moves along the $x$-axis with position $x(t) = t^3 - 6t^2 + 9t$ (SI units). Match each quantity in Column I with its value in Column II.',
    matrixRows: [
      'A. Acceleration at $t = 2\\text{ s}$',
      'B. Velocity at $t = 2\\text{ s}$',
      'C. Total distance travelled in $t \\in [0, 3]\\text{ s}$',
      'D. Net displacement in $t \\in [0, 3]\\text{ s}$',
    ],
    matrixCols: ['p. $0$', 'q. $-3\\text{ m/s}$', 'r. $8\\text{ m}$', 's. $0\\text{ m/s}^2$'],
    correctAnswer: {
      A: ['p', 's'],
      B: ['q'],
      C: ['r'],
      D: ['p'],
    },
    solution:
      '$v(t) = 3t^2 - 12t + 9 = 3(t-1)(t-3)$, $a(t) = 6t - 12$.\n- **A**: $a(2) = 0\\text{ m/s}^2$ (**p, s**).\n- **B**: $v(2) = 12 - 24 + 9 = -3\\text{ m/s}$ (**q**).\n- **C**: Turns at $t=1\\text{ s}$ ($x(1) = 4\\text{ m}$) and $x(3) = 0\\text{ m}$, so distance $= 4 + 4 = 8\\text{ m}$ (**r**).\n- **D**: $x(3) - x(0) = 0$ (**p**).',
  },

  // =========================================================================
  // CHAPTER 2: Work, Energy & Rotational Dynamics (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'PHY-ROT-M01',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A solid sphere of mass $M$ and radius $R$ rolls without slipping down an incline of angle $\\theta$. What is the linear acceleration of its centre of mass?',
    options: [
      '$\\dfrac{5}{7}g\\sin\\theta$',
      '$\\dfrac{2}{3}g\\sin\\theta$',
      '$\\dfrac{1}{2}g\\sin\\theta$',
      '$\\dfrac{5}{6}g\\sin\\theta$',
    ],
    correctAnswer: 0,
    solution:
      'For pure rolling, $a = \\frac{g\\sin\\theta}{1 + I/(MR^2)}$. With $I = \\frac{2}{5}MR^2$, $a = \\frac{5}{7}g\\sin\\theta$.',
  },
  {
    id: 'PHY-ROT-M02',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A uniform rod of mass $3\\text{ kg}$ and length $L = 1.2\\text{ m}$ is hinged at one end and released from a horizontal position ($g = 10\\text{ m/s}^2$). Find its angular speed (in $\\text{rad/s}$) when it becomes vertical.',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      '$Mg\\frac{L}{2} = \\frac{1}{2}\\left(\\frac{1}{3}ML^2\\right)\\omega^2 \\implies \\omega = \\sqrt{\\frac{3g}{L}} = \\sqrt{\\frac{30}{1.2}} = 5\\text{ rad/s}$.',
  },
  {
    id: 'PHY-ROT-M03',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A force $\\vec{F} = (3\\hat{i} + 4\\hat{j})\\text{ N}$ displaces a particle from $(1, 2)\\text{ m}$ to $(4, 6)\\text{ m}$. How much work is done by this force?',
    options: ['$25\\text{ J}$', '$20\\text{ J}$', '$15\\text{ J}$', '$30\\text{ J}$'],
    correctAnswer: 0,
    solution:
      '$\\Delta\\vec{r} = (4-1)\\hat{i} + (6-2)\\hat{j} = 3\\hat{i} + 4\\hat{j}$. Work $W = \\vec{F}\\cdot\\Delta\\vec{r} = 9 + 16 = 25\\text{ J}$.',
  },
  {
    id: 'PHY-ROT-M04',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A wheel rotating at $600\\text{ rpm}$ is brought to rest uniformly in $10\\text{ s}$. How many revolutions does it make before stopping?',
    correctAnswer: 50,
    tolerance: 0,
    solution:
      'Initial frequency $f_0 = \\frac{600}{60} = 10\\text{ rev/s}$, final $f = 0$. Average frequency $= 5\\text{ rev/s}$, so revolutions $= 5 \\times 10 = 50$.',
  },
  {
    id: 'PHY-ROT-M05',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A particle of mass $m$ moves along a circle of radius $r$ with speed increasing with time as $v = kt$. What is the instantaneous power delivered to the particle at time $t$?',
    options: ['$m k^2 t$', '$\\dfrac{1}{2}m k^2 t$', '$m k t^2$', '$0$'],
    correctAnswer: 0,
    solution:
      'Tangential acceleration $a_t = \\frac{dv}{dt} = k$. Power $P = F_t v = (mk)(kt) = mk^2 t$.',
  },
  {
    id: 'PHY-ROT-M06',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the moment of inertia of a uniform circular disc of mass $M$ and radius $R$ about a tangent lying in its plane?',
    options: [
      '$\\dfrac{5}{4}MR^2$',
      '$\\dfrac{3}{2}MR^2$',
      '$\\dfrac{1}{4}MR^2$',
      '$\\dfrac{1}{2}MR^2$',
    ],
    correctAnswer: 0,
    solution:
      'Moment of inertia about a diameter is $\\frac{1}{4}MR^2$. By parallel axis theorem, $I_{\\text{tangent}} = \\frac{1}{4}MR^2 + MR^2 = \\frac{5}{4}MR^2$.',
  },
  {
    id: 'PHY-ROT-M07',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A $2\\text{ kg}$ ball moving at $6\\text{ m/s}$ collides head-on and elastically with a stationary $4\\text{ kg}$ ball. Find the speed (in $\\text{m/s}$) of the $4\\text{ kg}$ ball after collision.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      'For elastic head-on collision with stationary target: $v_2 = \\frac{2m_1 u_1}{m_1 + m_2} = \\frac{2(2)(6)}{2 + 4} = 4\\text{ m/s}$.',
  },
  {
    id: 'PHY-ROT-M08',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A uniform disc of mass $M$ and radius $R$ rolls without slipping with centre-of-mass speed $v$. What fraction of its total kinetic energy is rotational?',
    options: ['$1/3$', '$1/2$', '$2/3$', '$2/5$'],
    correctAnswer: 0,
    solution:
      '$K_{\\text{trans}} = \\frac{1}{2}Mv^2$ and $K_{\\text{rot}} = \\frac{1}{2}(\\frac{1}{2}MR^2)(v/R)^2 = \\frac{1}{4}Mv^2$. Total $K = \\frac{3}{4}Mv^2$, so fraction $= \\frac{1/4}{3/4} = \\frac{1}{3}$.',
  },
  {
    id: 'PHY-ROT-M09',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A spring of stiffness $k = 800\\text{ N/m}$ is compressed by $0.1\\text{ m}$ and releases a $0.5\\text{ kg}$ block onto a smooth horizontal surface. Find the maximum speed (in $\\text{m/s}$) attained by the block.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      'By energy conservation: $\\frac{1}{2}kx^2 = \\frac{1}{2}mv^2 \\implies v = x\\sqrt{\\frac{k}{m}} = 0.1\\sqrt{\\frac{800}{0.5}} = 0.1 \\times 40 = 4\\text{ m/s}$.',
  },
  {
    id: 'PHY-ROT-M10',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A force $\\vec{F} = (2\\hat{i} - 3\\hat{j} + \\hat{k})\\text{ N}$ acts at position $\\vec{r} = (\\hat{i} + \\hat{j} - \\hat{k})\\text{ m}$ relative to the origin. What is the torque $\\vec{\\tau}$ about the origin?',
    options: [
      '$-2\\hat{i} - 3\\hat{j} - 5\\hat{k}\\text{ N}\\cdot\\text{m}$',
      '$2\\hat{i} + 3\\hat{j} + 5\\hat{k}\\text{ N}\\cdot\\text{m}$',
      '$-2\\hat{i} + 3\\hat{j} - 5\\hat{k}\\text{ N}\\cdot\\text{m}$',
      '$-4\\hat{i} - 3\\hat{j} - 5\\hat{k}\\text{ N}\\cdot\\text{m}$',
    ],
    correctAnswer: 0,
    solution:
      '$\\vec{\\tau} = \\vec{r} \\times \\vec{F} = (1\\cdot 1 - (-1)(-3))\\hat{i} - (1\\cdot 1 - (-1)(2))\\hat{j} + (1(-3) - 1(2))\\hat{k} = -2\\hat{i} - 3\\hat{j} - 5\\hat{k}\\text{ N}\\cdot\\text{m}$.',
  },
  {
    id: 'PHY-ROT-A01',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A uniform circular disc of mass $M$ and radius $R$ on a rough horizontal surface receives a horizontal impulse $J$ at height $h$ ($0 \\le h \\le R$) above its centre, giving $v_0 = J/M$. Which statements are correct?',
    options: [
      'Pure rolling begins immediately if $h = R/2$',
      'If $h > R/2$, kinetic friction acts forward during slipping',
      'Final pure rolling velocity is $\\dfrac{2}{3}v_0\\left(1 + \\dfrac{h}{R}\\right)$',
      'If $h = R$, final speed is $v_0$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Contact point speed $v_P = v_0(1 - 2h/R)$, which is zero at $h = R/2$ and negative (backward slip) for $h > R/2$, causing forward friction. Conserving angular momentum about the ground contact line yields $Mv_0(R + h) = \\frac{3}{2}MvR \\implies v = \\frac{2}{3}v_0(1 + h/R)$.',
  },
  {
    id: 'PHY-ROT-A02',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Irodov Style',
    question:
      'A solid cylinder of mass $m = 3\\text{ kg}$ rolls without slipping on a horizontal floor while its axle is pulled horizontally by a force $F = 9\\text{ N}$. Find the acceleration (in $\\text{m/s}^2$) of its centre of mass.',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'Equations: $F - f = ma$ and $fR = I\\alpha = \\frac{1}{2}mR^2(a/R) \\implies f = \\frac{1}{2}ma$. Thus $F = \\frac{3}{2}ma \\implies a = \\frac{2F}{3m} = \\frac{18}{9} = 2\\text{ m/s}^2$.',
  },
  {
    id: 'PHY-ROT-A03',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A uniform rod of mass $M$ and length $L$ rests on a smooth horizontal table. A particle of mass $m = M$ moving horizontally at speed $v_0$ perpendicular to the rod strikes one end and sticks to it. What is the angular velocity of the system immediately after collision?',
    options: [
      '$\\dfrac{3v_0}{5L}$',
      '$\\dfrac{6v_0}{5L}$',
      '$\\dfrac{3v_0}{2L}$',
      '$\\dfrac{v_0}{2L}$',
    ],
    correctAnswer: 1,
    solution:
      'New CM is at distance $d = \\frac{M(L/2)}{M + M} = \\frac{L}{4}$ from the rod centre. Angular momentum about CM before collision: $L_i = M v_0 (L/4)$.\nTotal $I_{\\text{CM}} = \\left(\\frac{ML^2}{12} + M\\frac{L^2}{16}\\right) + M\\left(\\frac{L}{4}\\right)^2 = \\frac{5}{24}ML^2$.\nThus $\\omega = \\frac{L_i}{I_{\\text{CM}}} = \\frac{M v_0 L / 4}{5ML^2 / 24} = \\frac{6v_0}{5L}$.',
  },
  {
    id: 'PHY-ROT-A04',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A small block slides from rest from the top of a smooth fixed sphere of radius $R = 3\\text{ m}$ ($g = 10\\text{ m/s}^2$). At what vertical height (in $\\text{m}$) above the centre of the sphere does the block lose contact with the sphere?',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'At angle $\\theta$ from vertical, $mg\\cos\\theta - N = \\frac{mv^2}{R}$ and $\\frac{1}{2}mv^2 = mgR(1 - \\cos\\theta)$. Setting $N = 0$ gives $\\cos\\theta = \\frac{2}{3}$. Height above centre $= R\\cos\\theta = 3 \\times \\frac{2}{3} = 2\\text{ m}$.',
  },
  {
    id: 'PHY-ROT-A05',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'Irodov Style',
    question:
      'A particle of mass $m$ is attached to a light inextensible string of length $L$ and whirled in a vertical circle. At the lowest point, it is given horizontal speed $u = \\sqrt{3.5 g L}$. Which of the following statements are true?',
    options: [
      'The particle leaves the circular path before reaching the highest point',
      'Tension in the string vanishes when the string makes an angle $\\cos^{-1}(-1/2) = 120^\\circ$ with the downward vertical',
      'At the instant tension becomes zero, the speed of the particle is $\\sqrt{gL/2}$',
      'The particle completes the full vertical circle',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'At angle $\\theta$ from lowest point, $v^2 = u^2 - 2gL(1 - \\cos\\theta) = 1.5gL + 2gL\\cos\\theta$. Tension $T = mg\\cos\\theta + \\frac{mv^2}{L} = mg(1.5 + 3\\cos\\theta)$. Setting $T = 0$ gives $\\cos\\theta = -0.5 \\implies \\theta = 120^\\circ$, and $v = \\sqrt{gL(-\\cos\\theta)} = \\sqrt{gL/2}$.',
  },
  {
    id: 'PHY-ROT-A06',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'From a uniform circular disc of radius $R = 6\\text{ m}$, a concentric circular hole? No: a circular hole of radius $R/2 = 3\\text{ m}$ is cut out such that its circumference passes through the centre of the original disc. Find the distance (in $\\text{m}$) of the centre of mass of the remaining lamina from the original centre.',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      'Area of original disc $A_1 = \\pi R^2$ at $x_1 = 0$. Cut-out disc has $A_2 = \\pi (R/2)^2 = A_1/4$ at $x_2 = R/2 = 3\\text{ m}$. By negative mass superposition:\n$$|x_{\\text{CM}}| = \\frac{A_2 x_2}{A_1 - A_2} = \\frac{(1/4)(3)}{3/4} = 1\\text{ m}$$',
  },
  {
    id: 'PHY-ROT-A07',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Irodov Style',
    question:
      'A uniform solid sphere of radius $R$ and mass $M$ has a moment of inertia $I_0 = \\frac{2}{5}MR^2$ about a diameter. What is its moment of inertia about an axis at perpendicular distance $d = \\frac{R}{\\sqrt{5}}$ from the centre?',
    options: [
      '$\\dfrac{3}{5}MR^2$',
      '$\\dfrac{2}{5}MR^2$',
      '$\\dfrac{4}{5}MR^2$',
      '$MR^2$',
    ],
    correctAnswer: 0,
    solution:
      'By parallel axis theorem: $I = I_0 + Md^2 = \\frac{2}{5}MR^2 + M\\left(\\frac{R^2}{5}\\right) = \\frac{3}{5}MR^2$.',
  },
  {
    id: 'PHY-ROT-A08',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A ring, a disc, and a solid sphere of identical radius $R$ roll without slipping down an incline of height $h = 7\\text{ m}$ starting from rest ($g = 10\\text{ m/s}^2$). Find the square of the speed (in $\\text{m}^2/\\text{s}^2$) of the solid sphere at the bottom.',
    correctAnswer: 100,
    tolerance: 0,
    solution:
      '$mgh = \\frac{1}{2}mv^2\\left(1 + \\frac{I}{mR^2}\\right) \\implies v^2 = \\frac{2gh}{1 + 2/5} = \\frac{10gh}{7} = \\frac{10 \\times 10 \\times 7}{7} = 100\\text{ m}^2/\\text{s}^2$.',
  },
  {
    id: 'PHY-ROT-A09',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Irodov Style',
    question:
      'A spool of outer radius $R$ and inner axle radius $r$ rests on a rough floor. A thread wound around the inner axle is pulled horizontally to the right with force $F$ from the bottom of the axle. Which way will the spool roll without slipping?',
    options: [
      'Always to the right',
      'Always to the left',
      'To the right only if $r > R/2$',
      'It remains stationary',
    ],
    correctAnswer: 0,
    solution:
      'Taking torque about the instantaneous axis of rotation (bottom contact point with ground): the line of action of the horizontal force at the bottom of the inner axle lies ABOVE the ground contact point (at height $R - r > 0$), producing a clockwise torque. Thus the spool accelerates and rolls to the right.',
  },
  {
    id: 'PHY-ROT-A10',
    subject: 'Physics',
    chapter: 'Work, Energy & Rotational Dynamics',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'A uniform body of mass $M$ and radius $R$ rolls purely down an incline of angle $\\theta$. Match the body in Column I with its rolling acceleration in Column II.',
    matrixRows: [
      'A. Thin spherical shell',
      'B. Solid cylinder',
      'C. Thin circular ring',
      'D. Solid sphere',
    ],
    matrixCols: [
      'p. $\\frac{5}{7}g\\sin\\theta$',
      'q. $\\frac{2}{3}g\\sin\\theta$',
      'r. $\\frac{3}{5}g\\sin\\theta$',
      's. $\\frac{1}{2}g\\sin\\theta$',
    ],
    correctAnswer: {
      A: ['r'],
      B: ['q'],
      C: ['s'],
      D: ['p'],
    },
    solution:
      'Using $a = \\frac{g\\sin\\theta}{1 + k^2/R^2}$:\n- **A (Shell, $2/3$)**: $\\frac{3}{5}g\\sin\\theta$ (**r**).\n- **B (Solid cylinder, $1/2$)**: $\\frac{2}{3}g\\sin\\theta$ (**q**).\n- **C (Ring, $1$)**: $\\frac{1}{2}g\\sin\\theta$ (**s**).\n- **D (Solid sphere, $2/5$)**: $\\frac{5}{7}g\\sin\\theta$ (**p**).',
  },

  // =========================================================================
  // CHAPTER 3: Gravitation, Fluids & SHM (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'PHY-GFS-M01',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Escape velocity from Earth is $v_e$. A planet has twice the radius of Earth and half its mean density. What is the escape velocity from this planet?',
    options: ['$\\sqrt{2}\\,v_e$', '$2v_e$', '$v_e/\\sqrt{2}$', '$v_e$'],
    correctAnswer: 0,
    solution:
      '$v_e = \\sqrt{\\frac{8\\pi G \\rho R^2}{3}} \\propto R\\sqrt{\\rho}$, so $v_p = v_e \\cdot 2 \\cdot \\frac{1}{\\sqrt{2}} = \\sqrt{2}\\,v_e$.',
  },
  {
    id: 'PHY-GFS-M02',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Two ideal springs $k_1 = 300\\text{ N/m}$ and $k_2 = 600\\text{ N/m}$ are connected in series to a $2\\text{ kg}$ block on a smooth floor. Find the angular frequency $\\omega$ (in $\\text{rad/s}$) of SHM.',
    correctAnswer: 10,
    tolerance: 0,
    solution:
      '$k_{\\text{eq}} = \\frac{300 \\times 600}{900} = 200\\text{ N/m}$. $\\omega = \\sqrt{\\frac{200}{2}} = 10\\text{ rad/s}$.',
  },
  {
    id: 'PHY-GFS-M03',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'At what depth $d$ below the surface of Earth (radius $R$) does the acceleration due to gravity become $25\\%$ of its surface value?',
    options: ['$3R/4$', '$R/4$', '$R/2$', '$2R/3$'],
    correctAnswer: 0,
    solution:
      '$g_d = g\\left(1 - \\frac{d}{R}\\right) = \\frac{g}{4} \\implies \\frac{d}{R} = \\frac{3}{4} \\implies d = \\frac{3R}{4}$.',
  },
  {
    id: 'PHY-GFS-M04',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Water flows through a horizontal pipe of varying cross-section. At a point where speed is $2\\text{ m/s}$, gauge pressure is $10\\text{ kPa}$. Find the gauge pressure (in $\\text{kPa}$) where the cross-sectional area is halved ($\\rho = 1000\\text{ kg/m}^3$).',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      'By continuity, $v_2 = 2v_1 = 4\\text{ m/s}$. Bernoulli’s equation: $P_1 + \\frac{1}{2}\\rho v_1^2 = P_2 + \\frac{1}{2}\\rho v_2^2 \\implies P_2 = 10000 + 500(4 - 16) = 4000\\text{ Pa} = 4\\text{ kPa}$.',
  },
  {
    id: 'PHY-GFS-M05',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In a simple harmonic motion of amplitude $A$, at what displacement $x$ from the mean position is the kinetic energy equal to $3$ times the potential energy?',
    options: ['$A/2$', '$A/\\sqrt{2}$', '$A/4$', '$\\sqrt{3}A/2$'],
    correctAnswer: 0,
    solution:
      '$K = 3U \\implies E - U = 3U \\implies E = 4U \\implies \\frac{1}{2}kA^2 = 4\\left(\\frac{1}{2}kx^2\\right) \\implies x = \\frac{A}{2}$.',
  },
  {
    id: 'PHY-GFS-M06',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A spherical raindrop of radius $r$ falls through air with terminal velocity $v_T$. If $8$ such identical drops coalesce into a single big drop, what is the new terminal velocity?',
    options: ['$4v_T$', '$2v_T$', '$8v_T$', '$v_T$'],
    correctAnswer: 0,
    solution:
      'Volume conservation gives $R^3 = 8r^3 \\implies R = 2r$. Terminal velocity $v_T \\propto r^2$, so $v_T\' = 2^2 v_T = 4v_T$.',
  },
  {
    id: 'PHY-GFS-M07',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A satellite orbits a planet in a circular orbit of radius $R$ with period $T = 4\\text{ hours}$. What will be the orbital period (in hours) in a circular orbit of radius $4R$?',
    correctAnswer: 32,
    tolerance: 0,
    solution:
      'By Kepler’s third law, $T^2 \\propto R^3 \\implies \\frac{T_2}{T_1} = \\left(\\frac{4R}{R}\\right)^{3/2} = 8 \\implies T_2 = 8 \\times 4 = 32\\text{ hours}$.',
  },
  {
    id: 'PHY-GFS-M08',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Two capillary tubes of radii $r$ and $2r$ are dipped vertically in water. If water rises to height $h$ in the narrower tube, what is the rise in the wider tube?',
    options: ['$h/2$', '$2h$', '$h/4$', '$4h$'],
    correctAnswer: 0,
    solution:
      'Capillary rise $h = \\frac{2T\\cos\\theta}{\\rho g r} \\propto \\frac{1}{r}$. Doubling $r$ halves the height to $h/2$.',
  },
  {
    id: 'PHY-GFS-M09',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A block executes SHM with amplitude $5\\text{ cm}$ and maximum speed $30\\text{ cm/s}$. Find its angular frequency $\\omega$ (in $\\text{rad/s}$).',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      '$v_{\\max} = \\omega A \\implies \\omega = \\frac{30}{5} = 6\\text{ rad/s}$.',
  },
  {
    id: 'PHY-GFS-M10',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A seconds pendulum ($T = 2\\text{ s}$ on Earth’s surface) is placed inside an elevator accelerating upward at $g/3$. What is its new time period?',
    options: [
      '$\\sqrt{3}\\text{ s}$',
      '$2\\sqrt{3}\\text{ s}$',
      '$\\dfrac{4}{\\sqrt{3}}\\text{ s}$',
      '$1.5\\text{ s}$',
    ],
    correctAnswer: 0,
    solution:
      'Effective gravity $g_{\\text{eff}} = g + g/3 = \\frac{4g}{3}$. Since $T \\propto \\frac{1}{\\sqrt{g_{\\text{eff}}}}$, $T\' = 2\\sqrt{\\frac{3}{4}} = \\sqrt{3}\\text{ s}$.',
  },
  {
    id: 'PHY-GFS-A01',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A cylindrical tank on the ground is filled with water to height $H = 5\\text{ m}$. A small hole is made at depth $h$ below the water surface. Find the maximum possible horizontal range (in $\\text{m}$) on the ground.',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      'Efflux speed $v = \\sqrt{2gh}$, fall time $t = \\sqrt{\\frac{2(H-h)}{g}}$, so $R = 2\\sqrt{h(H-h)} \\le H = 5\\text{ m}$ (achieved at $h = H/2$).',
  },
  {
    id: 'PHY-GFS-A02',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'Irodov / JEE Adv Style',
    question:
      'A planet of mass $M$ and radius $R$ has a narrow smooth tunnel drilled straight along a chord at perpendicular distance $d = R/2$ from its centre. A particle of mass $m$ is released from rest at one mouth of the tunnel. Which statements are true?',
    options: [
      'The particle executes SHM inside the tunnel',
      'The angular frequency of SHM is $\\sqrt{\\dfrac{GM}{R^3}}$, independent of $d$',
      'The normal reaction exerted by the tunnel wall is constant along the motion',
      'Maximum speed of the particle is $\\sqrt{\\dfrac{3GM}{4R}}$',
    ],
    correctAnswer: [0, 1, 2, 3],
    solution:
      'Restoring force along chord at displacement $x$ from chord midpoint is $F_x = -\\frac{GMm}{R^3}r \\cdot \\frac{x}{r} = -\\frac{GMm}{R^3}x$, giving SHM with $\\omega = \\sqrt{\\frac{GM}{R^3}}$. Normal force balances the constant perpendicular gravity component $\\frac{GMm}{R^3}d$. Amplitude is $A = \\sqrt{R^2 - (R/2)^2} = \\frac{\\sqrt{3}}{2}R$, so $v_{\\max} = \\omega A = \\sqrt{\\frac{3GM}{4R}}$.',
  },
  {
    id: 'PHY-GFS-A03',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A solid cube of side $L = 0.8\\text{ m}$ and relative density $0.5$ floats vertically in water ($g = 10\\text{ m/s}^2$). It is slightly depressed and released. Find the angular frequency $\\omega$ (in $\\text{rad/s}$) of small vertical oscillations.',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      'For small vertical oscillations of a floating block, $\\omega = \\sqrt{\\frac{\\rho_w g}{\\rho_b L}} = \\sqrt{\\frac{10}{0.5 \\times 0.8}} = \\sqrt{25} = 5\\text{ rad/s}$.',
  },
  {
    id: 'PHY-GFS-A04',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Irodov Style',
    question:
      'Two identical stars of mass $M$ orbit each other in a circular path under mutual gravity, maintaining a constant separation $d$. What is their orbital angular velocity $\\omega$?',
    options: [
      '$\\sqrt{\\dfrac{2GM}{d^3}}$',
      '$\\sqrt{\\dfrac{GM}{d^3}}$',
      '$\\sqrt{\\dfrac{GM}{2d^3}}$',
      '$\\sqrt{\\dfrac{4GM}{d^3}}$',
    ],
    correctAnswer: 0,
    solution:
      'Each star moves in a circle of radius $r = d/2$. Thus $M\\omega^2(d/2) = \\frac{GM^2}{d^2} \\implies \\omega = \\sqrt{\\frac{2GM}{d^3}}$.',
  },
  {
    id: 'PHY-GFS-A05',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Eight identical spherical soap bubbles of radius $1\\text{ mm}$ coalesce isothermally in vacuum to form a single bubble of radius $R$ (in $\\text{mm}$). Find $R^2$ (in $\\text{mm}^2$).',
    correctAnswer: 8,
    tolerance: 0,
    solution:
      'In vacuum (outside pressure $P_0 = 0$), inside pressure of a soap bubble is $P = \\frac{4T}{r}$, and $PV = nRT = \\text{const}$. Thus $8\\left(\\frac{4T}{r}\\cdot \\frac{4}{3}\\pi r^3\\right) = \\frac{4T}{R}\\cdot\\frac{4}{3}\\pi R^3 \\implies R^2 = 8r^2 = 8\\text{ mm}^2$.',
  },
  {
    id: 'PHY-GFS-A06',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Irodov Style',
    question:
      'A particle is projected vertically upward from Earth’s surface (radius $R$) with speed $v = \\frac{v_e}{\\sqrt{2}}$, where $v_e$ is the escape velocity. What maximum height above the surface does it reach?',
    options: ['$R$', '$2R$', '$R/2$', '$3R$'],
    correctAnswer: 0,
    solution:
      'Energy conservation: $\\frac{1}{2}m\\left(\\frac{GM}{R}\\right) - \\frac{GMm}{R} = -\\frac{GMm}{R + h} \\implies -\\frac{GMm}{2R} = -\\frac{GMm}{R+h} \\implies h = R$.',
  },
  {
    id: 'PHY-GFS-A07',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'An elliptical satellite orbit around a planet of mass $M$ has perigee distance $r_p$ and apogee distance $r_a$. Which of the following statements are correct?',
    options: [
      'Speed at perigee $v_p$ and apogee $v_a$ satisfy $v_p r_p = v_a r_a$',
      'Semi-major axis is $a = \\dfrac{r_p + r_a}{2}$',
      'Total mechanical energy is $E = -\\dfrac{GMm}{r_p + r_a}$',
      'Areal velocity is not conserved along the orbit',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Gravity is central, so angular momentum ($mvr$ at apsides) and areal velocity $\\frac{dA}{dt} = \\frac{L}{2m}$ are conserved. Total energy $E = -\\frac{GMm}{2a} = -\\frac{GMm}{r_p + r_a}$.',
  },
  {
    id: 'PHY-GFS-A08',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Irodov Style',
    question:
      'Two particles execute SHM of equal amplitude $A$ and equal angular frequency $\\omega$ along the same straight line. They cross each other moving in opposite directions at $x = A/2$. Find the phase difference between them in degrees.',
    correctAnswer: 120,
    tolerance: 0,
    solution:
      'At $x = A/2$, $\\sin\\phi = 1/2$, so one particle is at $\\phi_1 = 30^\\circ$ (moving $+$) and the other at $\\phi_2 = 150^\\circ$ (moving $-$). Phase difference $= 150^\\circ - 30^\\circ = 120^\\circ$.',
  },
  {
    id: 'PHY-GFS-A09',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A uniform U-tube of cross-section $A$ contains liquid of total length $L$. If depressed slightly on one side and released, what is the time period of oscillation?',
    options: [
      '$2\\pi\\sqrt{\\dfrac{L}{2g}}$',
      '$2\\pi\\sqrt{\\dfrac{L}{g}}$',
      '$2\\pi\\sqrt{\\dfrac{2L}{g}}$',
      '$\\pi\\sqrt{\\dfrac{L}{g}}$',
    ],
    correctAnswer: 0,
    solution:
      'When displaced by $y$, column height difference is $2y$, giving restoring force $F = -(\\rho A \\cdot 2y)g = -2\\rho A g y$. With mass $m = \\rho A L$, $\\omega = \\sqrt{\\frac{2g}{L}} \\implies T = 2\\pi\\sqrt{\\frac{L}{2g}}$.',
  },
  {
    id: 'PHY-GFS-A10',
    subject: 'Physics',
    chapter: 'Gravitation, Fluids & SHM',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'For a particle in SHM $x = A\\sin(\\omega t)$, match the physical state in Column I with its value in Column II.',
    matrixRows: [
      'A. Acceleration at $x = +A$',
      'B. Speed at $x = 0$',
      'C. Potential energy at $x = A/\\sqrt{2}$ (if total energy is $E$)',
      'D. Kinetic energy at $x = +A$',
    ],
    matrixCols: ['p. $0$', 'q. $E/2$', 'r. $\\omega A$', 's. $-\\omega^2 A$'],
    correctAnswer: {
      A: ['s'],
      B: ['r'],
      C: ['q'],
      D: ['p'],
    },
    solution:
      '- **A**: $a = -\\omega^2 x = -\\omega^2 A$ (**s**).\n- **B**: $v_{\\max} = \\omega A$ (**r**).\n- **C**: $U = \\frac{1}{2}k(A/\\sqrt{2})^2 = E/2$ (**q**).\n- **D**: At extreme position $v = 0 \\implies K = 0$ (**p**).',
  },

  // =========================================================================
  // CHAPTER 4: Thermodynamics & Kinetic Theory (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'PHY-THM-M01',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'One mole of an ideal monoatomic gas undergoes the polytropic process $PV^2 = \\text{constant}$. What is its molar heat capacity?',
    options: ['$R/2$', '$3R/2$', '$5R/2$', '$2R$'],
    correctAnswer: 0,
    solution:
      '$C = C_V + \\frac{R}{1 - n} = \\frac{3R}{2} + \\frac{R}{1 - 2} = \\frac{R}{2}$.',
  },
  {
    id: 'PHY-THM-M02',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A Carnot engine operates between $227^\\circ\\text{C}$ and $27^\\circ\\text{C}$ and absorbs $1000\\text{ J}$ per cycle. Calculate the work done (in $\\text{J}$) per cycle.',
    correctAnswer: 400,
    tolerance: 0,
    solution:
      '$\\eta = 1 - \\frac{300}{500} = 0.4 \\implies W = 0.4 \\times 1000 = 400\\text{ J}$.',
  },
  {
    id: 'PHY-THM-M03',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'At what temperature is the root-mean-square speed of oxygen molecules equal to twice its value at $300\\text{ K}$?',
    options: ['$1200\\text{ K}$', '$600\\text{ K}$', '$900\\text{ K}$', '$2400\\text{ K}$'],
    correctAnswer: 0,
    solution:
      '$v_{\\text{rms}} \\propto \\sqrt{T}$. To double $v_{\\text{rms}}$, $T$ must quadruple: $T = 4 \\times 300 = 1200\\text{ K}$.',
  },
  {
    id: 'PHY-THM-M04',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'An ideal gas absorbs $500\\text{ J}$ of heat and expands against a constant external pressure of $10^5\\text{ Pa}$ by $2\\text{ litres}$ ($2\\times 10^{-3}\\text{ m}^3$). Find the change in internal energy $\\Delta U$ (in $\\text{J}$).',
    correctAnswer: 300,
    tolerance: 0,
    solution:
      '$W = P\\Delta V = 10^5 \\times 2\\times 10^{-3} = 200\\text{ J}$. By the first law, $\\Delta U = Q - W = 500 - 200 = 300\\text{ J}$.',
  },
  {
    id: 'PHY-THM-M05',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which of the following is the correct ratio of $\\gamma = C_P / C_V$ for a rigid diatomic ideal gas?',
    options: ['$7/5$', '$5/3$', '$4/3$', '$9/7$'],
    correctAnswer: 0,
    solution:
      'For a rigid diatomic gas ($f = 5$), $C_V = \\frac{5}{2}R$ and $C_P = \\frac{7}{2}R$, giving $\\gamma = \\frac{7}{5}$.',
  },
  {
    id: 'PHY-THM-M06',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Two blackbodies $A$ and $B$ of equal surface area are at temperatures $400\\text{ K}$ and $800\\text{ K}$ respectively. What is the ratio of total radiant power emitted by $A$ to that by $B$?',
    options: ['$1 : 16$', '$1 : 8$', '$1 : 4$', '$1 : 2$'],
    correctAnswer: 0,
    solution:
      'By Stefan–Boltzmann law, $P \\propto T^4$, so $\\frac{P_A}{P_B} = \\left(\\frac{400}{800}\\right)^4 = \\frac{1}{16}$.',
  },
  {
    id: 'PHY-THM-M07',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A refrigerator works between $-3^\\circ\\text{C}$ ($270\\text{ K}$) and $27^\\circ\\text{C}$ ($300\\text{ K}$). Find its maximum possible coefficient of performance (COP).',
    correctAnswer: 9,
    tolerance: 0,
    solution:
      '$\\text{COP} = \\frac{T_2}{T_1 - T_2} = \\frac{270}{300 - 270} = \\frac{270}{30} = 9$.',
  },
  {
    id: 'PHY-THM-M08',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'During an adiabatic compression of an ideal gas ($\\gamma = 1.5$), its volume is reduced to $\\frac{1}{4}$ of its initial volume. By what factor does its absolute temperature increase?',
    options: ['$2$', '$4$', '$8$', '$\\sqrt{2}$'],
    correctAnswer: 0,
    solution:
      '$TV^{\\gamma - 1} = \\text{const} \\implies \\frac{T_2}{T_1} = \\left(\\frac{V_1}{V_2}\\right)^{1.5 - 1} = 4^{0.5} = 2$.',
  },
  {
    id: 'PHY-THM-M09',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Two rods of identical cross-section and lengths, with thermal conductivities $200\\text{ W/m}\\cdot\\text{K}$ and $300\\text{ W/m}\\cdot\\text{K}$, are joined in series. Find their equivalent thermal conductivity (in $\\text{W/m}\\cdot\\text{K}$).',
    correctAnswer: 240,
    tolerance: 0,
    solution:
      'For equal lengths in series, $K_{\\text{eq}} = \\frac{2 K_1 K_2}{K_1 + K_2} = \\frac{2 \\times 200 \\times 300}{500} = 240\\text{ W/m}\\cdot\\text{K}$.',
  },
  {
    id: 'PHY-THM-M10',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A star radiates maximum spectral intensity at wavelength $500\\text{ nm}$, while another star does so at $250\\text{ nm}$. What is the ratio of their surface temperatures $T_1 : T_2$?',
    options: ['$1 : 2$', '$2 : 1$', '$1 : 4$', '$4 : 1$'],
    correctAnswer: 0,
    solution:
      'By Wien’s displacement law, $\\lambda_m T = b \\implies \\frac{T_1}{T_2} = \\frac{\\lambda_{m2}}{\\lambda_{m1}} = \\frac{250}{500} = \\frac{1}{2}$.',
  },
  {
    id: 'PHY-THM-A01',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Two moles of monoatomic ideal gas at $T_0$ are mixed adiabatically in a rigid, insulated vessel with one mole of rigid diatomic ideal gas at $2T_0$. Which statements are correct?',
    options: [
      'Final equilibrium temperature is $\\dfrac{16}{11}T_0$',
      'Effective $C_{V,\\text{mix}} = \\dfrac{11R}{6}$',
      'Effective $\\gamma_{\\text{mix}} = \\dfrac{17}{11}$',
      'Total internal energy decreases',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Since $W = 0$ and $Q = 0$, $\\Delta U = 0 \\implies 2(1.5R)(T - T_0) + 1(2.5R)(T - 2T_0) = 0 \\implies T = \\frac{16}{11}T_0$. $C_{V,\\text{mix}} = \\frac{3 + 2.5}{3}R = \\frac{11R}{6}$ and $\\gamma_{\\text{mix}} = 1 + \\frac{6}{11} = \\frac{17}{11}$.',
  },
  {
    id: 'PHY-THM-A02',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Irodov Style',
    question:
      'An ideal gas undergoes a cyclic process forming a circle in the $P$-$V$ diagram with pressure ranging from $2\\text{ atm}$ to $6\\text{ atm}$ and volume from $1\\text{ L}$ to $5\\text{ L}$ clockwise. Wait: using $1\\text{ atm}\\cdot\\text{L} = 100\\text{ J}$ and $\\pi \\approx 3.14$, find the net work done (in $\\text{J}$) in one cycle (rounded to nearest integer).',
    correctAnswer: 1256,
    tolerance: 2,
    solution:
      'Semi-axes in $P$-$V$ plane: $\\Delta P/2 = 2\\text{ atm}$, $\\Delta V/2 = 2\\text{ L}$. Enclosed area $= \\pi (2)(2) = 4\\pi\\text{ atm}\\cdot\\text{L} \\approx 4 \\times 3.14 \\times 100 = 1256\\text{ J}$.',
  },
  {
    id: 'PHY-THM-A03',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'One mole of an ideal gas expands from $(P_0, V_0)$ to $(P_0, 2V_0)$ isobarically and is then cooled isochorically to $(P_0/2, 2V_0)$. What is the ratio of the final temperature to the initial temperature?',
    options: ['$1$', '$2$', '$1/2$', '$4$'],
    correctAnswer: 0,
    solution:
      'Initial $P_i V_i = P_0 V_0$. Final $P_f V_f = (P_0/2)(2V_0) = P_0 V_0$. Since $PV = nRT$, $T_f = T_i$, so ratio $= 1$.',
  },
  {
    id: 'PHY-THM-A04',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      '$100\\text{ g}$ of ice at $0^\\circ\\text{C}$ ($L_f = 80\\text{ cal/g}$) is mixed with $100\\text{ g}$ of water at $100^\\circ\\text{C}$ ($s = 1\\text{ cal/g}^\\circ\\text{C}$) in an insulated calorimeter. Find the final equilibrium temperature in $^\\circ\\text{C}$.',
    correctAnswer: 10,
    tolerance: 0,
    solution:
      'Heat required to melt ice $= 100 \\times 80 = 8000\\text{ cal}$. Heat released by hot water cooling to $0^\\circ\\text{C} = 100 \\times 1 \\times 100 = 10000\\text{ cal}$. Remaining $2000\\text{ cal}$ heats $200\\text{ g}$ water: $\\Delta T = \\frac{2000}{200 \\times 1} = 10^\\circ\\text{C}$.',
  },
  {
    id: 'PHY-THM-A05',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'Irodov Style',
    question:
      'A monoatomic ideal gas undergoes a process where molar heat capacity is constant at $C = 2R$. Which of the following are correct?',
    options: [
      'The process satisfies $PV^{-1} = \\text{const}$ (or $P \\propto V$)',
      'If volume doubles, absolute temperature quadruples',
      'Ratio of work done $\\Delta W$ to heat supplied $\\Delta Q$ is $1/4$',
      'Internal energy decreases during expansion',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      '$C = \\frac{3R}{2} + \\frac{R}{1-n} = 2R \\implies 1 - n = 2 \\implies n = -1$, so $PV^{-1} = \\text{const} \\implies P \\propto V$. Then $T \\propto PV \\propto V^2$ (doubles $V \\implies 4T$). $\\frac{\\Delta W}{\\Delta Q} = 1 - \\frac{C_V}{C} = 1 - \\frac{1.5}{2} = \\frac{1}{4}$.',
  },
  {
    id: 'PHY-THM-A06',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A vertical cylinder with a frictionless piston of mass $10\\text{ kg}$ and area $10^{-2}\\text{ m}^2$ encloses an ideal gas at $300\\text{ K}$. Atmospheric pressure is $10^5\\text{ Pa}$ ($g = 10\\text{ m/s}^2$). Find the pressure of the enclosed gas in $\\text{kPa}$.',
    correctAnswer: 110,
    tolerance: 0,
    solution:
      '$P_{\\text{gas}} = P_{\\text{atm}} + \\frac{mg}{A} = 10^5 + \\frac{10 \\times 10}{10^{-2}} = 10^5 + 10^4 = 110\\text{ kPa}$.',
  },
  {
    id: 'PHY-THM-A07',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Irodov Style',
    question:
      'An ideal gas of adiabatic index $\\gamma$ is taken through a process $P = \\alpha V$ (where $\\alpha > 0$). Starting from volume $V_0$, it expands to $2V_0$. What is the work done by the gas?',
    options: [
      '$\\dfrac{3}{2}\\alpha V_0^2$',
      '$\\alpha V_0^2$',
      '$2\\alpha V_0^2$',
      '$\\dfrac{1}{2}\\alpha V_0^2$',
    ],
    correctAnswer: 0,
    solution:
      '$W = \\int_{V_0}^{2V_0} \\alpha V\\,dV = \\frac{\\alpha}{2}(4V_0^2 - V_0^2) = \\frac{3}{2}\\alpha V_0^2$.',
  },
  {
    id: 'PHY-THM-A08',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A bimetallic strip? No: a steel rod of length $2\\text{ m}$ ($\\alpha = 1.2 \\times 10^{-5}\\text{ K}^{-1}$, $Y = 2 \\times 10^{11}\\text{ N/m}^2$, cross-section $10^{-4}\\text{ m}^2$) is clamped rigidly at both ends and heated by $50\\text{ K}$. Find the compressive force developed in $\\text{kN}$.',
    correctAnswer: 12,
    tolerance: 0,
    solution:
      'Thermal stress $\\sigma = Y\\alpha\\Delta T = 2 \\times 10^{11} \\times 1.2 \\times 10^{-5} \\times 50 = 1.2 \\times 10^8\\text{ Pa}$. Force $F = \\sigma A = 1.2 \\times 10^8 \\times 10^{-4} = 12000\\text{ N} = 12\\text{ kN}$.',
  },
  {
    id: 'PHY-THM-A09',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Mean free path $\\lambda$ of gas molecules of diameter $d$ at pressure $P$ and absolute temperature $T$ is proportional to:',
    options: [
      '$\\dfrac{T}{P d^2}$',
      '$\\dfrac{P}{T d^2}$',
      '$\\dfrac{T}{P d}$',
      '$\\dfrac{1}{P T d^2}$',
    ],
    correctAnswer: 0,
    solution:
      '$\\lambda = \\frac{1}{\\sqrt{2}\\pi n d^2}$. Since $n = \\frac{P}{k_B T}$, we get $\\lambda = \\frac{k_B T}{\\sqrt{2}\\pi P d^2} \\propto \\frac{T}{Pd^2}$.',
  },
  {
    id: 'PHY-THM-A10',
    subject: 'Physics',
    chapter: 'Thermodynamics & Kinetic Theory',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'For $n$ moles of an ideal monoatomic gas undergoing the processes in Column I from $(P_0, V_0)$ to volume $2V_0$, match the thermodynamic relation in Column II.',
    matrixRows: [
      'A. Isothermal expansion',
      'B. Isobaric expansion',
      'C. Adiabatic expansion',
      'D. Free expansion into vacuum',
    ],
    matrixCols: [
      'p. $\\Delta U = 0$',
      'q. $W = 0$',
      'r. $Q = 0$',
      's. $Q = \\frac{5}{2}P_0 V_0$',
    ],
    correctAnswer: {
      A: ['p'],
      B: ['s'],
      C: ['r'],
      D: ['p', 'q', 'r'],
    },
    solution:
      '- **A (Isothermal)**: $\\Delta T = 0 \\implies \\Delta U = 0$ (**p**).\n- **B (Isobaric)**: $Q = nC_P\\Delta T = \\frac{5}{2}P_0(2V_0 - V_0) = \\frac{5}{2}P_0 V_0$ (**s**).\n- **C (Adiabatic)**: $Q = 0$ (**r**).\n- **D (Free expansion)**: $Q = 0, W = 0, \\Delta U = 0$ (**p, q, r**).',
  },

  // =========================================================================
  // CHAPTER 5: Electrostatics & Capacitance (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'PHY-ELC-M01',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A point charge $q$ is placed at one corner of a cube of side $a$. What is the electric flux through any single face of the cube that does NOT touch that corner?',
    options: [
      '$\\dfrac{q}{24\\varepsilon_0}$',
      '$\\dfrac{q}{8\\varepsilon_0}$',
      '$\\dfrac{q}{6\\varepsilon_0}$',
      '$\\dfrac{q}{12\\varepsilon_0}$',
    ],
    correctAnswer: 0,
    solution:
      'Total flux through the cube is $\\frac{q}{8\\varepsilon_0}$. The 3 faces meeting at the corner carry zero flux; the remaining 3 faces share it equally: $\\frac{q}{24\\varepsilon_0}$.',
  },
  {
    id: 'PHY-ELC-M02',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A capacitor $C_1 = 4\\,\\mu\\text{F}$ charged to $100\\text{ V}$ is disconnected and connected in parallel to an uncharged $C_2 = 6\\,\\mu\\text{F}$. Find the electrostatic energy lost (in $\\text{mJ}$).',
    correctAnswer: 12,
    tolerance: 0,
    solution:
      '$\\Delta U = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - 0)^2 = \\frac{1}{2}\\frac{24}{10}\\times 10^{-6} \\times 10^4 = 12\\text{ mJ}$.',
  },
  {
    id: 'PHY-ELC-M03',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'An electric dipole of dipole moment $p$ is placed in a uniform electric field $E$. How much work is required to rotate it slowly from stable equilibrium to unstable equilibrium?',
    options: ['$2pE$', '$pE$', '$0$', '$-2pE$'],
    correctAnswer: 0,
    solution:
      '$W = U_f - U_i = (-pE\\cos 180^\\circ) - (-pE\\cos 0^\\circ) = pE - (-pE) = 2pE$.',
  },
  {
    id: 'PHY-ELC-M04',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Three capacitors of $3\\,\\mu\\text{F}$, $6\\,\\mu\\text{F}$, and $2\\,\\mu\\text{F}$ are connected in series across $12\\text{ V}$. Find the potential difference (in $\\text{V}$) across the $2\\,\\mu\\text{F}$ capacitor.',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      '$\\frac{1}{C_{\\text{eq}}} = \\frac{1}{3} + \\frac{1}{6} + \\frac{1}{2} = 1 \\implies C_{\\text{eq}} = 1\\,\\mu\\text{F}$. Charge $Q = C_{\\text{eq}}V = 12\\,\\mu\\text{C}$. Voltage across $2\\,\\mu\\text{F} = \\frac{12}{2} = 6\\text{ V}$.',
  },
  {
    id: 'PHY-ELC-M05',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'The electric potential in a region is given by $V(x, y) = 3x^2 - 4y\\text{ V}$. What is the electric field vector $\\vec{E}$ at $(1\\text{ m}, 2\\text{ m})$?',
    options: [
      '$-6\\hat{i} + 4\\hat{j}\\text{ V/m}$',
      '$6\\hat{i} - 4\\hat{j}\\text{ V/m}$',
      '$-3\\hat{i} + 4\\hat{j}\\text{ V/m}$',
      '$6\\hat{i} + 4\\hat{j}\\text{ V/m}$',
    ],
    correctAnswer: 0,
    solution:
      '$\\vec{E} = -\\nabla V = -\\frac{\\partial V}{\\partial x}\\hat{i} - \\frac{\\partial V}{\\partial y}\\hat{j} = -6x\\hat{i} + 4\\hat{j}$. At $x = 1$, $\\vec{E} = -6\\hat{i} + 4\\hat{j}\\text{ V/m}$.',
  },
  {
    id: 'PHY-ELC-M06',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A parallel-plate capacitor of capacitance $10\\,\\mu\\text{F}$ is charged by a $V$-volt battery. Keeping the battery connected, a dielectric slab of $K = 4$ is inserted to fill the gap completely. By what factor does the stored electrostatic energy change?',
    options: ['Increases $4$ times', 'Decreases $4$ times', 'Increases $2$ times', 'Remains unchanged'],
    correctAnswer: 0,
    solution:
      'At constant $V$, $U = \\frac{1}{2}CV^2 \\propto C$. Since $C\' = KC = 4C$, stored energy increases $4$ times.',
  },
  {
    id: 'PHY-ELC-M07',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Two point charges $+4\\,\\mu\\text{C}$ and $+16\\,\\mu\\text{C}$ are placed $12\\text{ cm}$ apart. Find the distance (in $\\text{cm}$) from the $+4\\,\\mu\\text{C}$ charge where the net electric field is zero.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$\\frac{4}{x^2} = \\frac{16}{(12 - x)^2} \\implies \\frac{12 - x}{x} = 2 \\implies 3x = 12 \\implies x = 4\\text{ cm}$.',
  },
  {
    id: 'PHY-ELC-M08',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A hollow metallic sphere of radius $10\\text{ cm}$ is charged to a potential of $50\\text{ V}$ on its surface. What is the electric potential at a distance of $4\\text{ cm}$ from its centre?',
    options: ['$50\\text{ V}$', '$20\\text{ V}$', '$0\\text{ V}$', '$125\\text{ V}$'],
    correctAnswer: 0,
    solution:
      'Inside a charged conducting spherical shell, $E = 0$, so the potential is constant and equal to the surface potential: $50\\text{ V}$.',
  },
  {
    id: 'PHY-ELC-M09',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      '$27$ identical spherical mercury drops each at potential $2\\text{ V}$ coalesce to form one large drop. Find the electric potential (in $\\text{V}$) of the large drop.',
    correctAnswer: 18,
    tolerance: 0,
    solution:
      '$V_{\\text{big}} = N^{2/3} V_{\\text{small}} = 27^{2/3} \\times 2 = 9 \\times 2 = 18\\text{ V}$.',
  },
  {
    id: 'PHY-ELC-M10',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Two large parallel conducting plates carry uniform surface charge densities $+\\sigma$ and $-\\sigma$. What is the electric field magnitude at a point strictly between the plates?',
    options: [
      '$\\dfrac{\\sigma}{\\varepsilon_0}$',
      '$\\dfrac{\\sigma}{2\\varepsilon_0}$',
      '$0$',
      '$\\dfrac{2\\sigma}{\\varepsilon_0}$',
    ],
    correctAnswer: 0,
    solution:
      'Fields from both sheets add in the same direction between the plates: $E = \\frac{\\sigma}{2\\varepsilon_0} + \\frac{\\sigma}{2\\varepsilon_0} = \\frac{\\sigma}{\\varepsilon_0}$.',
  },
  {
    id: 'PHY-ELC-A01',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'Irodov / JEE Adv Style',
    question:
      'A uniformly charged solid non-conducting sphere of radius $R$ and density $\\rho$ has a spherical cavity of radius $R/2$ with centre $C_2$ at distance $R/2$ from sphere centre $C_1$ ($\\vec{d} = \\overrightarrow{C_1 C_2}$). Which statements hold for the field inside the cavity?',
    options: [
      'The electric field inside the cavity is uniform',
      'The electric field vector is $\\dfrac{\\rho\\,\\vec{d}}{3\\varepsilon_0}$',
      'The field vanishes at $C_2$',
      'In terms of uncarved sphere charge $Q_0 = \\frac{4}{3}\\pi R^3\\rho$, $|\\vec{E}| = \\dfrac{Q_0}{8\\pi\\varepsilon_0 R^2}$',
    ],
    correctAnswer: [0, 1, 3],
    solution:
      'Superposition gives $\\vec{E}_P = \\frac{\\rho}{3\\varepsilon_0}(\\overrightarrow{C_1 P} - \\overrightarrow{C_2 P}) = \\frac{\\rho\\,\\vec{d}}{3\\varepsilon_0}$, which is uniform and has magnitude $\\frac{Q_0}{8\\pi\\varepsilon_0 R^2}$.',
  },
  {
    id: 'PHY-ELC-A02',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'An air parallel-plate capacitor has capacitance $C_0 = 6\\,\\mu\\text{F}$ and plate separation $d$. A metal slab of thickness $d/3$ and a dielectric slab ($K = 2$) of thickness $d/3$ are inserted parallel to the plates. Find the new capacitance in $\\mu\\text{F}$.',
    correctAnswer: 12,
    tolerance: 0,
    solution:
      'Effective air-equivalent thickness $d_{\\text{eff}} = \\frac{d}{3}\\text{ (air)} + 0\\text{ (metal)} + \\frac{d/3}{2}\\text{ (dielectric)} = \\frac{d}{2}$. Thus $C = 2 C_0 = 12\\,\\mu\\text{F}$.',
  },
  {
    id: 'PHY-ELC-A03',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Irodov Style',
    question:
      'A uniformly charged ring of radius $R$ carries total charge $Q$. At what distance $x$ along its axis from the centre is the electric field magnitude maximum?',
    options: [
      '$\\dfrac{R}{\\sqrt{2}}$',
      '$R$',
      '$\\dfrac{R}{2}$',
      '$\\sqrt{2}R$',
    ],
    correctAnswer: 0,
    solution:
      '$E(x) = \\frac{kQx}{(R^2 + x^2)^{3/2}}$. Setting $\\frac{dE}{dx} = 0$ gives $(R^2 + x^2) - 3x^2 = 0 \\implies x = \\frac{R}{\\sqrt{2}}$.',
  },
  {
    id: 'PHY-ELC-A04',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Two concentric conducting spherical shells of radii $a = 1\\text{ m}$ and $b = 2\\text{ m}$ carry charges $q_1 = 2\\,\\mu\\text{C}$ and $q_2 = 4\\,\\mu\\text{C}$. If the inner shell is grounded via a thin wire through a tiny hole in the outer shell, find the final charge (in $\\mu\\text{C}$) on the inner shell (enter magnitude).',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'When the inner shell is grounded ($V_1 = 0$), let its final charge be $q_1\'$. Then $\\frac{kq_1\'}{a} + \\frac{kq_2}{b} = 0 \\implies q_1\' = -\\frac{a}{b}q_2 = -\\frac{1}{2}(4) = -2\\,\\mu\\text{C}$. Magnitude is $2\\,\\mu\\text{C}$.',
  },
  {
    id: 'PHY-ELC-A05',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A point charge $+Q$ is placed near an uncharged, isolated spherical conductor of radius $R$ at distance $r > R$ from its centre $O$. Which statements are correct?',
    options: [
      'The potential of the conductor is $\\dfrac{Q}{4\\pi\\varepsilon_0 r}$',
      'The electric field inside the conductor due to induced charges alone cancels the external field of $+Q$ everywhere inside',
      'The net charge on the conductor remains zero',
      'The potential at the centre $O$ due to induced charges alone is non-zero',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Since the conductor is equipotential, its potential equals the potential at its centre $O$. Induced charges sum to zero on a spherical surface equidistant from $O$, so they produce zero potential at $O$! Thus $V_O = \\frac{Q}{4\\pi\\varepsilon_0 r}$. Inside the metal, $\\vec{E}_{\\text{induced}} = -\\vec{E}_{Q}$.',
  },
  {
    id: 'PHY-ELC-A06',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Irodov Style',
    question:
      'A spherical capacitor has inner radius $a = 2\\text{ cm}$ and outer radius $b = 4\\text{ cm}$, with air between them. Wait: in units of $4\\pi\\varepsilon_0\\text{ cm}$, what is its capacitance?',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$C = 4\\pi\\varepsilon_0 \\frac{ab}{b - a} = 4\\pi\\varepsilon_0 \\frac{2 \\times 4}{4 - 2} = 4(4\\pi\\varepsilon_0)\\text{ cm}$.',
  },
  {
    id: 'PHY-ELC-A07',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A solid sphere of radius $R$ has a radially varying charge density $\\rho(r) = k r$. What is the electric field at distance $r < R$ from the centre?',
    options: [
      '$\\dfrac{k r^2}{4\\varepsilon_0}$',
      '$\\dfrac{k r^2}{3\\varepsilon_0}$',
      '$\\dfrac{k r}{2\\varepsilon_0}$',
      '$\\dfrac{k r^3}{4\\varepsilon_0 R}$',
    ],
    correctAnswer: 0,
    solution:
      'Enclosed charge $q_{\\text{in}} = \\int_0^r (k x)(4\\pi x^2\\,dx) = \\pi k r^4$. By Gauss’s law, $E(4\\pi r^2) = \\frac{\\pi k r^4}{\\varepsilon_0} \\implies E = \\frac{kr^2}{4\\varepsilon_0}$.',
  },
  {
    id: 'PHY-ELC-A08',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'An electric dipole of moment $p = 2 \\times 10^{-6}\\text{ C}\\cdot\\text{m}$ is aligned along a non-uniform field $\\vec{E} = (10^4 x)\\hat{i}\\text{ N/C}$ at $x = 2\\text{ m}$. Find the magnitude of net force on the dipole in $\\text{mN}$.',
    correctAnswer: 20,
    tolerance: 0,
    solution:
      'Force $F = p\\frac{dE}{dx} = (2 \\times 10^{-6})(10^4) = 2 \\times 10^{-2}\\text{ N} = 20\\text{ mN}$.',
  },
  {
    id: 'PHY-ELC-A09',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Irodov Style',
    question:
      'What is the electrostatic self-energy of a uniformly charged solid sphere of total charge $Q$ and radius $R$?',
    options: [
      '$\\dfrac{3Q^2}{20\\pi\\varepsilon_0 R}$',
      '$\\dfrac{Q^2}{8\\pi\\varepsilon_0 R}$',
      '$\\dfrac{Q^2}{4\\pi\\varepsilon_0 R}$',
      '$\\dfrac{3Q^2}{10\\pi\\varepsilon_0 R}$',
    ],
    correctAnswer: 0,
    solution:
      'Integrating $dU = \\frac{q\\,dq}{4\\pi\\varepsilon_0 r}$ or $\\frac{\\varepsilon_0}{2}\\int E^2 dV$ gives $U = \\frac{3}{5}\\frac{Q^2}{4\\pi\\varepsilon_0 R} = \\frac{3Q^2}{20\\pi\\varepsilon_0 R}$.',
  },
  {
    id: 'PHY-ELC-A10',
    subject: 'Physics',
    chapter: 'Electrostatics & Capacitance',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each electrostatic charge distribution in Column I with the spatial dependence of its electric field magnitude $E(r)$ in Column II.',
    matrixRows: [
      'A. Point charge at distance $r$',
      'B. Infinite line charge of density $\\lambda$ at distance $r$',
      'C. Inside uniformly charged solid non-conducting sphere ($r < R$)',
      'D. Infinite non-conducting plane sheet of density $\\sigma$',
    ],
    matrixCols: ['p. $\\propto r^0$', 'q. $\\propto r^1$', 'r. $\\propto r^{-1}$', 's. $\\propto r^{-2}$'],
    correctAnswer: {
      A: ['s'],
      B: ['r'],
      C: ['q'],
      D: ['p'],
    },
    solution:
      '- **A**: $E = kQ/r^2 \\propto r^{-2}$ (**s**).\n- **B**: $E = \\lambda/(2\\pi\\varepsilon_0 r) \\propto r^{-1}$ (**r**).\n- **C**: $E = \\rho r/(3\\varepsilon_0) \\propto r^1$ (**q**).\n- **D**: $E = \\sigma/(2\\varepsilon_0) \\propto r^0$ (**p**).',
  },

  // =========================================================================
  // CHAPTER 6: Current Electricity (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'PHY-CUR-M01',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A uniform cylindrical wire of resistance $25\\,\\Omega$ is stretched uniformly until its length increases by $20\\%$, keeping volume and resistivity constant. What is its new resistance?',
    options: ['$36\\,\\Omega$', '$30\\,\\Omega$', '$32\\,\\Omega$', '$40\\,\\Omega$'],
    correctAnswer: 0,
    solution:
      'At constant volume, $R = \\rho\\frac{L^2}{V} \\propto L^2$. Thus $R\' = (1.2)^2 \\times 25 = 1.44 \\times 25 = 36\\,\\Omega$.',
  },
  {
    id: 'PHY-CUR-M02',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Two resistors of $6\\,\\Omega$ and $12\\,\\Omega$ are connected in parallel across a $12\\text{ V}$ ideal battery. Find the total current (in $\\text{A}$) drawn from the battery.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$R_{\\text{eq}} = \\frac{6 \\times 12}{6 + 12} = 4\\,\\Omega$. Current $I = \\frac{12}{4} = 3\\text{ A}$.',
  },
  {
    id: 'PHY-CUR-M03',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A cell of EMF $2\\text{ V}$ and internal resistance $0.5\\,\\Omega$ is connected to an external resistor $R = 3.5\\,\\Omega$. What is the terminal potential difference across the cell?',
    options: ['$1.75\\text{ V}$', '$2.0\\text{ V}$', '$1.5\\text{ V}$', '$1.25\\text{ V}$'],
    correctAnswer: 0,
    solution:
      'Current $I = \\frac{\\mathcal{E}}{R + r} = \\frac{2}{3.5 + 0.5} = 0.5\\text{ A}$. Terminal voltage $V = IR = 0.5 \\times 3.5 = 1.75\\text{ V}$.',
  },
  {
    id: 'PHY-CUR-M04',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In a meter bridge experiment, a null point is obtained at $40\\text{ cm}$ from the left end when an unknown resistance $X$ is in the left gap and $12\\,\\Omega$ is in the right gap. Find $X$ (in $\\Omega$).',
    correctAnswer: 8,
    tolerance: 0,
    solution:
      'For a balanced meter bridge, $\\frac{X}{12} = \\frac{40}{100 - 40} = \\frac{40}{60} = \\frac{2}{3} \\implies X = 8\\,\\Omega$.',
  },
  {
    id: 'PHY-CUR-M05',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A $100\\text{ W}, 220\\text{ V}$ bulb and a $200\\text{ W}, 220\\text{ V}$ bulb are connected in series across a $220\\text{ V}$ mains supply. Which bulb consumes more power?',
    options: [
      'The $100\\text{ W}$ bulb',
      'The $200\\text{ W}$ bulb',
      'Both consume equal power',
      'Neither glows',
    ],
    correctAnswer: 0,
    solution:
      'Resistance $R = \\frac{V^2}{P_{\\text{rated}}}$, so the $100\\text{ W}$ bulb has twice the resistance. In series, $I$ is same and $P = I^2 R$, so the $100\\text{ W}$ bulb dissipates twice as much power.',
  },
  {
    id: 'PHY-CUR-M06',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A galvanometer of coil resistance $90\\,\\Omega$ gives full-scale deflection for $1\\text{ mA}$. What shunt resistance (in $\\Omega$) is needed to convert it into an ammeter of range $0$ to $10\\text{ mA}$?',
    correctAnswer: 10,
    tolerance: 0,
    solution:
      '$I_g G = (I - I_g) S \\implies 1 \\times 90 = (10 - 1) S \\implies S = 10\\,\\Omega$.',
  },
  {
    id: 'PHY-CUR-M07',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Two identical cells of EMF $\\mathcal{E}$ and internal resistance $r$ each are connected in parallel across an external resistor $R$. For what value of $R$ is the power delivered to $R$ maximum?',
    options: ['$r/2$', '$r$', '$2r$', '$r/4$'],
    correctAnswer: 0,
    solution:
      'Equivalent internal resistance of two cells in parallel is $r_{\\text{eq}} = r/2$. By the maximum power transfer theorem, $R = r_{\\text{eq}} = r/2$.',
  },
  {
    id: 'PHY-CUR-M08',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'The resistance of a platinum wire at $0^\\circ\\text{C}$ is $5\\,\\Omega$ and at $100^\\circ\\text{C}$ is $5.2\\,\\Omega$. Assuming linear temperature dependence, what is its temperature coefficient of resistance $\\alpha$?',
    options: [
      '$4 \\times 10^{-4}\\ ^\\circ\\text{C}^{-1}$',
      '$2 \\times 10^{-4}\\ ^\\circ\\text{C}^{-1}$',
      '$4 \\times 10^{-3}\\ ^\\circ\\text{C}^{-1}$',
      '$5 \\times 10^{-4}\\ ^\\circ\\text{C}^{-1}$',
    ],
    correctAnswer: 0,
    solution:
      '$\\alpha = \\frac{R_{100} - R_0}{R_0 \\Delta T} = \\frac{5.2 - 5}{5 \\times 100} = \\frac{0.2}{500} = 4 \\times 10^{-4}\\ ^\\circ\\text{C}^{-1}$.',
  },
  {
    id: 'PHY-CUR-M09',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In a potentiometer experiment, a cell of EMF $1.5\\text{ V}$ gives a balancing length of $60\\text{ cm}$. If another cell gives a balancing length of $80\\text{ cm}$ with the same driver circuit, find its EMF (in $\\text{V}$).',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      '$\\frac{\\mathcal{E}_2}{\\mathcal{E}_1} = \\frac{l_2}{l_1} \\implies \\mathcal{E}_2 = 1.5 \\times \\frac{80}{60} = 2.0\\text{ V}$.',
  },
  {
    id: 'PHY-CUR-M10',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A copper wire of cross-sectional area $1\\text{ mm}^2$ carries a steady current of $3.2\\text{ A}$. If the free electron density is $8 \\times 10^{28}\\text{ m}^{-3}$ ($e = 1.6 \\times 10^{-19}\\text{ C}$), what is the drift speed of electrons?',
    options: [
      '$2.5 \\times 10^{-4}\\text{ m/s}$',
      '$5.0 \\times 10^{-4}\\text{ m/s}$',
      '$1.25 \\times 10^{-4}\\text{ m/s}$',
      '$2.5 \\times 10^{-3}\\text{ m/s}$',
    ],
    correctAnswer: 0,
    solution:
      '$v_d = \\frac{I}{neA} = \\frac{3.2}{(8 \\times 10^{28})(1.6 \\times 10^{-19})(10^{-6})} = \\frac{3.2}{12800} = 2.5 \\times 10^{-4}\\text{ m/s}$.',
  },
  {
    id: 'PHY-CUR-A01',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Irodov Style',
    question:
      'An infinite ladder network consists of repeating units where each series resistor is $1\\,\\Omega$ and each shunt resistor is $2\\,\\Omega$. Find the equivalent resistance (in $\\Omega$) across the input terminals.',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      '$R = 1 + \\frac{2R}{2 + R} \\implies R^2 - R - 2 = 0 \\implies R = 2\\,\\Omega$.',
  },
  {
    id: 'PHY-CUR-A02',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Twelve identical wires each of resistance $6\\,\\Omega$ are joined to form the edges of a cube. Find the equivalent resistance (in $\\Omega$) between two diagonally opposite corners of the cube.',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      'By symmetry across a body diagonal of a cube, $R_{\\text{diag}} = \\frac{5}{6}R = \\frac{5}{6} \\times 6 = 5\\,\\Omega$.',
  },
  {
    id: 'PHY-CUR-A03',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In an $RC$ charging circuit with EMF $\\mathcal{E}$, resistance $R$, and capacitance $C$ (initially uncharged, switch closed at $t = 0$), which statements are correct?',
    options: [
      'Current at $t = 0^+$ is $\\mathcal{E}/R$',
      'Time constant of the circuit is $RC$',
      'Total heat dissipated in $R$ until steady state is $\\dfrac{1}{2}C\\mathcal{E}^2$',
      'Half of the steady-state charge is accumulated at $t = RC\\ln 2$',
    ],
    correctAnswer: [0, 1, 2, 3],
    solution:
      '$q(t) = C\\mathcal{E}(1 - e^{-t/RC})$ and $i(t) = \\frac{\\mathcal{E}}{R}e^{-t/RC}$. Setting $q = \\frac{1}{2}C\\mathcal{E}$ gives $t = RC\\ln 2$. Battery does work $C\\mathcal{E}^2$, half stored in $C$ and half lost as heat in $R$. All four statements are correct.',
  },
  {
    id: 'PHY-CUR-A04',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Irodov Style',
    question:
      'A truncated conical conductor of length $L$, resistivity $\\rho$, and end radii $a$ and $b$ carries steady current $I$ along its axis. What is its electrical resistance?',
    options: [
      '$\\dfrac{\\rho L}{\\pi a b}$',
      '$\\dfrac{\\rho L}{\\pi (a + b)^2/4}$',
      '$\\dfrac{2\\rho L}{\\pi (a^2 + b^2)}$',
      '$\\dfrac{\\rho L}{\\pi (b - a)^2}$',
    ],
    correctAnswer: 0,
    solution:
      'Radius at position $x$ is $r(x) = a + \\frac{b - a}{L}x$. Integrating $dR = \\frac{\\rho\\,dx}{\\pi r(x)^2}$ from $0$ to $L$ yields $R = \\frac{\\rho L}{\\pi ab}$.',
  },
  {
    id: 'PHY-CUR-A05',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A capacitor $C = 2\\,\\mu\\text{F}$ charged to $10\\text{ V}$ is connected across a $5\\,\\Omega$ resistor at $t = 0$. Find the total heat (in $\\mu\\text{J}$) dissipated in the resistor until the capacitor is completely discharged.',
    correctAnswer: 100,
    tolerance: 0,
    solution:
      'All initially stored electrostatic energy dissipates as Joule heat: $H = \\frac{1}{2}CV^2 = \\frac{1}{2}(2\\times 10^{-6})(10^2) = 100\\,\\mu\\text{J}$.',
  },
  {
    id: 'PHY-CUR-A06',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A non-uniform metallic cylinder of length $L$ has resistivity varying linearly with distance $x$ from one end as $\\rho(x) = \\rho_0 (1 + x/L)$. If its cross-sectional area $A$ is uniform, what is its resistance?',
    options: [
      '$\\dfrac{3\\rho_0 L}{2A}$',
      '$\\dfrac{\\rho_0 L}{A}$',
      '$\\dfrac{2\\rho_0 L}{A}$',
      '$\\dfrac{\\rho_0 L}{2A}$',
    ],
    correctAnswer: 0,
    solution:
      '$R = \\int_0^L \\frac{\\rho_0(1 + x/L)}{A}\\,dx = \\frac{\\rho_0}{A}\\left[x + \\frac{x^2}{2L}\\right]_0^L = \\frac{3\\rho_0 L}{2A}$.',
  },
  {
    id: 'PHY-CUR-A07',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In a circuit, a battery of EMF $12\\text{ V}$ and internal resistance $1\\,\\Omega$ is connected to an external variable resistor $R$. Find the maximum possible power (in $\\text{W}$) that can be dissipated in $R$.',
    correctAnswer: 36,
    tolerance: 0,
    solution:
      'Maximum power occurs at $R = r = 1\\,\\Omega$: $P_{\\max} = \\frac{\\mathcal{E}^2}{4r} = \\frac{144}{4} = 36\\text{ W}$.',
  },
  {
    id: 'PHY-CUR-A08',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'Irodov Style',
    question:
      'Two concentric conducting spherical shells of radii $a$ and $b$ ($b > a$) are separated by a medium of conductivity $\\sigma$. A constant potential difference $V$ is maintained between them. Which statements are true?',
    options: [
      'Current density at radius $r$ ($a < r < b$) is proportional to $1/r^2$',
      'Total radial resistance between the shells is $\\dfrac{1}{4\\pi\\sigma}\\left(\\dfrac{1}{a} - \\dfrac{1}{b}\\right)$',
      'Electric field in the medium varies as $1/r^2$',
      'Current density is uniform throughout the medium',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Total steady radial current $I$ is constant across every concentric sphere of area $4\\pi r^2$, so $J = \\frac{I}{4\\pi r^2} \\propto 1/r^2$ and $E = J/\\sigma \\propto 1/r^2$. Integrating $dR = \\frac{dr}{\\sigma (4\\pi r^2)}$ from $a$ to $b$ gives $R = \\frac{1}{4\\pi\\sigma}\\left(\\frac{1}{a} - \\frac{1}{b}\\right)$.',
  },
  {
    id: 'PHY-CUR-A09',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A uniform wire of resistance $12\\,\\Omega$ is bent into an equilateral triangle $ABC$. Find the equivalent resistance (in $\\Omega$) between vertices $A$ and $B$ (rounded to two decimal places; enter $3 \\times R_{AB}$ as an integer).',
    correctAnswer: 8,
    tolerance: 0,
    solution:
      'Each side has resistance $4\\,\\Omega$. Between $A$ and $B$, side $AB$ ($4\\,\\Omega$) is in parallel with $AC + CB$ ($8\\,\\Omega$). $R_{AB} = \\frac{4 \\times 8}{4 + 8} = \\frac{8}{3}\\,\\Omega$, so $3 R_{AB} = 8$.',
  },
  {
    id: 'PHY-CUR-A10',
    subject: 'Physics',
    chapter: 'Current Electricity',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'For a symmetric cube of $12$ identical $1\\,\\Omega$ resistors, match the pair of vertices in Column I with the equivalent resistance in Column II.',
    matrixRows: [
      'A. Across a body diagonal',
      'B. Across a face diagonal',
      'C. Across a single edge',
      'D. Twelve $1\\,\\Omega$ resistors all in parallel',
    ],
    matrixCols: [
      'p. $5/6\\,\\Omega$',
      'q. $3/4\\,\\Omega$',
      'r. $7/12\\,\\Omega$',
      's. $1/12\\,\\Omega$',
    ],
    correctAnswer: {
      A: ['p'],
      B: ['q'],
      C: ['r'],
      D: ['s'],
    },
    solution:
      'Standard symmetric cube resistances for $R = 1\\,\\Omega$:\n- **A (Body diagonal)**: $5/6\\,\\Omega$ (**p**).\n- **B (Face diagonal)**: $3/4\\,\\Omega$ (**q**).\n- **C (Edge)**: $7/12\\,\\Omega$ (**r**).\n- **D (Parallel)**: $1/12\\,\\Omega$ (**s**).',
  },

  // =========================================================================
  // CHAPTER 7: Magnetism & Electromagnetic Induction (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'PHY-MAG-M01',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A proton, a deuteron, and an $\\alpha$-particle are accelerated through the same potential difference $V$ and enter a uniform perpendicular magnetic field $B$. What is the ratio of their circular path radii $r_p : r_d : r_\\alpha$?',
    options: [
      '$1 : \\sqrt{2} : \\sqrt{2}$',
      '$1 : 2 : 2$',
      '$1 : \\sqrt{2} : 1$',
      '$2 : \\sqrt{2} : 1$',
    ],
    correctAnswer: 0,
    solution:
      '$r = \\frac{1}{B}\\sqrt{\\frac{2mV}{q}} \\propto \\sqrt{\\frac{m}{q}}$. Since $(m/q)_p = 1$, $(m/q)_d = 2$, $(m/q)_\\alpha = 4/2 = 2$, the ratio is $1 : \\sqrt{2} : \\sqrt{2}$.',
  },
  {
    id: 'PHY-MAG-M02',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A circular coil of $50$ turns and area $0.02\\text{ m}^2$ is placed with its plane perpendicular to a magnetic field that increases uniformly from $0.1\\text{ T}$ to $0.5\\text{ T}$ in $0.2\\text{ s}$. Find the magnitude of induced EMF (in $\\text{V}$).',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      '$|\\mathcal{E}| = N A \\frac{\\Delta B}{\\Delta t} = 50 \\times 0.02 \\times \\frac{0.5 - 0.1}{0.2} = 1 \\times 2 = 2\\text{ V}$.',
  },
  {
    id: 'PHY-MAG-M03',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the magnetic field at the centre of a circular loop of radius $R$ carrying current $I$?',
    options: [
      '$\\dfrac{\\mu_0 I}{2R}$',
      '$\\dfrac{\\mu_0 I}{2\\pi R}$',
      '$\\dfrac{\\mu_0 I}{4\\pi R}$',
      '$\\dfrac{\\mu_0 I}{R}$',
    ],
    correctAnswer: 0,
    solution:
      'By Biot–Savart law, the magnetic field at the centre of a full circular current loop is $B = \\frac{\\mu_0 I}{2R}$.',
  },
  {
    id: 'PHY-MAG-M04',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'An inductor of inductance $L = 4\\text{ H}$ carries a steady current of $5\\text{ A}$. Find the magnetic energy (in $\\text{J}$) stored in the inductor.',
    correctAnswer: 50,
    tolerance: 0,
    solution:
      '$U = \\frac{1}{2}LI^2 = \\frac{1}{2}(4)(5^2) = 50\\text{ J}$.',
  },
  {
    id: 'PHY-MAG-M05',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Two long parallel straight wires separated by distance $d$ carry equal currents $I$ in the SAME direction. The force per unit length between them is:',
    options: [
      'Attractive, $\\dfrac{\\mu_0 I^2}{2\\pi d}$',
      'Repulsive, $\\dfrac{\\mu_0 I^2}{2\\pi d}$',
      'Attractive, $\\dfrac{\\mu_0 I^2}{4\\pi d}$',
      'Zero',
    ],
    correctAnswer: 0,
    solution:
      'Parallel currents in the same direction attract each other with force per unit length $f = \\frac{\\mu_0 I_1 I_2}{2\\pi d} = \\frac{\\mu_0 I^2}{2\\pi d}$.',
  },
  {
    id: 'PHY-MAG-M06',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A straight conductor of length $0.5\\text{ m}$ moves at $4\\text{ m/s}$ perpendicular to its length and perpendicular to a uniform magnetic field $B = 1.5\\text{ T}$. Find the motional EMF (in $\\text{V}$) induced across its ends.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$\\mathcal{E} = BLv = 1.5 \\times 0.5 \\times 4 = 3\\text{ V}$.',
  },
  {
    id: 'PHY-MAG-M07',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which type of magnetic material has a small negative magnetic susceptibility ($\\chi < 0$) and is weakly repelled by a magnet?',
    options: ['Diamagnetic', 'Paramagnetic', 'Ferromagnetic', 'Ferrimagnetic'],
    correctAnswer: 0,
    solution:
      'Diamagnetic substances have small negative susceptibility ($-1 < \\chi < 0$) and move from stronger to weaker magnetic field regions.',
  },
  {
    id: 'PHY-MAG-M08',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A long solenoid has $1000$ turns per metre and carries a current of $2\\text{ A}$. What is the magnetic field inside its core ($\\mu_0 = 4\\pi \\times 10^{-7}\\text{ T}\\cdot\\text{m/A}$)?',
    options: [
      '$8\\pi \\times 10^{-4}\\text{ T}$',
      '$4\\pi \\times 10^{-4}\\text{ T}$',
      '$2\\pi \\times 10^{-4}\\text{ T}$',
      '$16\\pi \\times 10^{-4}\\text{ T}$',
    ],
    correctAnswer: 0,
    solution:
      '$B = \\mu_0 n I = (4\\pi \\times 10^{-7})(1000)(2) = 8\\pi \\times 10^{-4}\\text{ T}$.',
  },
  {
    id: 'PHY-MAG-M09',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'When current in a primary coil changes from $4\\text{ A}$ to $0\\text{ A}$ in $0.1\\text{ s}$, an EMF of $12\\text{ V}$ is induced in a nearby secondary coil. Find the mutual inductance $M$ (in $\\text{mH}$) between the coils.',
    correctAnswer: 300,
    tolerance: 0,
    solution:
      '$|\\mathcal{E}| = M\\frac{\\Delta I}{\\Delta t} \\implies 12 = M\\frac{4}{0.1} \\implies M = 0.3\\text{ H} = 300\\text{ mH}$.',
  },
  {
    id: 'PHY-MAG-M10',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A charged particle enters a uniform magnetic field at an angle $\\theta = 60^\\circ$ to the field lines. Its trajectory will be a:',
    options: ['Helix', 'Circle', 'Straight line', 'Parabola'],
    correctAnswer: 0,
    solution:
      'Since $0^\\circ < \\theta < 90^\\circ$, the perpendicular velocity component causes circular motion while the parallel component causes uniform translation, producing a helix.',
  },
  {
    id: 'PHY-MAG-A01',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A conducting rod of length $L = 1\\text{ m}$ and resistance $r = 1\\,\\Omega$ slides smoothly at $v = 4\\text{ m/s}$ on resistanceless parallel rails in perpendicular $B = 1\\text{ T}$. The rails are terminated by two parallel resistors $R_1 = 2\\,\\Omega$ and $R_2 = 2\\,\\Omega$. Find the mechanical power (in $\\text{W}$) needed to sustain constant speed.',
    correctAnswer: 8,
    tolerance: 0,
    solution:
      '$\\mathcal{E} = BLv = 4\\text{ V}$, $R_{\\text{total}} = 1 + (2 \\parallel 2) = 2\\,\\Omega$, $I = 2\\text{ A}$, $P = \\mathcal{E}I = 8\\text{ W}$.',
  },
  {
    id: 'PHY-MAG-A02',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Irodov Style',
    question:
      'A conducting rod of length $L$ rotates in a plane perpendicular to a uniform magnetic field $B$ with angular velocity $\\omega$ about one of its ends. What is the EMF induced between its two ends?',
    options: [
      '$\\dfrac{1}{2}B\\omega L^2$',
      '$B\\omega L^2$',
      '$\\dfrac{1}{4}B\\omega L^2$',
      '$2B\\omega L^2$',
    ],
    correctAnswer: 0,
    solution:
      '$\\mathcal{E} = \\int_0^L B (\\omega r)\\,dr = \\frac{1}{2}B\\omega L^2$.',
  },
  {
    id: 'PHY-MAG-A03',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A cylindrical region of radius $R$ has a spatially uniform magnetic field $\\vec{B}(t) = B_0 t\\hat{k}$ ($B_0 > 0$). Which statements regarding the induced electric field $\\vec{E}$ are correct?',
    options: [
      'Induced electric field lines form concentric circles around the cylinder axis',
      'For $r < R$, the magnitude of induced electric field is $E = \\dfrac{B_0 r}{2}$',
      'For $r > R$, the magnitude of induced electric field is $E = \\dfrac{B_0 R^2}{2r}$',
      'The induced electric field is conservative',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'By Faraday’s law $\\oint \\vec{E}\\cdot d\\vec{l} = -\\frac{d\\Phi}{dt}$: for $r < R$, $E(2\\pi r) = \\pi r^2 B_0 \\implies E = \\frac{B_0 r}{2}$; for $r > R$, $E(2\\pi r) = \\pi R^2 B_0 \\implies E = \\frac{B_0 R^2}{2r}$. Induced electric fields are non-conservative.',
  },
  {
    id: 'PHY-MAG-A04',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A circular coil of resistance $10\\,\\Omega$ and area $0.2\\text{ m}^2$ with $50$ turns is rotated quickly by $180^\\circ$ from being perpendicular to a $0.5\\text{ T}$ magnetic field. Find the total charge (in $\\text{C}$) that flows through the coil.',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      '$\\Delta\\Phi = N A B (1 - (-1)) = 2 N A B = 2(50)(0.2)(0.5) = 10\\text{ Wb}$. Charge $q = \\frac{\\Delta\\Phi}{R} = \\frac{10}{10} = 1\\text{ C}$.',
  },
  {
    id: 'PHY-MAG-A05',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Irodov Style',
    question:
      'A long solid cylindrical wire of radius $R$ carries a uniformly distributed steady current $I$. What is the ratio of the magnetic field at $r = R/2$ to that at $r = 2R$ from the axis?',
    options: ['$1 : 1$', '$1 : 2$', '$2 : 1$', '$1 : 4$'],
    correctAnswer: 0,
    solution:
      'Inside ($r < R$): $B(R/2) = \\frac{\\mu_0 I (R/2)}{2\\pi R^2} = \\frac{\\mu_0 I}{4\\pi R}$. Outside ($r > R$): $B(2R) = \\frac{\\mu_0 I}{2\\pi (2R)} = \\frac{\\mu_0 I}{4\\pi R}$. Ratio $= 1 : 1$.',
  },
  {
    id: 'PHY-MAG-A06',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In an $LR$ circuit ($L = 2\\text{ H}, R = 4\\,\\Omega$) connected to a $12\\text{ V}$ battery at $t = 0$, find the rate of growth of current $\\frac{dI}{dt}$ (in $\\text{A/s}$) at $t = 0^+$.',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      'At $t = 0^+$, $I = 0$, so $L\\frac{dI}{dt} = \\mathcal{E} \\implies \\frac{dI}{dt} = \\frac{12}{2} = 6\\text{ A/s}$.',
  },
  {
    id: 'PHY-MAG-A07',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A charged particle of mass $m$ and charge $+q$ is released from rest at the origin in crossed uniform fields $\\vec{E} = E_0\\hat{j}$ and $\\vec{B} = B_0\\hat{k}$. Which statements describe its cycloidal motion?',
    options: [
      'The magnetic force does zero work on the particle at all times',
      'Maximum $y$-coordinate reached by the particle is $\\dfrac{2m E_0}{q B_0^2}$',
      'Maximum speed attained by the particle is $\\dfrac{2E_0}{B_0}$',
      'The particle moves in a straight line along $+y$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Magnetic force is always perpendicular to $\\vec{v}$ and does zero work. Solving Lorentz equations gives cycloid $y(t) = \\frac{mE_0}{qB_0^2}(1 - \\cos\\omega t)$, so $y_{\\max} = \\frac{2mE_0}{qB_0^2}$, and by energy $\\frac{1}{2}mv_{\\max}^2 = q E_0 y_{\\max} \\implies v_{\\max} = \\frac{2E_0}{B_0}$.',
  },
  {
    id: 'PHY-MAG-A08',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Irodov Style',
    question:
      'Two inductors $L_1 = 3\\text{ H}$ and $L_2 = 6\\text{ H}$ with negligible mutual inductance are connected in parallel. Find their equivalent inductance in $\\text{H}$.',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      '$L_{\\text{eq}} = \\frac{L_1 L_2}{L_1 + L_2} = \\frac{3 \\times 6}{3 + 6} = 2\\text{ H}$.',
  },
  {
    id: 'PHY-MAG-A09',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A uniform circular loop of radius $R$ carries current $I$ in a uniform magnetic field $\\vec{B}$ lying in the plane of the loop. What is the net magnetic force and torque magnitude on the loop respectively?',
    options: [
      '$0$ and $\\pi R^2 I B$',
      '$2\\pi R I B$ and $0$',
      '$0$ and $0$',
      '$2 R I B$ and $\\pi R^2 I B$',
    ],
    correctAnswer: 0,
    solution:
      'Net magnetic force on any closed current loop in a uniform magnetic field is zero. Since $\\vec{B}$ lies in the plane of the loop, $\\vec{m} \\perp \\vec{B}$, giving torque $\\tau = mB = (I\\pi R^2)B$.',
  },
  {
    id: 'PHY-MAG-A10',
    subject: 'Physics',
    chapter: 'Magnetism & Electromagnetic Induction',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each current configuration in Column I with the magnetic field magnitude at the specified point in Column II.',
    matrixRows: [
      'A. Centre of circular arc of radius $R$, angle $\\pi/2$, current $I$',
      'B. At distance $R$ from an infinitely long straight wire carrying $I$',
      'C. Inside ideal long solenoid ($n$ turns/m, current $I$)',
      'D. Along the axis of an infinitely long straight current-carrying wire',
    ],
    matrixCols: [
      'p. $0$',
      'q. $\\mu_0 n I$',
      'r. $\\dfrac{\\mu_0 I}{2\\pi R}$',
      's. $\\dfrac{\\mu_0 I}{8R}$',
    ],
    correctAnswer: {
      A: ['s'],
      B: ['r'],
      C: ['q'],
      D: ['p'],
    },
    solution:
      '- **A**: Quarter-circle gives $\\frac{1}{4}\\frac{\\mu_0 I}{2R} = \\frac{\\mu_0 I}{8R}$ (**s**).\n- **B**: Infinite wire gives $\\frac{\\mu_0 I}{2\\pi R}$ (**r**).\n- **C**: Solenoid gives $\\mu_0 n I$ (**q**).\n- **D**: Along axis $d\\vec{l} \\parallel \\vec{r}$, so $B = 0$ (**p**).',
  },

  // =========================================================================
  // CHAPTER 8: Optics (Ray & Wave) (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'PHY-OPT-M01',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In YDSE with $\\lambda = 600\\text{ nm}$, $d = 1\\text{ mm}$, and $D = 1\\text{ m}$, if the entire setup is immersed in a liquid of refractive index $\\mu = 1.5$, what is the new fringe width?',
    options: ['$0.4\\text{ mm}$', '$0.6\\text{ mm}$', '$0.9\\text{ mm}$', '$0.3\\text{ mm}$'],
    correctAnswer: 0,
    solution:
      '$\\beta\' = \\frac{\\lambda D}{\\mu d} = \\frac{600 \\times 10^{-9} \\times 1}{1.5 \\times 10^{-3}} = 0.4\\text{ mm}$.',
  },
  {
    id: 'PHY-OPT-M02',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'An object is placed $30\\text{ cm}$ in front of a convex lens of focal length $20\\text{ cm}$. Find the image distance (in $\\text{cm}$) on the other side of the lens.',
    correctAnswer: 60,
    tolerance: 0,
    solution:
      '$\\frac{1}{v} - \\frac{1}{-30} = \\frac{1}{20} \\implies \\frac{1}{v} = \\frac{1}{20} - \\frac{1}{30} = \\frac{1}{60} \\implies v = 60\\text{ cm}$.',
  },
  {
    id: 'PHY-OPT-M03',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the critical angle for total internal reflection from a medium of refractive index $\\mu = \\sqrt{2}$ into air?',
    options: ['$45^\\circ$', '$30^\\circ$', '$60^\\circ$', '$90^\\circ$'],
    correctAnswer: 0,
    solution:
      '$\\sin i_c = \\frac{1}{\\mu} = \\frac{1}{\\sqrt{2}} \\implies i_c = 45^\\circ$.',
  },
  {
    id: 'PHY-OPT-M04',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Two coherent sources of intensity ratio $9 : 1$ interfere. Find the ratio of maximum intensity $I_{\\max}$ to minimum intensity $I_{\\min}$ in the interference pattern.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2 = \\left(\\frac{3 + 1}{3 - 1}\\right)^2 = 4$.',
  },
  {
    id: 'PHY-OPT-M05',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Two thin lenses of power $+5\\text{ D}$ and $-3\\text{ D}$ are placed in contact coaxially. What is the focal length of the combination?',
    options: ['$+50\\text{ cm}$', '$-50\\text{ cm}$', '$+12.5\\text{ cm}$', '$+20\\text{ cm}$'],
    correctAnswer: 0,
    solution:
      '$P_{\\text{eq}} = 5 - 3 = +2\\text{ D}$, so $f_{\\text{eq}} = \\frac{1}{2}\\text{ m} = +50\\text{ cm}$.',
  },
  {
    id: 'PHY-OPT-M06',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Unpolarized light of intensity $I_0$ passes through two ideal polaroids whose pass axes are inclined at $60^\\circ$ to each other. What is the transmitted intensity?',
    options: ['$I_0 / 8$', '$I_0 / 4$', '$I_0 / 2$', '$3I_0 / 8$'],
    correctAnswer: 0,
    solution:
      'After the first polaroid, $I_1 = I_0/2$. By Malus’s law, $I_2 = I_1\\cos^2 60^\\circ = \\frac{I_0}{2}\\left(\\frac{1}{4}\\right) = \\frac{I_0}{8}$.',
  },
  {
    id: 'PHY-OPT-M07',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A concave mirror of focal length $15\\text{ cm}$ forms a real image twice the size of the object. Find the object distance (in $\\text{cm}$) in front of the mirror (enter magnitude).',
    correctAnswer: 22.5,
    tolerance: 0.1,
    solution:
      'For a real inverted image, $m = -2 = \\frac{f}{f - u} \\implies -2 = \\frac{-15}{-15 - u} \\implies 30 + 2u = -15 \\implies u = -22.5\\text{ cm}$.',
  },
  {
    id: 'PHY-OPT-M08',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In single-slit Fraunhofer diffraction with slit width $a$ and wavelength $\\lambda$, the angular width of the central maximum is:',
    options: [
      '$\\dfrac{2\\lambda}{a}$',
      '$\\dfrac{\\lambda}{a}$',
      '$\\dfrac{\\lambda}{2a}$',
      '$\\dfrac{4\\lambda}{a}$',
    ],
    correctAnswer: 0,
    solution:
      'First minima occur at $\\theta = \\pm \\frac{\\lambda}{a}$, so full angular width of the central maximum is $\\frac{2\\lambda}{a}$.',
  },
  {
    id: 'PHY-OPT-M09',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A glass slab ($\\mu = 1.5$) of thickness $6\\text{ cm}$ is placed over an ink dot on paper. How much does the dot appear raised (in $\\text{cm}$) when viewed normally from above?',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'Normal shift $\\Delta t = t\\left(1 - \\frac{1}{\\mu}\\right) = 6\\left(1 - \\frac{2}{3}\\right) = 2\\text{ cm}$.',
  },
  {
    id: 'PHY-OPT-M10',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'At Brewster’s polarizing angle $i_p$ for light incident from air onto a glass surface ($\\mu = \\sqrt{3}$), what is the angle between the reflected and refracted rays?',
    options: ['$90^\\circ$', '$60^\\circ$', '$30^\\circ$', '$120^\\circ$'],
    correctAnswer: 0,
    solution:
      'At Brewster’s angle ($\\tan i_p = \\mu$), $i_p + r = 90^\\circ$, so the reflected and refracted rays are mutually perpendicular ($90^\\circ$).',
  },
  {
    id: 'PHY-OPT-A01',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A thin equiconvex glass lens ($\\mu_g = 1.5$) of focal length $20\\text{ cm}$ in air rests on a horizontal plane mirror, and the gap is filled with water ($\\mu_w = 4/3$). At what height (in $\\text{cm}$) above the lens should a point object be placed so its image coincides with itself?',
    correctAnswer: 30,
    tolerance: 0,
    solution:
      '$R = 20\\text{ cm}$, $\\frac{1}{f_w} = (\\frac{4}{3}-1)(-\\frac{1}{20}) = -\\frac{1}{60}$. Equivalent focal length $\\frac{1}{F} = \\frac{2}{20} - \\frac{2}{60} = \\frac{1}{15}$, so $F = 15\\text{ cm}$ (concave mirror). Coincidence occurs at $2F = 30\\text{ cm}$.',
  },
  {
    id: 'PHY-OPT-A02',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In YDSE, a thin transparent mica sheet of thickness $t$ and refractive index $\\mu$ is placed in front of one slit. How many fringes shift across the central point of the screen?',
    options: [
      '$\\dfrac{(\\mu - 1)t}{\\lambda}$',
      '$\\dfrac{\\mu t}{\\lambda}$',
      '$\\dfrac{(\\mu + 1)t}{\\lambda}$',
      '$\\dfrac{(\\mu - 1)t}{2\\lambda}$',
    ],
    correctAnswer: 0,
    solution:
      'Additional optical path introduced is $\\Delta x = (\\mu - 1)t$. Since each fringe corresponds to $\\lambda$ path shift, number of fringes shifted is $\\frac{(\\mu - 1)t}{\\lambda}$.',
  },
  {
    id: 'PHY-OPT-A03',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'An equilateral glass prism ($A = 60^\\circ$) produces a minimum deviation of $30^\\circ$. If $\\sin 45^\\circ = \\frac{1}{\\sqrt{2}}$ and $\\sin 30^\\circ = \\frac{1}{2}$, find the square of the refractive index $\\mu^2$ of the prism glass.',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      '$\\mu = \\frac{\\sin((A + \\delta_m)/2)}{\\sin(A/2)} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\sqrt{2} \\implies \\mu^2 = 2$.',
  },
  {
    id: 'PHY-OPT-A04',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In a standard displacement-method experiment to measure the focal length of a convex lens, a screen is placed at fixed distance $D > 4f$ from an illuminated object, and sharp images are formed at two lens positions separated by $d$. Which relations are correct?',
    options: [
      'Focal length $f = \\dfrac{D^2 - d^2}{4D}$',
      'If $h_1$ and $h_2$ are the two image heights, object height $h_0 = \\sqrt{h_1 h_2}$',
      'Magnifications satisfy $m_1 m_2 = 1$',
      'The two lens positions correspond to $u_1 + u_2 = d$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Roots of $u^2 - Du + Df = 0$ give $d = |u_1 - u_2| = \\sqrt{D^2 - 4Df} \\implies f = \\frac{D^2 - d^2}{4D}$. By symmetry $v_1 = u_2$ and $v_2 = u_1$, so $m_1 m_2 = 1 \\implies h_0 = \\sqrt{h_1 h_2}$. Also $u_1 + u_2 = D \\neq d$.',
  },
  {
    id: 'PHY-OPT-A05',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Irodov Style',
    question:
      'A point source of light is placed at depth $h = 4\\text{ m}$ below the calm surface of a transparent liquid ($\\mu = 5/3$). Find the radius (in $\\text{m}$) of the bright circular patch on the liquid surface through which light escapes into air.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$\\sin i_c = \\frac{1}{\\mu} = \\frac{3}{5} \\implies \\tan i_c = \\frac{3}{4}$. Radius of circle of illuminance $R = h\\tan i_c = 4 \\times \\frac{3}{4} = 3\\text{ m}$.',
  },
  {
    id: 'PHY-OPT-A06',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In a YDSE experiment using bichromatic light of wavelengths $\\lambda_1 = 400\\text{ nm}$ and $\\lambda_2 = 600\\text{ nm}$ ($d = 1\\text{ mm}, D = 1\\text{ m}$), what is the minimum non-zero distance from the central maximum where bright fringes of both wavelengths coincide?',
    options: ['$1.2\\text{ mm}$', '$0.6\\text{ mm}$', '$2.4\\text{ mm}$', '$0.4\\text{ mm}$'],
    correctAnswer: 0,
    solution:
      '$n_1 \\lambda_1 = n_2 \\lambda_2 \\implies 400 n_1 = 600 n_2 \\implies \\frac{n_1}{n_2} = \\frac{3}{2}$. Minimum coincidence: $y = 3\\frac{\\lambda_1 D}{d} = 3 \\times 0.4\\text{ mm} = 1.2\\text{ mm}$.',
  },
  {
    id: 'PHY-OPT-A07',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A point object moves towards a stationary plane mirror at $4\\text{ m/s}$, while the mirror itself moves towards the object at $2\\text{ m/s}$. Find the speed (in $\\text{m/s}$) of the image relative to the ground.',
    correctAnswer: 8,
    tolerance: 0,
    solution:
      '$v_{\\text{image}} + v_{\\text{obj}} = 2 v_{\\text{mirror}}$. Taking $+x$ towards the mirror: $v_o = +4$, $v_m = -2$, so $v_i = 2(-2) - 4 = -8\\text{ m/s}$. Speed is $8\\text{ m/s}$.',
  },
  {
    id: 'PHY-OPT-A08',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'Irodov Style',
    question:
      'A ray of light is incident at grazing incidence ($i \\approx 90^\\circ$) on one face of a prism of refracting angle $A$ and refractive index $\\mu$. For the ray NOT to emerge from the second face regardless of $i$, what must be true?',
    options: [
      '$A > 2 i_c$',
      '$A < i_c$',
      '$A = i_c$',
      '$A < 2i_c$',
    ],
    correctAnswer: 0,
    solution:
      'Maximum possible angle of refraction at the first face is $r_1 = i_c$. Then $r_2 = A - r_1 \\ge A - i_c$. To ensure $r_2 > i_c$ always (total internal reflection at second face), we require $A - i_c > i_c \\implies A > 2i_c$.',
  },
  {
    id: 'PHY-OPT-A09',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'An astronomical telescope in normal adjustment has an objective of focal length $100\\text{ cm}$ and an eyepiece of focal length $5\\text{ cm}$. Find its angular magnifying power (magnitude).',
    correctAnswer: 20,
    tolerance: 0,
    solution:
      'In normal adjustment, $|M| = \\frac{f_o}{f_e} = \\frac{100}{5} = 20$.',
  },
  {
    id: 'PHY-OPT-A10',
    subject: 'Physics',
    chapter: 'Optics (Ray & Wave)',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each optical instrument / mirror condition in Column I with the nature of the image formed in Column II.',
    matrixRows: [
      'A. Object between $F$ and $2F$ of a convex lens',
      'B. Object anywhere in front of a convex mirror (real object)',
      'C. Object between pole and focus of a concave mirror',
      'D. Object anywhere in front of a concave lens (real object)',
    ],
    matrixCols: [
      'p. Real',
      'q. Virtual',
      'r. Magnified',
      's. Diminished',
    ],
    correctAnswer: {
      A: ['p', 'r'],
      B: ['q', 's'],
      C: ['q', 'r'],
      D: ['q', 's'],
    },
    solution:
      '- **A**: Real, inverted, magnified (**p, r**).\n- **B**: Virtual, erect, diminished (**q, s**).\n- **C**: Virtual, erect, magnified (**q, r**).\n- **D**: Virtual, erect, diminished (**q, s**).',
  },

  // =========================================================================
  // CHAPTER 9: Modern Physics & Nuclear (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'PHY-MOD-M01',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which transition in $\\text{He}^+$ emits a photon of the exact same wavelength as the first Balmer line ($n = 3 \\to n = 2$) of Hydrogen?',
    options: ['$n = 6 \\to n = 4$', '$n = 4 \\to n = 2$', '$n = 5 \\to n = 3$', '$n = 3 \\to n = 1$'],
    correctAnswer: 0,
    solution:
      '$Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ matches $1^2\\left(\\frac{1}{2^2} - \\frac{1}{3^2}\\right)$ when $n_1 = 2Z = 4$ and $n_2 = 3Z = 6$.',
  },
  {
    id: 'PHY-MOD-M02',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A metal has work function $\\phi = 2.1\\text{ eV}$. Photons of energy $4.5\\text{ eV}$ are incident on it. Find the stopping potential (in $\\text{V}$).',
    correctAnswer: 2.4,
    tolerance: 0.05,
    solution:
      '$eV_0 = h\\nu - \\phi = 4.5 - 2.1 = 2.4\\text{ eV} \\implies V_0 = 2.4\\text{ V}$.',
  },
  {
    id: 'PHY-MOD-M03',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A proton and an $\\alpha$-particle are accelerated from rest through the same potential difference $V$. What is the ratio of their de Broglie wavelengths $\\lambda_p : \\lambda_\\alpha$?',
    options: ['$2\\sqrt{2} : 1$', '$2 : 1$', '$\\sqrt{2} : 1$', '$4 : 1$'],
    correctAnswer: 0,
    solution:
      '$\\lambda = \\frac{h}{\\sqrt{2mqV}} \\propto \\frac{1}{\\sqrt{mq}}$. With $m_\\alpha = 4m_p$ and $q_\\alpha = 2q_p$, $\\frac{\\lambda_p}{\\lambda_\\alpha} = \\sqrt{4 \\times 2} = 2\\sqrt{2}$.',
  },
  {
    id: 'PHY-MOD-M04',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A radioactive sample has a half-life of $5\\text{ days}$. What percentage of the original sample remains undecayed after $15\\text{ days}$?',
    correctAnswer: 12.5,
    tolerance: 0.1,
    solution:
      '$15\\text{ days} = 3$ half-lives. Fraction remaining $= (1/2)^3 = 1/8 = 12.5\\%$.',
  },
  {
    id: 'PHY-MOD-M05',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the ratio of the nuclear radius of ${}^{27}\\text{Al}$ to that of ${}^{64}\\text{Cu}$?',
    options: ['$3 : 4$', '$27 : 64$', '$9 : 16$', '$1 : 2$'],
    correctAnswer: 0,
    solution:
      'Nuclear radius $R = R_0 A^{1/3} \\implies \\frac{R_1}{R_2} = \\left(\\frac{27}{64}\\right)^{1/3} = \\frac{3}{4}$.',
  },
  {
    id: 'PHY-MOD-M06',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In a hydrogen atom, an electron jumps from $n = 4$ to $n = 1$. How many distinct spectral lines are possible in the emission spectrum of a large collection of such excited atoms?',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      'Maximum number of emission lines $= \\frac{n(n-1)}{2} = \\frac{4 \\times 3}{2} = 6$.',
  },
  {
    id: 'PHY-MOD-M07',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In an X-ray tube operated at accelerating voltage $V = 31\\text{ kV}$ ($hc = 1240\\text{ eV}\\cdot\\text{nm}$), what is the shortest cutoff wavelength $\\lambda_{\\min}$ emitted?',
    options: ['$0.04\\text{ nm}$', '$0.4\\text{ nm}$', '$0.02\\text{ nm}$', '$0.08\\text{ nm}$'],
    correctAnswer: 0,
    solution:
      '$\\lambda_{\\min} = \\frac{hc}{eV} = \\frac{1240\\text{ eV}\\cdot\\text{nm}}{31000\\text{ eV}} = 0.04\\text{ nm}$.',
  },
  {
    id: 'PHY-MOD-M08',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A p-n junction diode can act as a rectifier because it:',
    options: [
      'Conducts easily in forward bias and blocks current in reverse bias',
      'Amplifies AC signals',
      'Stores charge like a capacitor',
      'Has identical resistance in both bias directions',
    ],
    correctAnswer: 0,
    solution:
      'A p-n junction presents very low dynamic resistance when forward biased and extremely high resistance when reverse biased, converting AC into unidirectional DC.',
  },
  {
    id: 'PHY-MOD-M09',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'In a nuclear fission reaction, a mass defect of $\\Delta m = 0.2\\text{ u}$ occurs ($1\\text{ u} = 931.5\\text{ MeV}/c^2$). Find the energy released in $\\text{MeV}$ (rounded to nearest integer).',
    correctAnswer: 186,
    tolerance: 1,
    solution:
      '$Q = \\Delta m \\times 931.5 = 0.2 \\times 931.5 = 186.3\\text{ MeV} \\approx 186\\text{ MeV}$.',
  },
  {
    id: 'PHY-MOD-M10',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In a common-emitter NPN transistor amplifier, if base current changes by $20\\,\\mu\\text{A}$ and collector current changes by $2\\text{ mA}$, what is the current gain $\\beta$?',
    options: ['$100$', '$50$', '$200$', '$10$'],
    correctAnswer: 0,
    solution:
      '$\\beta = \\frac{\\Delta I_C}{\\Delta I_B} = \\frac{2 \\times 10^{-3}}{20 \\times 10^{-6}} = 100$.',
  },
  {
    id: 'PHY-MOD-A01',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A radioactive nucleus decays via two simultaneous channels with half-lives $T_1 = 6\\text{ h}$ and $T_2 = 12\\text{ h}$. Find the effective half-life (in hours) of the sample.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$\\frac{1}{T_{\\text{eff}}} = \\frac{1}{6} + \\frac{1}{12} = \\frac{1}{4} \\implies T_{\\text{eff}} = 4\\text{ h}$.',
  },
  {
    id: 'PHY-MOD-A02',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A monochromatic laser beam of power $P = 3.3\\text{ mW}$ and wavelength $\\lambda = 600\\text{ nm}$ falls normally on a perfectly reflecting mirror. What force does it exert on the mirror ($c = 3 \\times 10^8\\text{ m/s}$)?',
    options: [
      '$2.2 \\times 10^{-11}\\text{ N}$',
      '$1.1 \\times 10^{-11}\\text{ N}$',
      '$4.4 \\times 10^{-11}\\text{ N}$',
      '$3.3 \\times 10^{-11}\\text{ N}$',
    ],
    correctAnswer: 0,
    solution:
      'For complete reflection, radiation force $F = \\frac{2P}{c} = \\frac{2 \\times 3.3 \\times 10^{-3}}{3 \\times 10^8} = 2.2 \\times 10^{-11}\\text{ N}$.',
  },
  {
    id: 'PHY-MOD-A03',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In a hydrogen atom, an electron in the $n = 2$ state absorbs a photon and jumps to $n = 3$ ($E_n = -13.6/n^2\\text{ eV}$). Which statements are correct?',
    options: [
      'Kinetic energy of the electron decreases',
      'Potential energy of the electron increases (becomes less negative)',
      'Angular momentum increases by $\\dfrac{h}{2\\pi}$',
      'Speed of the electron increases',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'As $n$ increases: $v_n \\propto 1/n$ decreases (so $K = -E$ decreases), $U = 2E = -27.2/n^2$ increases towards zero, and $L = n\\frac{h}{2\\pi}$ increases by $\\frac{h}{2\\pi}$.',
  },
  {
    id: 'PHY-MOD-A04',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Irodov Style',
    question:
      'A free hydrogen atom initially at rest emits a photon of energy $10.2\\text{ eV}$ ($n=2 \\to n=1$). What is the recoil kinetic energy (in $10^{-8}\\text{ eV}$) of the atom? Take $mc^2 \\approx 9.38 \\times 10^8\\text{ eV}$ and round to nearest integer (hint: $\\frac{E^2}{2mc^2} \\approx \\frac{104}{18.76} \\times 10^{-8}$).',
    correctAnswer: 6,
    tolerance: 1,
    solution:
      'Recoil momentum $p = E/c$, so $K_{\\text{recoil}} = \\frac{p^2}{2m} = \\frac{E^2}{2mc^2} = \\frac{(10.2)^2}{2 \\times 9.38 \\times 10^8} \\approx 5.55 \\times 10^{-8}\\text{ eV} \\approx 6 \\times 10^{-8}\\text{ eV}$.',
  },
  {
    id: 'PHY-MOD-A05',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A nucleus of mass $M$ initially at rest decays into two daughter nuclei of masses $m_1$ and $m_2$, releasing total kinetic energy $Q$. What is the kinetic energy of daughter nucleus $m_1$?',
    options: [
      '$\\dfrac{m_2}{m_1 + m_2}Q$',
      '$\\dfrac{m_1}{m_1 + m_2}Q$',
      '$\\dfrac{Q}{2}$',
      '$\\dfrac{m_1}{m_2}Q$',
    ],
    correctAnswer: 0,
    solution:
      'By momentum conservation $p_1 = p_2 = p$, so $K_1 = \\frac{p^2}{2m_1}$ and $K_2 = \\frac{p^2}{2m_2}$. Since $K_1 + K_2 = Q$, $K_1 = \\frac{m_2}{m_1 + m_2}Q$.',
  },
  {
    id: 'PHY-MOD-A06',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'According to Moseley’s law $\\sqrt{\\nu} = a(Z - b)$, for $K_\\alpha$ X-rays ($b = 1$), if the $K_\\alpha$ wavelength for $Z = 11$ is $\\lambda_1$, and for another element $Z$ it is $\\lambda_1 / 4$, find the atomic number $Z$ of that element.',
    correctAnswer: 21,
    tolerance: 0,
    solution:
      'Since $\\nu \\propto \\frac{1}{\\lambda} \\propto (Z - 1)^2$, quadrupling $\\nu$ doubles $(Z - 1)$: $Z - 1 = 2(11 - 1) = 20 \\implies Z = 21$.',
  },
  {
    id: 'PHY-MOD-A07',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A freshly prepared radioactive sample $A$ has decay constant $\\lambda$ and initial nuclei $N_0$, decaying into stable $B$. Which statements are correct?',
    options: [
      'Activity at time $t$ is $\\lambda N_0 e^{-\\lambda t}$',
      'Mean life of nuclei in $A$ is $\\tau = 1/\\lambda$',
      'Number of daughter nuclei $B$ at time $t$ is $N_0(1 - e^{-\\lambda t})$',
      'Activity becomes zero at $t = 2 T_{1/2}$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Exponential decay gives $N_A(t) = N_0 e^{-\\lambda t}$, $N_B(t) = N_0(1 - e^{-\\lambda t})$, activity $R(t) = \\lambda N_A(t)$, and mean life $\\tau = 1/\\lambda$.',
  },
  {
    id: 'PHY-MOD-A08',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A Zener diode with breakdown voltage $6\\text{ V}$ is connected across an unregulated $10\\text{ V}$ supply through a series resistor $R_s = 100\\,\\Omega$, with a load resistor $R_L = 300\\,\\Omega$ in parallel with the Zener. Find the current (in $\\text{mA}$) flowing through the Zener diode.',
    correctAnswer: 20,
    tolerance: 0,
    solution:
      'Since $V_L = 6\\text{ V}$, current through $R_s$ is $I_s = \\frac{10 - 6}{100} = 40\\text{ mA}$. Load current $I_L = \\frac{6}{300} = 20\\text{ mA}$. Zener current $I_Z = I_s - I_L = 20\\text{ mA}$.',
  },
  {
    id: 'PHY-MOD-A09',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'What is the minimum kinetic energy a neutron moving toward a stationary hydrogen atom (in ground state) must have to excite it to the first excited state ($\\Delta E = 10.2\\text{ eV}$)? (Take $m_n \\approx m_H$)',
    options: ['$20.4\\text{ eV}$', '$10.2\\text{ eV}$', '$13.6\\text{ eV}$', '$15.3\\text{ eV}$'],
    correctAnswer: 0,
    solution:
      'Maximum fractional kinetic energy available for internal excitation in an equal-mass collision is $\\frac{1}{2}K_i$. Setting $\\frac{1}{2}K_i = 10.2\\text{ eV}$ gives $K_i = 20.4\\text{ eV}$.',
  },
  {
    id: 'PHY-MOD-A10',
    subject: 'Physics',
    chapter: 'Modern Physics & Nuclear',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each hydrogen spectral series in Column I with its lower state $n_1$ and electromagnetic region in Column II.',
    matrixRows: [
      'A. Lyman series',
      'B. Balmer series',
      'C. Paschen series',
      'D. Brackett series',
    ],
    matrixCols: [
      'p. Ultraviolet ($n_1 = 1$)',
      'q. Visible ($n_1 = 2$)',
      'r. Infrared ($n_1 = 3$)',
      's. Infrared ($n_1 = 4$)',
    ],
    correctAnswer: {
      A: ['p'],
      B: ['q'],
      C: ['r'],
      D: ['s'],
    },
    solution:
      '- **A (Lyman)**: $n_1 = 1$, UV (**p**).\n- **B (Balmer)**: $n_1 = 2$, Visible (**q**).\n- **C (Paschen)**: $n_1 = 3$, IR (**r**).\n- **D (Brackett)**: $n_1 = 4$, IR (**s**).',
  },

  // =========================================================================
  // CHAPTER 10: Alternating Current & EM Waves (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'PHY-ACW-M01',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In a series $LCR$ circuit, $R = 30\\,\\Omega$, $X_L = 80\\,\\Omega$, and $X_C = 40\\,\\Omega$. What is the power factor $\\cos\\phi$ of the circuit?',
    options: ['$0.6$', '$0.8$', '$0.5$', '$0.75$'],
    correctAnswer: 0,
    solution:
      '$Z = \\sqrt{30^2 + (80 - 40)^2} = 50\\,\\Omega$. Power factor $\\cos\\phi = \\frac{R}{Z} = \\frac{30}{50} = 0.6$.',
  },
  {
    id: 'PHY-ACW-M02',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'An AC voltage $V(t) = 200\\sqrt{2}\\sin(100\\pi t)\\text{ V}$ is applied across a pure $40\\,\\Omega$ resistor. Find the RMS current (in $\\text{A}$) through the resistor.',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      '$V_{\\text{rms}} = \\frac{200\\sqrt{2}}{\\sqrt{2}} = 200\\text{ V}$. Thus $I_{\\text{rms}} = \\frac{200}{40} = 5\\text{ A}$.',
  },
  {
    id: 'PHY-ACW-M03',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the resonant angular frequency $\\omega_0$ of a series $LCR$ circuit with $L = 0.2\\text{ mH}$ and $C = 8\\,\\mu\\text{F}$?',
    options: [
      '$2.5 \\times 10^4\\text{ rad/s}$',
      '$2.5 \\times 10^3\\text{ rad/s}$',
      '$5 \\times 10^3\\text{ rad/s}$',
      '$1.25 \\times 10^4\\text{ rad/s}$',
    ],
    correctAnswer: 0,
    solution:
      '$\\omega_0 = \\frac{1}{\\sqrt{LC}} = \\frac{1}{\\sqrt{0.2 \\times 10^{-3} \\times 8 \\times 10^{-6}}} = \\frac{1}{\\sqrt{16 \\times 10^{-10}}} = \\frac{1}{4 \\times 10^{-5}} = 2.5 \\times 10^4\\text{ rad/s}$.',
  },
  {
    id: 'PHY-ACW-M04',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'In a plane electromagnetic wave in vacuum, the electric field amplitude is $E_0 = 60\\text{ V/m}$. Taking $c = 3 \\times 10^8\\text{ m/s}$, find the magnetic field amplitude $B_0$ in $\\text{nT}$ ($10^{-9}\\text{ T}$).',
    correctAnswer: 200,
    tolerance: 0,
    solution:
      '$B_0 = \\frac{E_0}{c} = \\frac{60}{3 \\times 10^8} = 2 \\times 10^{-7}\\text{ T} = 200\\text{ nT}$.',
  },
  {
    id: 'PHY-ACW-M05',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'An ideal step-down transformer steps down $2200\\text{ V}$ to $220\\text{ V}$. If the primary coil has $4000$ turns, how many turns does the secondary coil have?',
    options: ['$400$', '$40000$', '$200$', '$1000$'],
    correctAnswer: 0,
    solution:
      '$\\frac{N_s}{N_p} = \\frac{V_s}{V_p} \\implies N_s = 4000 \\times \\frac{220}{2200} = 400$.',
  },
  {
    id: 'PHY-ACW-M06',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'For a plane EM wave propagating along $+z$ with electric field along $+x$ at a given instant, what is the direction of the magnetic field $\\vec{B}$ at that instant?',
    options: ['$+y$', '$-y$', '$+x$', '$-z$'],
    correctAnswer: 0,
    solution:
      'Propagation direction is $\\hat{E} \\times \\hat{B}$. Since $\\hat{i} \\times \\hat{j} = \\hat{k}$, $\\vec{B}$ points along $+y$.',
  },
  {
    id: 'PHY-ACW-M07',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A parallel-plate capacitor of capacitance $2\\,\\mu\\text{F}$ is being charged so that the voltage across it increases at $5\\text{ V/s}$. Find the displacement current (in $\\mu\\text{A}$) between the plates.',
    correctAnswer: 10,
    tolerance: 0,
    solution:
      '$I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = C\\frac{dV}{dt} = (2\\,\\mu\\text{F})(5\\text{ V/s}) = 10\\,\\mu\\text{A}$.',
  },
  {
    id: 'PHY-ACW-M08',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which electromagnetic waves have the shortest wavelength among the following?',
    options: ['Gamma rays', 'X-rays', 'Ultraviolet rays', 'Microwaves'],
    correctAnswer: 0,
    solution:
      'Gamma rays have the highest frequency and shortest wavelength in the electromagnetic spectrum.',
  },
  {
    id: 'PHY-ACW-M09',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'An AC source delivers $V_{\\text{rms}} = 100\\text{ V}$ and $I_{\\text{rms}} = 4\\text{ A}$ at a phase lag of $60^\\circ$. Find the average real power (in $\\text{W}$) consumed by the load.',
    correctAnswer: 200,
    tolerance: 0,
    solution:
      '$P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi = 100 \\times 4 \\times \\cos 60^\\circ = 400 \\times 0.5 = 200\\text{ W}$.',
  },
  {
    id: 'PHY-ACW-M10',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In an $LC$ oscillating circuit ($L = 10\\text{ mH}, C = 100\\,\\mu\\text{F}$), if the maximum charge on the capacitor is $2\\text{ mC}$, what is the maximum current in the inductor?',
    options: ['$2\\text{ A}$', '$1\\text{ A}$', '$4\\text{ A}$', '$0.5\\text{ A}$'],
    correctAnswer: 0,
    solution:
      '$\\omega = \\frac{1}{\\sqrt{10^{-2} \\times 10^{-4}}} = 1000\\text{ rad/s}$, so $I_{\\max} = \\omega Q_{\\max} = 1000 \\times 2 \\times 10^{-3} = 2\\text{ A}$.',
  },
  {
    id: 'PHY-ACW-A01',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each physical quantity in Column I for a series $LCR$ circuit or vacuum EM wave with its expression/property in Column II.',
    matrixRows: [
      'A. Quality factor $Q$ at resonance',
      'B. Average power dissipated in a pure inductor over one cycle',
      'C. Phase difference between $\\vec{E}$ and $\\vec{B}$ in a vacuum EM wave',
      'D. Impedance at resonant angular frequency $\\omega_0 = 1/\\sqrt{LC}$',
    ],
    matrixCols: [
      'p. Zero',
      'q. $\\frac{1}{R}\\sqrt{\\frac{L}{C}}$',
      'r. $R$',
      's. Dimensionless',
    ],
    correctAnswer: {
      A: ['q', 's'],
      B: ['p'],
      C: ['p'],
      D: ['r'],
    },
    solution:
      '- **A**: $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$, dimensionless (**q, s**).\n- **B**: $\\cos(\\pi/2) = 0$ (**p**).\n- **C**: $\\vec{E}$ and $\\vec{B}$ oscillate in phase (**p**).\n- **D**: At resonance $X_L = X_C \\implies Z = R$ (**r**).',
  },
  {
    id: 'PHY-ACW-A02',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A series $LCR$ circuit has $R = 10\\,\\Omega$, $L = 0.5\\text{ H}$, and $C = 200\\,\\mu\\text{F}$. Find the quality factor $Q$ of the circuit at resonance.',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      '$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{1}{10}\\sqrt{\\frac{0.5}{200 \\times 10^{-6}}} = \\frac{1}{10}\\sqrt{2500} = 5$.',
  },
  {
    id: 'PHY-ACW-A03',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In a series $RLC$ circuit driven by an AC source of constant amplitude $V_0$ and variable frequency $\\omega$, the RMS voltages across $R$, $L$, and $C$ are $40\\text{ V}$, $70\\text{ V}$, and $40\\text{ V}$ respectively. What is the RMS voltage of the source?',
    options: ['$50\\text{ V}$', '$150\\text{ V}$', '$70\\text{ V}$', '$30\\text{ V}$'],
    correctAnswer: 0,
    solution:
      '$V_{\\text{rms}} = \\sqrt{V_R^2 + (V_L - V_C)^2} = \\sqrt{40^2 + (70 - 40)^2} = 50\\text{ V}$.',
  },
  {
    id: 'PHY-ACW-A04',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'Irodov Style',
    question:
      'A pulsating current consists of $I(t) = 3 + 4\\sin(\\omega t)\\text{ A}$. Find the square of its RMS value ($I_{\\text{rms}}^2$ in $\\text{A}^2$).',
    correctAnswer: 17,
    tolerance: 0,
    solution:
      '$I_{\\text{rms}}^2 = \\langle (3 + 4\\sin\\omega t)^2 \\rangle = 9 + 0 + 16\\left(\\frac{1}{2}\\right) = 17\\text{ A}^2$.',
  },
  {
    id: 'PHY-ACW-A05',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In an electromagnetic wave travelling in vacuum, which of the following statements are correct?',
    options: [
      'Average electric energy density equals average magnetic energy density',
      'Total average energy density is $\\dfrac{1}{2}\\varepsilon_0 E_0^2$',
      'Average intensity (Poynting flux) is $I = \\dfrac{1}{2}\\varepsilon_0 c E_0^2$',
      'The wave speed depends on the frequency in vacuum',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'In vacuum, $\\langle u_E \\rangle = \\langle u_B \\rangle = \\frac{1}{4}\\varepsilon_0 E_0^2$, so total $\\langle u \\rangle = \\frac{1}{2}\\varepsilon_0 E_0^2$ and intensity $I = \\langle u \\rangle c = \\frac{1}{2}\\varepsilon_0 c E_0^2$. Speed $c$ in vacuum is independent of frequency.',
  },
  {
    id: 'PHY-ACW-A06',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A half-wave rectifier feeds a $100\\,\\Omega$ load from a $200\\text{ V}$ peak AC sine source (ideal diode). Find the RMS voltage (in $\\text{V}$) across the load.',
    correctAnswer: 100,
    tolerance: 0,
    solution:
      'For a half-wave rectified sine wave, $V_{\\text{rms}} = \\frac{V_0}{2} = \\frac{200}{2} = 100\\text{ V}$.',
  },
  {
    id: 'PHY-ACW-A07',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In a series $LCR$ circuit with resonant frequency $\\omega_0$ and bandwidth $\\Delta\\omega$ (between half-power frequencies $\\omega_1 < \\omega_2$), which relation holds?',
    options: [
      '$\\omega_0 = \\sqrt{\\omega_1 \\omega_2}$ and $\\Delta\\omega = \\dfrac{R}{L}$',
      '$\\omega_0 = \\dfrac{\\omega_1 + \\omega_2}{2}$ and $\\Delta\\omega = \\dfrac{L}{R}$',
      '$\\omega_0 = \\sqrt{\\omega_1 \\omega_2}$ and $\\Delta\\omega = \\dfrac{2R}{L}$',
      '$\\omega_0 = \\omega_2 - \\omega_1$',
    ],
    correctAnswer: 0,
    solution:
      'At half-power frequencies, $X_L - X_C = \\pm R$, yielding $\\omega_1 \\omega_2 = \\frac{1}{LC} = \\omega_0^2$ and bandwidth $\\omega_2 - \\omega_1 = \\frac{R}{L}$.',
  },
  {
    id: 'PHY-ACW-A08',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A point source emits EM waves isotropically with power $120\\text{ W}$. Using $\\varepsilon_0 = \\frac{1}{36\\pi \\times 10^9}\\text{ F/m}$ and $c = 3 \\times 10^8\\text{ m/s}$, find the RMS electric field (in $\\text{V/m}$) at distance $10\\text{ m}$ from the source.',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      '$I = \\frac{P}{4\\pi r^2} = \\frac{120}{400\\pi} = \\frac{0.3}{\\pi}\\text{ W/m}^2$. Using $I = \\varepsilon_0 c E_{\\text{rms}}^2$ with $\\varepsilon_0 c = \\frac{1}{120\\pi}$, we get $E_{\\text{rms}}^2 = \\frac{0.3}{\\pi}\\times 120\\pi = 36 \\implies E_{\\text{rms}} = 6\\text{ V/m}$.',
  },
  {
    id: 'PHY-ACW-A09',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'An AC source is connected across a black box containing two series elements. Current leads the applied voltage by $\\pi/4$, and the current amplitude increases when the angular frequency $\\omega$ increases. What are the two elements?',
    options: [
      'A resistor $R$ and a capacitor $C$',
      'A resistor $R$ and an inductor $L$',
      'An inductor $L$ and a capacitor $C$ only',
      'Two resistors only',
    ],
    correctAnswer: 0,
    solution:
      'Current leading voltage implies capacitive reactance dominates; in a series $RC$ circuit, $Z = \\sqrt{R^2 + (1/\\omega C)^2}$ decreases as $\\omega$ increases, so current amplitude increases.',
  },
  {
    id: 'PHY-ACW-A10',
    subject: 'Physics',
    chapter: 'Alternating Current & EM Waves',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A transformer with $90\\%$ efficiency has $200\\text{ V}$ across its primary drawing $5\\text{ A}$. If the secondary output voltage is $300\\text{ V}$, find the secondary output current in $\\text{A}$.',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$P_{\\text{in}} = 200 \\times 5 = 1000\\text{ W}$. $P_{\\text{out}} = 0.9 \\times 1000 = 900\\text{ W}$. Thus $I_s = \\frac{900}{300} = 3\\text{ A}$.',
  },
];

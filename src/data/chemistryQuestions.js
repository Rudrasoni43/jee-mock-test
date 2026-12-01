/**
 * ============================================================================
 * CHEMISTRY QUESTION BANK (200 Questions: 10 Chapters × 20 Questions each)
 * 10 JEE Main + 10 JEE Advanced per chapter
 * ============================================================================
 */
export const CHEMISTRY_QUESTIONS = [
  // =========================================================================
  // CHAPTER 1: Mole Concept & Atomic Structure (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'CHE-MOL-M01',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'For a hydrogen atom, what is the ratio of the radius of the $3^{\\text{rd}}$ Bohr orbit to that of the $1^{\\text{st}}$ Bohr orbit, and the number of radial nodes in a $4p$ orbital respectively?',
    options: ['$9:1$ and $2$', '$3:1$ and $3$', '$9:1$ and $3$', '$27:1$ and $2$'],
    correctAnswer: 0,
    solution:
      '$r_n \\propto n^2 \\implies r_3 : r_1 = 9 : 1$. Radial nodes $= n - l - 1 = 4 - 1 - 1 = 2$.',
  },
  {
    id: 'CHE-MOL-M02',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A $20\\text{ mL}$ sample of $0.5\\text{ M}$ $\\text{H}_2\\text{SO}_4$ is mixed with $30\\text{ mL}$ of $0.2\\text{ M}$ $\\text{NaOH}$. How many millimoles of $\\text{H}^+$ remain unreacted?',
    correctAnswer: 14,
    tolerance: 0,
    solution:
      'Millimoles of $\\text{H}^+ = 2 \\times 20 \\times 0.5 = 20$. Millimoles of $\\text{OH}^- = 30 \\times 0.2 = 6$. Unreacted $\\text{H}^+ = 20 - 6 = 14\\text{ mmol}$.',
  },
  {
    id: 'CHE-MOL-M03',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the molarity of pure water (density $= 1\\text{ g/mL}$, molar mass $= 18\\text{ g/mol}$)?',
    options: ['$55.55\\text{ M}$', '$18.0\\text{ M}$', '$1.0\\text{ M}$', '$50.0\\text{ M}$'],
    correctAnswer: 0,
    solution:
      'In $1\\text{ L}$ ($1000\\text{ g}$) of water, moles $= \\frac{1000}{18} = 55.55\\text{ mol}$, so molarity is $55.55\\text{ M}$.',
  },
  {
    id: 'CHE-MOL-M04',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Calculate the spin-only magnetic moment (in BM, rounded to nearest integer) of a $\\text{Mn}^{2+}$ ion ($Z = 25$).',
    correctAnswer: 6,
    tolerance: 0.2,
    solution:
      '$\\text{Mn}^{2+}$ is $3d^5$ with $n = 5$ unpaired electrons. $\\mu = \\sqrt{n(n+2)} = \\sqrt{35} \\approx 5.92\\text{ BM} \\approx 6$.',
  },
  {
    id: 'CHE-MOL-M05',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which set of quantum numbers $(n, l, m_l, m_s)$ is NOT permissible for an electron in an atom?',
    options: [
      '$(3, 3, 0, +1/2)$',
      '$(4, 2, -1, -1/2)$',
      '$(2, 1, 0, +1/2)$',
      '$(3, 0, 0, -1/2)$',
    ],
    correctAnswer: 0,
    solution:
      'For a given $n$, $l$ can only take integer values from $0$ to $n - 1$. Thus $n = 3, l = 3$ is invalid.',
  },
  {
    id: 'CHE-MOL-M06',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'An organic compound contains $40\\%$ carbon, $6.67\\%$ hydrogen, and $53.33\\%$ oxygen by mass. If its molecular mass is $180\\text{ g/mol}$, how many carbon atoms are present in one molecule?',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      'Mole ratio $\\text{C}:\\text{H}:\\text{O} = \\frac{40}{12} : \\frac{6.67}{1} : \\frac{53.33}{16} = 3.33 : 6.67 : 3.33 = 1 : 2 : 1$. Empirical formula $\\text{CH}_2\\text{O}$ (mass $30$). $n = 180/30 = 6 \\implies \\text{C}_6\\text{H}_{12}\\text{O}_6$ ($6$ C atoms).',
  },
  {
    id: 'CHE-MOL-M07',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'According to the Bohr model, what is the ionisation energy of $\\text{Li}^{2+}$ ($Z = 3$) from its ground state ($E_1(\\text{H}) = -13.6\\text{ eV}$)?',
    options: ['$122.4\\text{ eV}$', '$54.4\\text{ eV}$', '$40.8\\text{ eV}$', '$13.6\\text{ eV}$'],
    correctAnswer: 0,
    solution:
      '$\\text{IE} = 13.6 \\times Z^2 = 13.6 \\times 3^2 = 122.4\\text{ eV}$.',
  },
  {
    id: 'CHE-MOL-M08',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'How many moles of $\\text{CO}_2$ are produced when $50\\text{ g}$ of pure $\\text{CaCO}_3$ ($M = 100\\text{ g/mol}$) reacts completely with excess $\\text{HCl}$?',
    options: ['$0.5\\text{ mol}$', '$1.0\\text{ mol}$', '$2.0\\text{ mol}$', '$0.25\\text{ mol}$'],
    correctAnswer: 0,
    solution:
      '$\\text{CaCO}_3 + 2\\text{HCl} \\to \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{CO}_2$. Moles of $\\text{CaCO}_3 = \\frac{50}{100} = 0.5\\text{ mol}$, giving $0.5\\text{ mol}$ $\\text{CO}_2$.',
  },
  {
    id: 'CHE-MOL-M09',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'How many electrons in a neutral Chromium atom ($Z = 24$) have magnetic quantum number $m_l = 0$ in the ground state?',
    correctAnswer: 12,
    tolerance: 0,
    solution:
      'Ground state of $\\text{Cr}$: $1s^2 2s^2 2p^6 3s^2 3p^6 3d^5 4s^1$. Each $s$ subshell ($1s, 2s, 3s, 4s$) contributes $2, 2, 2, 1 = 7$ electrons; $2p$ and $3p$ each contribute $2$ electrons in $m_l = 0$ ($4$ total); $3d^5$ has $1$ electron in $d_{z^2}$ ($m_l = 0$). Total $= 7 + 4 + 1 = 12$.',
  },
  {
    id: 'CHE-MOL-M10',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which of the following contains the maximum number of molecules?',
    options: [
      '$1\\text{ g}$ of $\\text{H}_2$',
      '$4\\text{ g}$ of $\\text{CH}_4$',
      '$7\\text{ g}$ of $\\text{N}_2$',
      '$8\\text{ g}$ of $\\text{O}_2$',
    ],
    correctAnswer: 0,
    solution:
      'Moles: $\\text{H}_2 = 1/2 = 0.50$, $\\text{CH}_4 = 4/16 = 0.25$, $\\text{N}_2 = 7/28 = 0.25$, $\\text{O}_2 = 8/32 = 0.25$. Thus $1\\text{ g}$ $\\text{H}_2$ has the most molecules.',
  },
  {
    id: 'CHE-MOL-A01',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which of the following statements regarding hydrogen atom wavefunctions and quantum numbers are correct?',
    options: [
      'A $3d_{z^2}$ orbital has two conical nodal surfaces and zero radial nodes',
      'The maximum number of electrons in an atom with $n + l = 4$ is $8$',
      'For the $2s$ orbital, the radial probability distribution $4\\pi r^2 R_{2s}^2(r)$ has two maxima',
      'The orbital angular momentum of a $3p$ electron is $\\sqrt{2}\\,\\hbar$',
    ],
    correctAnswer: [0, 1, 2, 3],
    solution:
      '$3d_{z^2}$ has $0$ radial nodes and $2$ angular cones; $n+l=4$ covers $4s$ ($2$) and $3p$ ($6$) $= 8$ electrons; $2s$ has $1$ radial node so $2$ radial peaks; $L = \\sqrt{1(2)}\\,\\hbar = \\sqrt{2}\\,\\hbar$.',
  },
  {
    id: 'CHE-MOL-A02',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A $25\\text{ mL}$ solution of $\\text{FeSO}_4$ requires $20\\text{ mL}$ of $0.05\\text{ M}$ $\\text{KMnO}_4$ in acidic medium for complete oxidation to $\\text{Fe}^{3+}$. Find the molarity of $\\text{FeSO}_4$ (in $\\text{M}$, rounded to one decimal place).',
    correctAnswer: 0.2,
    tolerance: 0.01,
    solution:
      'Equivalence: $N_{\\text{Fe}} V_{\\text{Fe}} = N_{\\text{Mn}} V_{\\text{Mn}}$. With $n$-factor $1$ for $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ and $5$ for $\\text{MnO}_4^- \\to \\text{Mn}^{2+}$: $M_{\\text{Fe}}(25)(1) = (0.05 \\times 5)(20) = 5 \\implies M_{\\text{Fe}} = 0.2\\text{ M}$.',
  },
  {
    id: 'CHE-MOL-A03',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For the radial wavefunction $R_{2s}(r) \\propto \\left(2 - \\dfrac{r}{a_0}\\right)e^{-r/(2a_0)}$ of the hydrogen atom, at what radial distance $r$ does the radial node occur?',
    options: ['$2a_0$', '$a_0$', '$a_0/2$', '$4a_0$'],
    correctAnswer: 0,
    solution:
      'Setting $R_{2s}(r) = 0$ for finite $r > 0$ gives $2 - \\frac{r}{a_0} = 0 \\implies r = 2a_0$.',
  },
  {
    id: 'CHE-MOL-A04',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Oleum is labelled as $109\\%$. Find the mass percentage of free $\\text{SO}_3$ in this oleum sample (atomic masses: $\\text{H}=1, \\text{S}=32, \\text{O}=16$).',
    correctAnswer: 40,
    tolerance: 0,
    solution:
      'Water combined $= 109 - 100 = 9\\text{ g} = 0.5\\text{ mol}$ $\\text{H}_2\\text{O}$, which reacts with $0.5\\text{ mol}$ $\\text{SO}_3$ ($M = 80\\text{ g/mol}$). Mass of free $\\text{SO}_3 = 0.5 \\times 80 = 40\\%$.',
  },
  {
    id: 'CHE-MOL-A05',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which statements are correct regarding Bohr’s theory of hydrogen-like species?',
    options: [
      'Speed of electron in the $n^{\\text{th}}$ orbit is proportional to $Z/n$',
      'Frequency of revolution is proportional to $Z^2 / n^3$',
      'Total energy $E_n$ equals $-\\text{KE}_n$',
      'Potential energy equals $+2\\text{KE}_n$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      '$v_n \\propto Z/n$, $r_n \\propto n^2/Z \\implies f_n = v_n/(2\\pi r_n) \\propto Z^2/n^3$. By virial theorem, $E_n = -\\text{KE}_n$ and $U_n = -2\\text{KE}_n$.',
  },
  {
    id: 'CHE-MOL-A06',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'When $2\\text{ mol}$ of $\\text{N}_2$ and $4\\text{ mol}$ of $\\text{H}_2$ react in a closed vessel according to $\\text{N}_2 + 3\\text{H}_2 \\to 2\\text{NH}_3$ to $75\\%$ yield (based on limiting reagent), how many total moles of gas are present after the reaction?',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$\\text{H}_2$ is limiting ($4/3 < 2/1$). At $75\\%$ conversion of limiting reagent, $3\\text{ mol}$ $\\text{H}_2$ reacts with $1\\text{ mol}$ $\\text{N}_2$ to give $2\\text{ mol}$ $\\text{NH}_3$. Remaining: $1\\text{ mol}$ $\\text{N}_2$, $1\\text{ mol}$ $\\text{H}_2$, $2\\text{ mol}$ $\\text{NH}_3$ $\\implies$ total $= 4\\text{ mol}$.',
  },
  {
    id: 'CHE-MOL-A07',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'If the uncertainty in position of an electron is equal to its de Broglie wavelength $\\lambda$, what is the minimum uncertainty in its velocity $\\Delta v_{\\min}$?',
    options: [
      '$\\dfrac{v}{4\\pi}$',
      '$\\dfrac{v}{2\\pi}$',
      '$\\dfrac{h}{4\\pi m}$',
      '$v$',
    ],
    correctAnswer: 0,
    solution:
      '$\\Delta x \\cdot m \\Delta v \\ge \\frac{h}{4\\pi}$. Substituting $\\Delta x = \\lambda = \\frac{h}{mv}$ gives $\\frac{h}{mv}(m\\Delta v) \\ge \\frac{h}{4\\pi} \\implies \\Delta v_{\\min} = \\frac{v}{4\\pi}$.',
  },
  {
    id: 'CHE-MOL-A08',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A $1.0\\text{ g}$ sample of impure $\\text{CaCO}_3$ requires $16\\text{ mL}$ of $1.0\\text{ M}$ $\\text{HCl}$ for complete neutralisation. Find the percentage purity of $\\text{CaCO}_3$ in the sample.',
    correctAnswer: 80,
    tolerance: 0,
    solution:
      'Millimoles of $\\text{HCl} = 16$. Since $\\text{CaCO}_3 + 2\\text{HCl} \\to \\dots$, moles of $\\text{CaCO}_3 = 8\\text{ mmol} = 0.008\\text{ mol}$. Mass $= 0.008 \\times 100 = 0.8\\text{ g} \\implies 80\\%$ purity.',
  },
  {
    id: 'CHE-MOL-A09',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'What is the $n$-factor of $\\text{FeC}_2\\text{O}_4$ when it is oxidized completely to $\\text{Fe}^{3+}$ and $\\text{CO}_2$ by acidic $\\text{KMnO}_4$?',
    options: ['$3$', '$1$', '$2$', '$6$'],
    correctAnswer: 0,
    solution:
      '$\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ ($1\\text{ e}^-$) and $\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2$ ($2\\text{ e}^-$). Total electrons lost per mole of $\\text{FeC}_2\\text{O}_4 = 1 + 2 = 3$.',
  },
  {
    id: 'CHE-MOL-A10',
    subject: 'Chemistry',
    chapter: 'Mole Concept & Atomic Structure',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each orbital in Column I with its number of radial and angular nodes in Column II.',
    matrixRows: [
      'A. $3s$',
      'B. $3p$',
      'C. $3d$',
      'D. $4f$',
    ],
    matrixCols: [
      'p. $0$ radial nodes',
      'q. $1$ radial node',
      'r. $2$ radial nodes',
      's. $3$ angular nodes',
    ],
    correctAnswer: {
      A: ['r'],
      B: ['q'],
      C: ['p'],
      D: ['p', 's'],
    },
    solution:
      'Radial nodes $= n - l - 1$, angular nodes $= l$:\n- **A ($3s$)**: $3-0-1 = 2$ radial (**r**).\n- **B ($3p$)**: $3-1-1 = 1$ radial (**q**).\n- **C ($3d$)**: $3-2-1 = 0$ radial (**p**).\n- **D ($4f$)**: $4-3-1 = 0$ radial, $3$ angular (**p, s**).',
  },

  // =========================================================================
  // CHAPTER 2: Chemical Thermodynamics & Equilibrium (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'CHE-THM-M01',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'For $\\text{N}_2\\text{O}_4(g) \\rightleftharpoons 2\\text{NO}_2(g)$ at $P = 1\\text{ atm}$, $\\text{N}_2\\text{O}_4$ is $20\\%$ dissociated at equilibrium. What is $K_p$ (in $\\text{atm}$)?',
    options: ['$1/6$', '$1/3$', '$1/12$', '$2/3$'],
    correctAnswer: 0,
    solution:
      '$K_p = \\frac{4\\alpha^2 P}{1 - \\alpha^2} = \\frac{4(0.04)(1)}{0.96} = \\frac{0.16}{0.96} = \\frac{1}{6}\\text{ atm}$.',
  },
  {
    id: 'CHE-THM-M02',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'At $298\\text{ K}$, what is the $\\text{pH}$ of a $0.005\\text{ M}$ aqueous solution of $\\text{Ba(OH)}_2$ (assuming complete dissociation, $K_w = 10^{-14}$)?',
    correctAnswer: 12,
    tolerance: 0,
    solution:
      '$[\\text{OH}^-] = 2 \\times 0.005 = 10^{-2}\\text{ M} \\implies \\text{pOH} = 2 \\implies \\text{pH} = 14 - 2 = 12$.',
  },
  {
    id: 'CHE-THM-M03',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'For which of the following reactions is $\\Delta H = \\Delta U$?',
    options: [
      '$\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\text{HI}(g)$',
      '$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$',
      '$\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)$',
      '$2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$',
    ],
    correctAnswer: 0,
    solution:
      '$\\Delta H = \\Delta U + \\Delta n_g RT$. For $\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\text{HI}(g)$, $\\Delta n_g = 2 - 2 = 0$, so $\\Delta H = \\Delta U$.',
  },
  {
    id: 'CHE-THM-M04',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'If $K_c = 4$ for $A + B \\rightleftharpoons C + D$ and we start with $1\\text{ mol}$ each of $A$ and $B$ in a $1\\text{ L}$ vessel, find the equilibrium concentration of $C$ in $\\text{mol/L}$ (rounded to two decimal places).',
    correctAnswer: 0.67,
    tolerance: 0.02,
    solution:
      '$\\frac{x^2}{(1 - x)^2} = 4 \\implies \\frac{x}{1 - x} = 2 \\implies x = \\frac{2}{3} \\approx 0.67\\text{ M}$.',
  },
  {
    id: 'CHE-THM-M05',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'The solubility product $K_{sp}$ of $\\text{Ag}_2\\text{CrO}_4$ in water at $298\\text{ K}$ is $4 \\times 10^{-12}$. What is its molar solubility $s$?',
    options: [
      '$10^{-4}\\text{ M}$',
      '$2 \\times 10^{-4}\\text{ M}$',
      '$10^{-6}\\text{ M}$',
      '$4 \\times 10^{-4}\\text{ M}$',
    ],
    correctAnswer: 0,
    solution:
      'For $\\text{Ag}_2\\text{CrO}_4 \\rightleftharpoons 2\\text{Ag}^+ + \\text{CrO}_4^{2-}$, $K_{sp} = 4s^3 = 4 \\times 10^{-12} \\implies s^3 = 10^{-12} \\implies s = 10^{-4}\\text{ M}$.',
  },
  {
    id: 'CHE-THM-M06',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A chemical reaction with $\\Delta H > 0$ and $\\Delta S > 0$ will be spontaneous ($\\Delta G < 0$) at:',
    options: [
      'High temperatures ($T > \\Delta H / \\Delta S$)',
      'Low temperatures ($T < \\Delta H / \\Delta S$)',
      'All temperatures',
      'No temperature',
    ],
    correctAnswer: 0,
    solution:
      '$\\Delta G = \\Delta H - T\\Delta S < 0$ requires $T > \\frac{\\Delta H}{\\Delta S}$ when both $\\Delta H$ and $\\Delta S$ are positive.',
  },
  {
    id: 'CHE-THM-M07',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Find the $\\text{pH}$ of an acidic buffer prepared by mixing $0.1\\text{ mol}$ of $\\text{CH}_3\\text{COOH}$ ($\\text{p}K_a = 4.74$) and $0.1\\text{ mol}$ of $\\text{CH}_3\\text{COONa}$ in $1\\text{ L}$ water.',
    correctAnswer: 4.74,
    tolerance: 0.02,
    solution:
      'By Henderson–Hasselbalch equation: $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]} = 4.74 + \\log(1) = 4.74$.',
  },
  {
    id: 'CHE-THM-M08',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'For the exothermic Haber process $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ ($\\Delta H < 0$), equilibrium yield of $\\text{NH}_3$ is favoured by:',
    options: [
      'High pressure and low temperature',
      'Low pressure and high temperature',
      'High pressure and high temperature',
      'Adding an inert gas at constant volume',
    ],
    correctAnswer: 0,
    solution:
      'Since $\\Delta n_g = -2 < 0$, high pressure shifts equilibrium forward; since $\\Delta H < 0$, low temperature favours the forward exothermic reaction.',
  },
  {
    id: 'CHE-THM-M09',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Enthalpy of vaporisation of benzene at its boiling point $353\\text{ K}$ is $35.3\\text{ kJ/mol}$. Find the entropy of vaporisation $\\Delta S_{\\text{vap}}$ in $\\text{J K}^{-1}\\text{mol}^{-1}$.',
    correctAnswer: 100,
    tolerance: 0,
    solution:
      '$\\Delta S_{\\text{vap}} = \\frac{\\Delta H_{\\text{vap}}}{T_b} = \\frac{35300}{353} = 100\\text{ J K}^{-1}\\text{mol}^{-1}$.',
  },
  {
    id: 'CHE-THM-M10',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which aqueous salt solution will have $\\text{pH} > 7$ due to anionic hydrolysis?',
    options: ['$\\text{CH}_3\\text{COONa}$', '$\\text{NH}_4\\text{Cl}$', '$\\text{NaCl}$', '$\\text{NH}_4\\text{NO}_3$'],
    correctAnswer: 0,
    solution:
      '$\\text{CH}_3\\text{COONa}$ is a salt of a weak acid ($\\text{CH}_3\\text{COOH}$) and strong base ($\\text{NaOH}$); acetate ions hydrolyse to produce $\\text{OH}^-$, making the solution basic ($\\text{pH} > 7$).',
  },
  {
    id: 'CHE-THM-A01',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Calculate the $\\text{pH}$ of a $10^{-8}\\text{ M}$ aqueous $\\text{HCl}$ solution at $25^\\circ\\text{C}$ ($K_w = 10^{-14}$), rounded to two decimal places ($\\sqrt{401} \\approx 20.025, \\log_{10} 1.05 \\approx 0.02$).',
    correctAnswer: 6.98,
    tolerance: 0.02,
    solution:
      'Charge balance: $[\\text{H}^+] = 10^{-8} + \\frac{10^{-14}}{[\\text{H}^+]} \\implies [\\text{H}^+] = \\frac{1 + \\sqrt{401}}{2}\\times 10^{-8} \\approx 1.051 \\times 10^{-7}\\text{ M} \\implies \\text{pH} \\approx 6.98$.',
  },
  {
    id: 'CHE-THM-A02',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'At $298\\text{ K}$, $\\Delta G^\\circ$ for a reaction is $-11.4\\text{ kJ/mol}$. Taking $2.303RT = 5.7\\text{ kJ/mol}$, what is the equilibrium constant $K$?',
    options: ['$100$', '$10$', '$0.01$', '$1000$'],
    correctAnswer: 0,
    solution:
      '$\\Delta G^\\circ = -2.303RT\\log_{10} K \\implies -11.4 = -5.7\\log_{10} K \\implies \\log_{10} K = 2 \\implies K = 100$.',
  },
  {
    id: 'CHE-THM-A03',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For the reversible isothermal expansion of $1\\text{ mol}$ of an ideal gas from $V_1$ to $V_2$ at temperature $T$, which statements are correct?',
    options: [
      '$\\Delta U = 0$ and $\\Delta H = 0$',
      '$\\Delta S_{\\text{sys}} = R\\ln(V_2/V_1) > 0$',
      '$\\Delta S_{\\text{surr}} = -R\\ln(V_2/V_1)$',
      '$\\Delta S_{\\text{universe}} > 0$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'For a reversible isothermal ideal-gas expansion, $\\Delta U = \\Delta H = 0$, $q_{\\text{rev}} = RT\\ln(V_2/V_1)$, so $\\Delta S_{\\text{sys}} = -\\Delta S_{\\text{surr}} = R\\ln(V_2/V_1)$, making $\\Delta S_{\\text{universe}} = 0$.',
  },
  {
    id: 'CHE-THM-A04',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Standard enthalpies of combustion of $\\text{C}(s)$, $\\text{H}_2(g)$, and $\\text{CH}_4(g)$ are $-393$, $-286$, and $-890\\text{ kJ/mol}$ respectively. Calculate the standard enthalpy of formation $\\Delta H_f^\\circ(\\text{CH}_4)$ in $\\text{kJ/mol}$ (enter magnitude).',
    correctAnswer: 75,
    tolerance: 0,
    solution:
      '$\\Delta H_f^\\circ(\\text{CH}_4) = \\Delta H_c^\\circ(\\text{C}) + 2\\Delta H_c^\\circ(\\text{H}_2) - \\Delta H_c^\\circ(\\text{CH}_4) = -393 + 2(-286) - (-890) = -965 + 890 = -75\\text{ kJ/mol}$. Magnitude is $75$.',
  },
  {
    id: 'CHE-THM-A05',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'What is the $\\text{pH}$ at the equivalence point when $25\\text{ mL}$ of $0.2\\text{ M}$ $\\text{CH}_3\\text{COOH}$ ($\\text{p}K_a = 4.74$) is titrated against $0.2\\text{ M}$ $\\text{NaOH}$? ($\\log 1 = 0$)',
    options: ['$8.87$', '$7.00$', '$5.13$', '$9.37$'],
    correctAnswer: 0,
    solution:
      'At equivalence, salt concentration $C = \\frac{0.2}{2} = 0.1\\text{ M}$. $\\text{pH} = 7 + \\frac{1}{2}(\\text{p}K_a + \\log C) = 7 + \\frac{1}{2}(4.74 - 1) = 8.87$.',
  },
  {
    id: 'CHE-THM-A06',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Find the solubility of $\\text{AgCl}$ ($K_{sp} = 1.8 \\times 10^{-10}$) in a $0.1\\text{ M}$ $\\text{NaCl}$ solution, expressed as $x \\times 10^{-9}\\text{ M}$. Enter $x$.',
    correctAnswer: 1.8,
    tolerance: 0.05,
    solution:
      'By common-ion effect, $[\\text{Cl}^-] \\approx 0.1\\text{ M}$, so $s = \\frac{K_{sp}}{0.1} = 1.8 \\times 10^{-9}\\text{ M} \\implies x = 1.8$.',
  },
  {
    id: 'CHE-THM-A07',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For the dissociation $\\text{NH}_4\\text{HS}(s) \\rightleftharpoons \\text{NH}_3(g) + \\text{H}_2\\text{S}(g)$ in an evacuated flask at temperature $T$ with equilibrium total pressure $P$, which statements hold?',
    options: [
      '$K_p = P^2 / 4$',
      'Adding extra solid $\\text{NH}_4\\text{HS}$ does not alter $P$',
      'If $\\text{NH}_3$ is injected externally to maintain partial pressure $P_{\\text{NH}_3} = P$, then $P_{\\text{H}_2\\text{S}}$ drops to $P/4$',
      'Active mass of solid $\\text{NH}_4\\text{HS}$ appears in the denominator of $K_p$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      '$P_{\\text{NH}_3} = P_{\\text{H}_2\\text{S}} = P/2 \\implies K_p = P^2/4$. Pure solid has unit activity. If $P_{\\text{NH}_3} = P$, then $P_{\\text{H}_2\\text{S}} = K_p / P = P/4$.',
  },
  {
    id: 'CHE-THM-A08',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Calculate the magnitude of work done (in $\\text{J}$) during reversible isothermal expansion of $2\\text{ mol}$ of an ideal gas from $5\\text{ L}$ to $10\\text{ L}$ at $300\\text{ K}$ ($R = 8.3\\text{ J mol}^{-1}\\text{K}^{-1}, \\ln 2 \\approx 0.693$, rounded to nearest integer).',
    correctAnswer: 3451,
    tolerance: 5,
    solution:
      '$|W| = nRT\\ln\\left(\\frac{V_2}{V_1}\\right) = 2 \\times 8.3 \\times 300 \\times 0.693 = 4980 \\times 0.693 \\approx 3451\\text{ J}$.',
  },
  {
    id: 'CHE-THM-A09',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For the reaction $\\text{C}(s) + \\text{CO}_2(g) \\rightleftharpoons 2\\text{CO}(g)$, at $1000\\text{ K}$ the total pressure at equilibrium is $12\\text{ atm}$ and $\\text{CO}_2$ constitutes $50\\%$ by volume. What is $K_p$ (in $\\text{atm}$)?',
    options: ['$6$', '$12$', '$3$', '$18$'],
    correctAnswer: 0,
    solution:
      '$P_{\\text{CO}_2} = 0.5 \\times 12 = 6\\text{ atm}$ and $P_{\\text{CO}} = 6\\text{ atm}$. Thus $K_p = \\frac{P_{\\text{CO}}^2}{P_{\\text{CO}_2}} = \\frac{36}{6} = 6\\text{ atm}$.',
  },
  {
    id: 'CHE-THM-A10',
    subject: 'Chemistry',
    chapter: 'Chemical Thermodynamics & Equilibrium',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each aqueous solution in Column I (at $298\\text{ K}$, $K_a(\\text{CH}_3\\text{COOH}) = K_b(\\text{NH}_4\\text{OH}) = 1.8\\times 10^{-5}$) with its pH property in Column II.',
    matrixRows: [
      'A. $0.1\\text{ M}$ $\\text{CH}_3\\text{COONH}_4$',
      'B. $0.1\\text{ M}$ $\\text{NH}_4\\text{Cl}$',
      'C. $0.1\\text{ M}$ $\\text{Na}_2\\text{CO}_3$',
      'D. $0.1\\text{ M}$ $\\text{CH}_3\\text{COOH} + 0.1\\text{ M}$ $\\text{CH}_3\\text{COONa}$',
    ],
    matrixCols: [
      'p. $\\text{pH} = 7.0$',
      'q. $\\text{pH} < 7.0$',
      'r. $\\text{pH} > 7.0$',
      's. Buffer solution',
    ],
    correctAnswer: {
      A: ['p'],
      B: ['q'],
      C: ['r'],
      D: ['q', 's'],
    },
    solution:
      '- **A**: $K_a = K_b \\implies \\text{pH} = 7.0$ (**p**).\n- **B**: Salt of strong acid + weak base $\\implies \\text{pH} < 7$ (**q**).\n- **C**: Salt of weak acid + strong base $\\implies \\text{pH} > 7$ (**r**).\n- **D**: Acidic buffer with $\\text{pH} = 4.74 < 7$ (**q, s**).',
  },

  // =========================================================================
  // CHAPTER 3: Chemical Bonding & Coordination Compounds (10 Main + 10 Adv)
  // =========================================================================
  {
    id: 'CHE-BND-M01',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which complex exhibits optical isomerism and is diamagnetic?',
    options: [
      '$\\text{cis}-[\\text{Co(en)}_2\\text{Cl}_2]^+$',
      '$\\text{trans}-[\\text{Co(en)}_2\\text{Cl}_2]^+$',
      '$[\\text{Ni(CO)}_4]$',
      '$[\\text{FeF}_6]^{3-}$',
    ],
    correctAnswer: 0,
    solution:
      '$\\text{cis}-[\\text{Co(en)}_2\\text{Cl}_2]^+$ lacks symmetry planes/centres (chiral) and $\\text{Co}^{3+}$ ($d^6$ low spin) is $t_{2g}^6 e_g^0$ diamagnetic.',
  },
  {
    id: 'CHE-BND-M02',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'How many unpaired electrons are present in the high-spin paramagnetic complex $[\\text{Fe(H}_2\\text{O)}_6]^{2+}$ ($Z_{\\text{Fe}} = 26$)?',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$\\text{Fe}^{2+}$ is $3d^6$. With weak-field $\\text{H}_2\\text{O}$ ligands, configuration is $t_{2g}^4 e_g^2$, leaving $4$ unpaired electrons.',
  },
  {
    id: 'CHE-BND-M03',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'According to Molecular Orbital Theory, what is the bond order and magnetic nature of the $\\text{O}_2^+$ ion?',
    options: [
      '$2.5$, paramagnetic',
      '$2.0$, paramagnetic',
      '$2.5$, diamagnetic',
      '$1.5$, paramagnetic',
    ],
    correctAnswer: 0,
    solution:
      '$\\text{O}_2$ ($16\\text{ e}^-$) has bond order $2.0$. Removing one electron from $\\pi^*2p$ gives $\\text{O}_2^+$ ($15\\text{ e}^-$) with bond order $2.5$ and $1$ unpaired electron (paramagnetic).',
  },
  {
    id: 'CHE-BND-M04',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the molecular geometry of $\\text{ClF}_3$ according to VSEPR theory?',
    options: ['T-shaped', 'Trigonal planar', 'Trigonal pyramidal', 'See-saw'],
    correctAnswer: 0,
    solution:
      '$\\text{ClF}_3$ has $3$ bond pairs and $2$ lone pairs ($sp^3d$ hybridisation), adopting a bent T-shaped geometry.',
  },
  {
    id: 'CHE-BND-M05',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'How many moles of $\\text{AgCl}$ precipitate immediately when $1\\text{ mol}$ of $[\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$ is treated with excess aqueous $\\text{AgNO}_3$?',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'Two ionisable $\\text{Cl}^-$ ions lie outside the coordination sphere, yielding $2\\text{ mol}$ of $\\text{AgCl}$ precipitate.',
  },
  {
    id: 'CHE-BND-M06',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which of the following molecules has a non-zero net dipole moment?',
    options: ['$\\text{NH}_3$', '$\\text{BF}_3$', '$\\text{CO}_2$', '$\\text{CCl}_4$'],
    correctAnswer: 0,
    solution:
      '$\\text{BF}_3$, $\\text{CO}_2$, and $\\text{CCl}_4$ are symmetric with $\\mu = 0$; pyramidal $\\text{NH}_3$ has a net dipole moment ($\\approx 1.47\\text{ D}$).',
  },
  {
    id: 'CHE-BND-M07',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the IUPAC name of $\\text{K}_3[\\text{Fe(C}_2\\text{O}_4)_3]$?',
    options: [
      'Potassium trioxalatoferrate(III)',
      'Potassium trioxalatoiron(III)',
      'Tripotassium tris(oxalato)ferrate(II)',
      'Potassium oxalatoferrate(III)',
    ],
    correctAnswer: 0,
    solution:
      'Anionic complex containing $\\text{Fe}$ in $+3$ oxidation state with three bidentate oxalate ligands is named potassium trioxalatoferrate(III).',
  },
  {
    id: 'CHE-BND-M08',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the Effective Atomic Number (EAN) of Cobalt ($Z = 27$) in $[\\text{Co(NH}_3)_6]^{3+}$?',
    correctAnswer: 36,
    tolerance: 0,
    solution:
      '$\\text{EAN} = Z - \\text{OS} + 2(\\text{CN}) = 27 - 3 + 2(6) = 36$.',
  },
  {
    id: 'CHE-BND-M09',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which of the following is an ambidentate ligand capable of causing linkage isomerism?',
    options: ['$\\text{NO}_2^-$', '$\\text{en}$', '$\\text{NH}_3$', '$\\text{C}_2\\text{O}_4^{2-}$'],
    correctAnswer: 0,
    solution:
      '$\\text{NO}_2^-$ can coordinate either through $\\text{N}$ (nitro) or through $\\text{O}$ (nitrito), exhibiting linkage isomerism.',
  },
  {
    id: 'CHE-BND-M10',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Among $\\text{LiCl}$, $\\text{BeCl}_2$, $\\text{BCl}_3$, and $\\text{CCl}_4$, which compound exhibits the highest covalent character according to Fajans’ rules?',
    options: ['$\\text{CCl}_4$', '$\\text{LiCl}$', '$\\text{BeCl}_2$', '$\\text{BCl}_3$'],
    correctAnswer: 0,
    solution:
      'Polarising power increases with cation charge and smaller size ($\\text{C}^{4+} > \\text{B}^{3+} > \\text{Be}^{2+} > \\text{Li}^+$), making $\\text{CCl}_4$ essentially covalent.',
  },
  {
    id: 'CHE-BND-A01',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match the species in Column I with their geometry and magnetic character in Column II.',
    matrixRows: [
      'A. $[\\text{Ni(CN)}_4]^{2-}$',
      'B. $[\\text{NiCl}_4]^{2-}$',
      'C. $\\text{XeF}_4$',
      'D. $\\text{SF}_4$',
    ],
    matrixCols: [
      'p. Diamagnetic',
      'q. Paramagnetic',
      'r. Square planar',
      's. Tetrahedral / See-saw',
    ],
    correctAnswer: {
      A: ['p', 'r'],
      B: ['q', 's'],
      C: ['p', 'r'],
      D: ['p', 's'],
    },
    solution:
      '$[\\text{Ni(CN)}_4]^{2-}$ ($dsp^2$, diamagnetic square planar); $[\\text{NiCl}_4]^{2-}$ ($sp^3$, paramagnetic tetrahedral); $\\text{XeF}_4$ ($sp^3d^2$, diamagnetic square planar); $\\text{SF}_4$ ($sp^3d$, diamagnetic see-saw).',
  },
  {
    id: 'CHE-BND-A02',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'How many total stereoisomers (including optical isomers) exist for the octahedral complex $[\\text{Co(en)}_2\\text{Cl}_2]^+$?',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$\\text{trans}-[\\text{Co(en)}_2\\text{Cl}_2]^+$ is optically inactive ($1$ isomer); $\\text{cis}-[\\text{Co(en)}_2\\text{Cl}_2]^+$ exists as a $d$/$l$ enantiomeric pair ($2$ isomers). Total $= 3$.',
  },
  {
    id: 'CHE-BND-A03',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which statements regarding Crystal Field Stabilisation Energy (CFSE) are correct?',
    options: [
      'For an octahedral $d^6$ low-spin complex, $\\text{CFSE} = -2.4\\Delta_o + 2P$ (relative to $d^6$ weak field)',
      'For a tetrahedral complex, $\\Delta_t \\approx \\frac{4}{9}\\Delta_o$',
      'Tetrahedral complexes are almost always high-spin because $\\Delta_t < P$',
      'In a square planar complex, $d_{x^2-y^2}$ has the lowest energy among the $d$ orbitals',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'In octahedral low-spin $d^6$ ($t_{2g}^6$), electronic CFSE is $6(-0.4\\Delta_o) = -2.4\\Delta_o$ (plus 2 extra pairings relative to $t_{2g}^4 e_g^2$). $\\Delta_t = \\frac{4}{9}\\Delta_o < P$, so tetrahedral complexes rarely pair. In square planar complexes, $d_{x^2-y^2}$ lies HIGHEST in energy.',
  },
  {
    id: 'CHE-BND-A04',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'How many total $\\pi$-bonds are present in one molecule of tetracyanoethylene, $(\\text{CN})_2\\text{C}=\\text{C}(\\text{CN})_2$?',
    correctAnswer: 9,
    tolerance: 0,
    solution:
      'Each $-\\text{C}\\equiv\\text{N}$ group has $2$ $\\pi$-bonds ($4 \\times 2 = 8$), plus $1$ $\\pi$-bond in the central $\\text{C}=\\text{C}$ double bond. Total $\\pi$-bonds $= 8 + 1 = 9$.',
  },
  {
    id: 'CHE-BND-A05',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Why does $\\text{B}_2$ show paramagnetic behaviour while $\\text{C}_2$ is diamagnetic according to MOT?',
    options: [
      'Due to $s$-$p$ mixing, $\\pi_{2p_x}$ and $\\pi_{2p_y}$ lie lower in energy than $\\sigma_{2p_z}$',
      'Because $\\sigma_{2p_z}$ lies lower in energy than $\\pi_{2p}$',
      'Because $\\text{B}_2$ has a bond order of $2$',
      'Because $\\text{C}_2$ has two unpaired electrons in $\\pi^*$ orbitals',
    ],
    correctAnswer: 0,
    solution:
      'For $\\text{B}_2$ and $\\text{C}_2$, $s$-$p$ mixing puts degenerate $\\pi_{2p_x} = \\pi_{2p_y}$ below $\\sigma_{2p_z}$. Thus $\\text{B}_2$ has $\\pi_{2p_x}^1 \\pi_{2p_y}^1$ (paramagnetic) and $\\text{C}_2$ has $\\pi_{2p_x}^2 \\pi_{2p_y}^2$ (diamagnetic).',
  },
  {
    id: 'CHE-BND-A06',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'How many total stereoisomers (geometrical + optical) exist for an octahedral complex of type $[\\text{MA}_2\\text{B}_2\\text{C}_2]$ (e.g., $[\\text{Pt(NH}_3)_2(\\text{py})_2\\text{Cl}_2]^{2+}$)?',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      '$[\\text{MA}_2\\text{B}_2\\text{C}_2]$ has $5$ geometrical isomers ($1$ all-trans, $3$ single-trans, $1$ all-cis). Only the all-cis isomer is chiral ($d/l$ pair), giving $4 + 2 = 6$ total stereoisomers.',
  },
  {
    id: 'CHE-BND-A07',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which of the following molecules/ions possess $90^\\circ$ bond angles or linear geometry?',
    options: [
      '$\\text{I}_3^-$ is linear',
      '$\\text{XeF}_2$ is linear',
      '$\\text{SF}_6$ has twelve $90^\\circ$ F–S–F angles',
      '$\\text{PCl}_5$ has all five P–Cl bond lengths identical',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      '$\\text{I}_3^-$ and $\\text{XeF}_2$ are $sp^3d$ with $3$ equatorial lone pairs (linear). $\\text{SF}_6$ is octahedral ($12$ angles of $90^\\circ$). In $\\text{PCl}_5$, axial bonds are longer than equatorial bonds.',
  },
  {
    id: 'CHE-BND-A08',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In diiron nonacarbonyl, $\\text{Fe}_2(\\text{CO})_9$, how many bridging carbonyl ($\\mu$-$\\text{CO}$) ligands are present?',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'Diiron nonacarbonyl $\\text{Fe}_2(\\text{CO})_9$ contains $3$ bridging $\\text{CO}$ ligands, $6$ terminal $\\text{CO}$ ligands ($3$ on each $\\text{Fe}$), and $1$ $\\text{Fe}-\\text{Fe}$ bond.',
  },
  {
    id: 'CHE-BND-A09',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In metal carbonyls such as $[\\text{Ni(CO)}_4]$, synergistic $\\pi$-backbonding from metal $d$-orbitals to $\\pi^*$ antibonding orbitals of $\\text{CO}$ causes:',
    options: [
      'Strengthening of the $\\text{M}-\\text{C}$ bond and weakening of the $\\text{C}-\\text{O}$ bond',
      'Weakening of both $\\text{M}-\\text{C}$ and $\\text{C}-\\text{O}$ bonds',
      'Strengthening of both $\\text{M}-\\text{C}$ and $\\text{C}-\\text{O}$ bonds',
      'No change in bond orders',
    ],
    correctAnswer: 0,
    solution:
      'Donating electron density into $\\pi^*_{\\text{CO}}$ increases $\\text{M}-\\text{C}$ bond order while lowering $\\text{C}-\\text{O}$ bond order (lengthening the $\\text{C}-\\text{O}$ bond).',
  },
  {
    id: 'CHE-BND-A10',
    subject: 'Chemistry',
    chapter: 'Chemical Bonding & Coordination Compounds',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which of the following pairs is isostructural (same shape and hybridisation)?',
    options: [
      '$\\text{XeO}_3$ and $\\text{NH}_3$',
      '$\\text{XeF}_4$ and $\\text{CH}_4$',
      '$\\text{SF}_4$ and $\\text{CF}_4$',
      '$\\text{IF}_5$ and $\\text{PF}_5$',
    ],
    correctAnswer: 0,
    solution:
      'Both $\\text{XeO}_3$ and $\\text{NH}_3$ have $sp^3$ hybridisation with $3$ bond groups and $1$ lone pair, giving trigonal pyramidal geometry.',
  },

  // =========================================================================
  // CHAPTER 4: Electrochemistry & Chemical Kinetics (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'CHE-ELC-M01',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A first-order reaction is $75\\%$ complete in $40\\text{ min}$. Find the time (in $\\text{min}$) required for $87.5\\%$ completion.',
    correctAnswer: 60,
    tolerance: 0,
    solution:
      '$75\\%$ is $2$ half-lives ($t_{1/2} = 20\\text{ min}$); $87.5\\%$ is $3$ half-lives $= 60\\text{ min}$.',
  },
  {
    id: 'CHE-ELC-M02',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Given $E^\\circ_{\\text{Zn}^{2+}/\\text{Zn}} = -0.76\\text{ V}$ and $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$, what is the standard EMF of the Daniell cell $\\text{Zn}|\\text{Zn}^{2+} \\parallel \\text{Cu}^{2+}|\\text{Cu}$?',
    options: ['$+1.10\\text{ V}$', '$+0.42\\text{ V}$', '$-1.10\\text{ V}$', '$+0.76\\text{ V}$'],
    correctAnswer: 0,
    solution:
      '$E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}} = 0.34 - (-0.76) = +1.10\\text{ V}$.',
  },
  {
    id: 'CHE-ELC-M03',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'How many Faradays of electricity are required to reduce $1\\text{ mol}$ of $\\text{MnO}_4^-$ ions to $\\text{Mn}^{2+}$ in acidic medium?',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      '$\\text{MnO}_4^- + 8\\text{H}^+ + 5\\text{e}^- \\to \\text{Mn}^{2+} + 4\\text{H}_2\\text{O}$ requires $5\\text{ mol}$ electrons $= 5\\text{ F}$.',
  },
  {
    id: 'CHE-ELC-M04',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'The half-life of a zero-order reaction is directly proportional to:',
    options: [
      'Initial concentration $[A]_0$',
      '$1/[A]_0$',
      '$[A]_0^2$',
      'Independent of $[A]_0$',
    ],
    correctAnswer: 0,
    solution:
      'For a zero-order reaction, $t_{1/2} = \\frac{[A]_0}{2k} \\propto [A]_0$.',
  },
  {
    id: 'CHE-ELC-M05',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Limiting molar conductivities $\\Lambda_m^\\circ$ of $\\text{CH}_3\\text{COONa}$, $\\text{HCl}$, and $\\text{NaCl}$ are $91$, $426$, and $126\\text{ S cm}^2\\text{mol}^{-1}$ respectively. Find $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH})$ in $\\text{S cm}^2\\text{mol}^{-1}$.',
    correctAnswer: 391,
    tolerance: 0,
    solution:
      'By Kohlrausch’s law: $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = 91 + 426 - 126 = 391\\text{ S cm}^2\\text{mol}^{-1}$.',
  },
  {
    id: 'CHE-ELC-M06',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What are the units of the rate constant $k$ for a second-order reaction (concentration in $\\text{mol L}^{-1}$, time in $\\text{s}$)?',
    options: [
      '$\\text{L mol}^{-1}\\text{s}^{-1}$',
      '$\\text{s}^{-1}$',
      '$\\text{mol L}^{-1}\\text{s}^{-1}$',
      '$\\text{L}^2\\text{mol}^{-2}\\text{s}^{-1}$',
    ],
    correctAnswer: 0,
    solution:
      'Units of $k$ for $n^{\\text{th}}$ order are $(\\text{mol L}^{-1})^{1-n}\\text{s}^{-1}$. For $n = 2$, this is $\\text{L mol}^{-1}\\text{s}^{-1}$.',
  },
  {
    id: 'CHE-ELC-M07',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'When aqueous $\\text{CuSO}_4$ is electrolysed between inert platinum electrodes, the products at cathode and anode respectively are:',
    options: [
      '$\\text{Cu}$ and $\\text{O}_2$',
      '$\\text{H}_2$ and $\\text{O}_2$',
      '$\\text{Cu}$ and $\\text{SO}_2$',
      '$\\text{H}_2$ and $\\text{SO}_2$',
    ],
    correctAnswer: 0,
    solution:
      '$\\text{Cu}^{2+}$ reduces preferentially over $\\text{H}_2\\text{O}$ at the cathode to deposit $\\text{Cu}$, while $\\text{H}_2\\text{O}$ oxidises preferentially over $\\text{SO}_4^{2-}$ at the anode to evolve $\\text{O}_2$.',
  },
  {
    id: 'CHE-ELC-M08',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A current of $9.65\\text{ A}$ is passed through molten $\\text{AlCl}_3$ for $1000\\text{ s}$ ($1\\text{ F} = 96500\\text{ C}$, atomic mass of $\\text{Al} = 27\\text{ g/mol}$). Find the mass of $\\text{Al}$ (in $\\text{g}$) deposited at the cathode.',
    correctAnswer: 0.9,
    tolerance: 0.02,
    solution:
      '$Q = 9.65 \\times 1000 = 9650\\text{ C} = 0.1\\text{ F}$. Since $\\text{Al}^{3+} + 3\\text{e}^- \\to \\text{Al}$, mass $= 0.1 \\times \\frac{27}{3} = 0.9\\text{ g}$.',
  },
  {
    id: 'CHE-ELC-M09',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'For the Arrhenius equation $k = A e^{-E_a/(RT)}$, a plot of $\\ln k$ versus $1/T$ yields a straight line with slope:',
    options: ['$-E_a/R$', '$E_a/R$', '$-E_a/(2.303R)$', '$\\ln A$'],
    correctAnswer: 0,
    solution:
      '$\\ln k = \\ln A - \\frac{E_a}{R}\\left(\\frac{1}{T}\\right)$, so the slope is $-E_a/R$.',
  },
  {
    id: 'CHE-ELC-M10',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Addition of a positive catalyst to a reversible reaction:',
    options: [
      'Lowers the activation energy of both forward and backward reactions equally',
      'Increases the equilibrium constant $K_{eq}$',
      'Makes $\\Delta G^\\circ$ more negative',
      'Lowers only the forward activation energy',
    ],
    correctAnswer: 0,
    solution:
      'A catalyst provides an alternate pathway with lower $E_a$ for both forward and reverse steps by the same amount, speeding up equilibrium attainment without altering $K_{eq}$ or $\\Delta G^\\circ$.',
  },
  {
    id: 'CHE-ELC-A01',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For the cell $\\text{Pt}|\\text{H}_2(1\\text{ bar})|\\text{HA}(0.1\\text{ M}) \\parallel \\text{H}^+(1\\text{ M})|\\text{H}_2(1\\text{ bar})|\\text{Pt}$ at $298\\text{ K}$, $E_{\\text{cell}} = 0.177\\text{ V}$ ($\\frac{2.303RT}{F} = 0.059\\text{ V}$). What is the $\\text{p}K_a$ of weak acid $\\text{HA}$?',
    options: ['$5.0$', '$3.0$', '$4.0$', '$6.0$'],
    correctAnswer: 0,
    solution:
      '$E_{\\text{cell}} = 0.059\\,\\text{pH}_{\\text{anode}} \\implies \\text{pH} = 3$. Since $\\text{pH} = \\frac{1}{2}(\\text{p}K_a - \\log 0.1)$, $\\text{p}K_a = 5.0$.',
  },
  {
    id: 'CHE-ELC-A02',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Given $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}} = +0.34\\text{ V}$ and $E^\\circ_{\\text{Cu}^+/\\text{Cu}} = +0.52\\text{ V}$, calculate $E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}^+}$ in $\\text{V}$ (rounded to two decimal places).',
    correctAnswer: 0.16,
    tolerance: 0.01,
    solution:
      'Using $\\Delta G^\\circ = -nFE^\\circ$: $1 \\cdot E^\\circ_{\\text{Cu}^{2+}/\\text{Cu}^+} = 2(0.34) - 1(0.52) = 0.68 - 0.52 = 0.16\\text{ V}$.',
  },
  {
    id: 'CHE-ELC-A03',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For the parallel first-order reaction $A \\xrightarrow{k_1} B$ and $A \\xrightarrow{k_2} C$ (with $k_1 = 2\\times 10^{-3}\\text{ s}^{-1}$, $k_2 = 6\\times 10^{-3}\\text{ s}^{-1}$), starting with pure $A$, which statements are correct?',
    options: [
      'Overall rate constant for disappearance of $A$ is $8 \\times 10^{-3}\\text{ s}^{-1}$',
      'Percentage yield of $B$ at any time is $25\\%$',
      'Effective activation energy $E_{\\text{eff}} = \\dfrac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}$',
      'Half-life of $A$ depends on initial concentration $[A]_0$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      '$k_{\\text{eff}} = k_1 + k_2 = 8\\times 10^{-3}\\text{ s}^{-1}$. Branching ratio $[B]/[C] = k_1/k_2 = 1/3$, so yield of $B$ is $25\\%$. Differentiating $\\ln k_{\\text{eff}}$ wrt $T$ yields $E_{\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}$.',
  },
  {
    id: 'CHE-ELC-A04',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A conductivity cell filled with $0.02\\text{ M}$ $\\text{KCl}$ ($\kappa = 0.0028\\text{ S cm}^{-1}$) shows resistance $250\\,\\Omega$. What is the cell constant (in $\\text{cm}^{-1}$)?',
    correctAnswer: 0.7,
    tolerance: 0.01,
    solution:
      'Cell constant $G^* = \\kappa \\cdot R = 0.0028 \\times 250 = 0.7\\text{ cm}^{-1}$.',
  },
  {
    id: 'CHE-ELC-A05',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For the gas-phase first-order decomposition $A(g) \\to 2B(g) + C(g)$, initial pressure at $t = 0$ is $P_0$ and total pressure at time $t$ is $P_t$. What is the rate constant $k$?',
    options: [
      '$\\dfrac{1}{t}\\ln\\left(\\dfrac{2P_0}{3P_0 - P_t}\\right)$',
      '$\\dfrac{1}{t}\\ln\\left(\\dfrac{P_0}{2P_0 - P_t}\\right)$',
      '$\\dfrac{1}{t}\\ln\\left(\\dfrac{P_0}{P_t - P_0}\\right)$',
      '$\\dfrac{1}{t}\\ln\\left(\\dfrac{3P_0}{3P_0 - P_t}\\right)$',
    ],
    correctAnswer: 0,
    solution:
      'If $p$ drops from $A$: $P_t = (P_0 - p) + 2p + p = P_0 + 2p \\implies p = \\frac{P_t - P_0}{2}$. Thus $P_A = P_0 - p = \\frac{3P_0 - P_t}{2}$, giving $k = \\frac{1}{t}\\ln\\left(\\frac{2P_0}{3P_0 - P_t}\\right)$.',
  },
  {
    id: 'CHE-ELC-A06',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A reaction rate doubles when temperature rises from $300\\text{ K}$ to $310\\text{ K}$. Find $E_a$ in $\\text{kJ/mol}$ rounded to nearest integer ($R = 8.314\\text{ J K}^{-1}\\text{mol}^{-1}$, $\\ln 2 = 0.693$).',
    correctAnswer: 54,
    tolerance: 2,
    solution:
      '$\\ln 2 = \\frac{E_a}{R}\\left(\\frac{10}{300 \\times 310}\\right) \\implies E_a = 0.693 \\times 8.314 \\times 9300 \\approx 53580\\text{ J/mol} \\approx 54\\text{ kJ/mol}$.',
  },
  {
    id: 'CHE-ELC-A07',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In a $\\text{H}_2$-$\\text{O}_2$ fuel cell ($2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}(l)$), if $\\Delta H^\\circ = -572\\text{ kJ}$ and $\\Delta G^\\circ = -474\\text{ kJ}$, what is its thermodynamic efficiency?',
    options: ['$82.9\\%$', '$75.0\\%$', '$90.0\\%$', '$64.5\\%$'],
    correctAnswer: 0,
    solution:
      '$\\eta = \\frac{\\Delta G^\\circ}{\\Delta H^\\circ} \\times 100 = \\frac{474}{572} \\times 100 \\approx 82.87\\%$.',
  },
  {
    id: 'CHE-ELC-A08',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'The molar conductivity of a $0.01\\text{ M}$ weak acid $\\text{HA}$ is $19.5\\text{ S cm}^2\\text{mol}^{-1}$ and $\\Lambda_m^\\circ(\\text{HA}) = 390\\text{ S cm}^2\\text{mol}^{-1}$. Find the $\\text{pH}$ of this $0.01\\text{ M}$ solution ($\\log 5 = 0.7$, rounded to one decimal place).',
    correctAnswer: 3.3,
    tolerance: 0.1,
    solution:
      '$\\alpha = \\frac{19.5}{390} = 0.05$. $[\\text{H}^+] = C\\alpha = 0.01 \\times 0.05 = 5 \\times 10^{-4}\\text{ M} \\implies \\text{pH} = 4 - \\log 5 = 3.3$.',
  },
  {
    id: 'CHE-ELC-A09',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which statements are correct about Kohlrausch’s law and molar conductivity $\\Lambda_m$ on dilution?',
    options: [
      'Specific conductivity $\\kappa$ decreases upon dilution for both strong and weak electrolytes',
      'Molar conductivity $\\Lambda_m$ increases upon dilution for both strong and weak electrolytes',
      'For strong electrolytes, $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{C}$ (Debye–Hückel–Onsager equation)',
      'For weak electrolytes, $\\Lambda_m^\\circ$ can be found by linear extrapolation of $\\Lambda_m$ vs $\\sqrt{C}$ to zero',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Dilution reduces ions per unit volume (decreasing $\\kappa$) while increasing mobility/dissociation (increasing $\\Lambda_m$). Weak electrolytes curve steeply near $C \\to 0$ and require Kohlrausch’s law rather than linear extrapolation.',
  },
  {
    id: 'CHE-ELC-A10',
    subject: 'Chemistry',
    chapter: 'Electrochemistry & Chemical Kinetics',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match the electrochemical / kinetic expression in Column I with its corresponding law or property in Column II.',
    matrixRows: [
      'A. $t_{3/4} = 2\\,t_{1/2}$',
      'B. $w = Z I t$',
      'C. $E = E^\\circ - \\frac{0.059}{n}\\log Q$',
      'D. $\\Lambda_m^\\circ = \\nu_+ \\lambda_+^\\circ + \\nu_- \\lambda_-^\\circ$',
    ],
    matrixCols: [
      'p. First-order kinetics',
      'q. Faraday’s first law',
      'r. Nernst equation',
      's. Kohlrausch’s law',
    ],
    correctAnswer: {
      A: ['p'],
      B: ['q'],
      C: ['r'],
      D: ['s'],
    },
    solution:
      '- **A**: First-order kinetics (**p**).\n- **B**: Faraday’s first law (**q**).\n- **C**: Nernst equation at $298\\text{ K}$ (**r**).\n- **D**: Kohlrausch’s law of independent migration (**s**).',
  },

  // =========================================================================
  // CHAPTER 5: Solutions & Surface / Solid State (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'CHE-SOL-M01',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A $0.1\\text{ m}$ aqueous solution of weak acid $\\text{HX}$ freezes at $-0.2232^\\circ\\text{C}$ ($K_f = 1.86\\text{ K kg mol}^{-1}$). What is its degree of dissociation $\\alpha$?',
    options: ['$0.20$', '$0.10$', '$0.30$', '$0.40$'],
    correctAnswer: 0,
    solution:
      '$i = \\frac{0.2232}{1.86 \\times 0.1} = 1.2 \\implies \\alpha = i - 1 = 0.20$.',
  },
  {
    id: 'CHE-SOL-M02',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the packing efficiency (in percentage, rounded to nearest integer) of a Face-Centred Cubic (FCC) crystal lattice?',
    correctAnswer: 74,
    tolerance: 0,
    solution:
      'Packing efficiency of FCC $= \\frac{\\pi}{3\\sqrt{2}} \\times 100 \\approx 74\\%$.',
  },
  {
    id: 'CHE-SOL-M03',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which liquid pair shows a POSITIVE deviation from Raoult’s law and forms a minimum-boiling azeotrope?',
    options: [
      'Ethanol + Water',
      'Nitric acid + Water',
      'Acetone + Chloroform',
      'Benzene + Toluene',
    ],
    correctAnswer: 0,
    solution:
      'Ethanol + water disrupts strong $\\text{H}$-bonding networks, increasing vapour pressure (positive deviation) and yielding a minimum-boiling azeotrope.',
  },
  {
    id: 'CHE-SOL-M04',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'A solution containing $15\\text{ g}$ of urea ($M = 60\\text{ g/mol}$) in $250\\text{ g}$ of water is prepared. Find the molality (in $\\text{mol/kg}$) of the solution.',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      '$\\text{Moles} = 15/60 = 0.25\\text{ mol}$. Molality $m = \\frac{0.25}{0.250\\text{ kg}} = 1\\text{ m}$.',
  },
  {
    id: 'CHE-SOL-M05',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In a solid crystal lattice of $\\text{AgBr}$, which type of point defect is exhibited prominently?',
    options: [
      'Both Frenkel and Schottky defects',
      'Only Frenkel defect',
      'Only Schottky defect',
      'Metal excess defect only',
    ],
    correctAnswer: 0,
    solution:
      '$\\text{AgBr}$ exhibits both Frenkel defect (small $\\text{Ag}^+$ moves to interstitial sites) and Schottky defect.',
  },
  {
    id: 'CHE-SOL-M06',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'According to the Hardy–Schulze rule, which electrolyte is the most effective coagulating agent for a negatively charged $\\text{As}_2\\text{S}_3$ sol?',
    options: ['$\\text{AlCl}_3$', '$\\text{BaCl}_2$', '$\\text{NaCl}$', '$\\text{K}_2\\text{SO}_4$'],
    correctAnswer: 0,
    solution:
      'For coagulating a negative sol, higher positive valency of the counter-ion is most effective: $\\text{Al}^{3+} > \\text{Ba}^{2+} > \\text{Na}^+$.',
  },
  {
    id: 'CHE-SOL-M07',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'A $0.1\\text{ M}$ aqueous solution of $\\text{K}_4[\\text{Fe(CN)}_6]$ is $100\\%$ ionised. Find its van’t Hoff factor $i$.',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      '$\\text{K}_4[\\text{Fe(CN)}_6] \\to 4\\text{K}^+ + [\\text{Fe(CN)}_6]^{4-}$, producing $5$ ions per formula unit ($i = 5$).',
  },
  {
    id: 'CHE-SOL-M08',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'At $300\\text{ K}$, $0.1\\text{ M}$ glucose, $0.1\\text{ M}$ $\\text{NaCl}$, and $0.1\\text{ M}$ $\\text{BaCl}_2$ aqueous solutions are prepared. Which has the highest osmotic pressure?',
    options: [
      '$0.1\\text{ M}$ $\\text{BaCl}_2$',
      '$0.1\\text{ M}$ $\\text{NaCl}$',
      '$0.1\\text{ M}$ glucose',
      'All have equal osmotic pressure',
    ],
    correctAnswer: 0,
    solution:
      '$\\Pi = iCRT$. The van’t Hoff factors are $i(\\text{BaCl}_2) = 3 > i(\\text{NaCl}) = 2 > i(\\text{glucose}) = 1$.',
  },
  {
    id: 'CHE-SOL-M09',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'In a cubic crystal formed by elements $A$ and $B$, $A$ atoms occupy all $8$ corners and $B$ atoms occupy all $6$ face centres. If the formula is $A_x B_y$ (lowest integers), find $x + y$.',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$A$ per unit cell $= 8 \\times \\frac{1}{8} = 1$. $B$ per unit cell $= 6 \\times \\frac{1}{2} = 3$. Formula $AB_3 \\implies x + y = 1 + 3 = 4$.',
  },
  {
    id: 'CHE-SOL-M10',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'According to Henry’s law ($p = K_H x$), a gas with a HIGHER Henry’s law constant $K_H$ at a given temperature has:',
    options: [
      'Lower solubility in the liquid',
      'Higher solubility in the liquid',
      'Equal solubility regardless of $K_H$',
      'Infinite solubility',
    ],
    correctAnswer: 0,
    solution:
      'At fixed partial pressure $p$, $x = p/K_H$, so larger $K_H$ corresponds to lower gas solubility.',
  },
  {
    id: 'CHE-SOL-A01',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'An ideal binary mixture of $A$ ($P_A^\\circ = 200\\text{ torr}$) and $B$ ($P_B^\\circ = 500\\text{ torr}$) has liquid mole fraction $x_A = 0.4$. Find total vapour pressure (in $\\text{torr}$).',
    correctAnswer: 380,
    tolerance: 0,
    solution:
      '$P_{\\text{total}} = 0.4(200) + 0.6(500) = 80 + 300 = 380\\text{ torr}$.',
  },
  {
    id: 'CHE-SOL-A02',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In the above ideal mixture ($P_A^\\circ = 200\\text{ torr}, P_B^\\circ = 500\\text{ torr}, x_A = 0.4$), what is the mole fraction $y_A$ of component $A$ in the equilibrium vapour phase?',
    options: ['$4/19$', '$15/19$', '$2/5$', '$8/19$'],
    correctAnswer: 0,
    solution:
      'By Dalton’s law, $y_A = \\frac{P_A}{P_{\\text{total}}} = \\frac{80}{380} = \\frac{4}{19}$.',
  },
  {
    id: 'CHE-SOL-A03',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which statements regarding an FCC (CCP) close-packed metallic lattice with $N$ spheres are correct?',
    options: [
      'Number of octahedral voids is $N$, located at edge centres and the body centre',
      'Number of tetrahedral voids is $2N$, located on the body diagonals at distance $\\frac{\\sqrt{3}a}{4}$ from corners',
      'Coordination number of each sphere is $12$',
      'Radius ratio limit $r_{\\text{void}} / R_{\\text{sphere}}$ for an octahedral void is $0.225$',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'FCC has $N = 4$ atoms, $4$ octahedral voids, $8$ tetrahedral voids, and $\\text{CN} = 12$. Radius ratio limit is $0.414$ for octahedral voids and $0.225$ for tetrahedral voids.',
  },
  {
    id: 'CHE-SOL-A04',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'A $0.2\\text{ m}$ solution of benzoic acid in benzene ($K_f = 5\\text{ K kg mol}^{-1}$) dimerises ($2\\text{C}_6\\text{H}_5\\text{COOH} \\rightleftharpoons (\\text{C}_6\\text{H}_5\\text{COOH})_2$) to the extent of $80\\%$. Find the depression in freezing point $\\Delta T_f$ in $\\text{K}$.',
    correctAnswer: 0.6,
    tolerance: 0.02,
    solution:
      'For dimerisation ($n=2$), $i = 1 - \\frac{\\alpha}{2} = 1 - 0.4 = 0.6$. $\\Delta T_f = i K_f m = 0.6 \\times 5 \\times 0.2 = 0.6\\text{ K}$.',
  },
  {
    id: 'CHE-SOL-A05',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'An element ($M = 60\\text{ g/mol}$) crystallises in a BCC lattice with edge length $a = 400\\text{ pm}$. Taking $N_A = 6 \\times 10^{23}\\text{ mol}^{-1}$, what is the density of the crystal?',
    options: [
      '$3.125\\text{ g/cm}^3$',
      '$6.25\\text{ g/cm}^3$',
      '$1.56\\text{ g/cm}^3$',
      '$4.00\\text{ g/cm}^3$',
    ],
    correctAnswer: 0,
    solution:
      'For BCC, $Z = 2$. $a^3 = (4 \\times 10^{-8}\\text{ cm})^3 = 64 \\times 10^{-24}\\text{ cm}^3$. $\\rho = \\frac{Z M}{N_A a^3} = \\frac{2 \\times 60}{6 \\times 10^{23} \\times 64 \\times 10^{-24}} = \\frac{120}{38.4} = 3.125\\text{ g/cm}^3$.',
  },
  {
    id: 'CHE-SOL-A06',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Freundlich adsorption isotherm follows $\\frac{x}{m} = k P^{1/n}$. When $\\log(x/m)$ is plotted against $\\log P$, a straight line of slope $0.5$ and y-intercept $\\log 2$ is obtained. Find $x/m$ at pressure $P = 9\\text{ atm}$.',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      '$k = 2$ and $1/n = 0.5$. Thus $\\frac{x}{m} = 2 \\times 9^{0.5} = 2 \\times 3 = 6$.',
  },
  {
    id: 'CHE-SOL-A07',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'For a non-ideal solution showing NEGATIVE deviation from Raoult’s law, which set of signs is true?',
    options: [
      '$\\Delta H_{\\text{mix}} < 0,\\ \\Delta V_{\\text{mix}} < 0$',
      '$\\Delta H_{\\text{mix}} > 0,\\ \\Delta V_{\\text{mix}} > 0$',
      '$\\Delta H_{\\text{mix}} = 0,\\ \\Delta V_{\\text{mix}} = 0$',
      '$\\Delta G_{\\text{mix}} > 0,\\ \\Delta S_{\\text{mix}} < 0$',
    ],
    correctAnswer: 0,
    solution:
      'Stronger $A$-$B$ interactions release heat ($\\Delta H_{\\text{mix}} < 0$) and pull molecules closer ($\\Delta V_{\\text{mix}} < 0$).',
  },
  {
    id: 'CHE-SOL-A08',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In a $\\text{NaCl}$ (rock-salt) unit cell ($\\text{Cl}^-$ at corners and face centres, $\\text{Na}^+$ at octahedral voids), if all ions lying along ONE body diagonal are removed, how many $\\text{Na}^+$ ions remain per unit cell?',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'Normally there are $4$ $\\text{Na}^+$ ions ($12$ edge centres $\\times 1/4 + 1$ body centre). One body diagonal passes through $2$ corners ($\\text{Cl}^-$) and the $1$ body centre ($\\text{Na}^+$). Removing it leaves $4 - 1 = 3$ $\\text{Na}^+$ ions.',
  },
  {
    id: 'CHE-SOL-A09',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'What happens to the molar mass of a solute determined via boiling point elevation ($\\Delta T_b$) when it undergoes association in solution?',
    options: [
      'Observed molar mass is GREATER than theoretical molar mass',
      'Observed molar mass is SMALLER than theoretical molar mass',
      'Observed molar mass equals theoretical molar mass',
      'Boiling point decreases below pure solvent',
    ],
    correctAnswer: 0,
    solution:
      'Association gives $i < 1$, reducing $\\Delta T_b$. Since $M_{\\text{obs}} = M_{\\text{theo}}/i$, $M_{\\text{obs}} > M_{\\text{theo}}$.',
  },
  {
    id: 'CHE-SOL-A10',
    subject: 'Chemistry',
    chapter: 'Solutions & Surface / Solid State',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each crystal lattice / defect in Column I with its characteristic property in Column II.',
    matrixRows: [
      'A. Simple Cubic (SC)',
      'B. Body-Centred Cubic (BCC)',
      'C. Face-Centred Cubic (FCC)',
      'D. Schottky defect',
    ],
    matrixCols: [
      'p. Coordination number $6$',
      'q. Coordination number $8$',
      'r. Coordination number $12$',
      's. Decreases crystal density',
    ],
    correctAnswer: {
      A: ['p'],
      B: ['q'],
      C: ['r'],
      D: ['s'],
    },
    solution:
      '- **A (SC)**: $\\text{CN} = 6$ (**p**).\n- **B (BCC)**: $\\text{CN} = 8$ (**q**).\n- **C (FCC)**: $\\text{CN} = 12$ (**r**).\n- **D (Schottky)**: Missing cation-anion pairs lower density (**s**).',
  },

  // =========================================================================
  // CHAPTER 6: GOC & Hydrocarbons (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'CHE-GOC-M01',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'MS Chouhan / JEE Main Style',
    question:
      'Which alcohol undergoes acid-catalyzed dehydration to an alkene at the fastest rate?',
    options: ['$1$-methylcyclohexanol', 'cyclohexanol', '$2$-methylpropan-$1$-ol', 'butan-$1$-ol'],
    correctAnswer: 0,
    solution:
      'Acid dehydration proceeds via carbocation formation (E1). $1$-methylcyclohexanol yields a stable $3^\\circ$ cyclic carbocation, reacting fastest.',
  },
  {
    id: 'CHE-GOC-M02',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'How many $\\alpha$-hydrogen atoms stabilize the propene molecule ($\\text{CH}_3-\\text{CH}=\\text{CH}_2$) via hyperconjugation?',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'The methyl carbon attached directly to the $sp^2$ alkene carbon carries $3$ $\\alpha$-hydrogens.',
  },
  {
    id: 'CHE-GOC-M03',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Ozonolysis ($\\text{O}_3$, followed by $\\text{Zn}/\\text{H}_2\\text{O}$) of $2$-methylbut-$2$-ene yields:',
    options: [
      'Acetone and acetaldehyde',
      'Two molecules of acetone',
      'Formaldehyde and butan-$2$-one',
      'Acetaldehyde and propanal',
    ],
    correctAnswer: 0,
    solution:
      'Reductive ozonolysis cleaves $(\\text{CH}_3)_2\\text{C}=\\text{CH}\\text{CH}_3$ at the double bond to give $(\\text{CH}_3)_2\\text{C}=\\text{O}$ (acetone) and $\\text{CH}_3\\text{CHO}$ (acetaldehyde).',
  },
  {
    id: 'CHE-GOC-M04',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the correct decreasing order of stability of the following carbocations?',
    options: [
      '$(\\text{CH}_3)_3\\text{C}^+ > \\text{CH}_2=\\text{CH}-\\text{CH}_2^+ > (\\text{CH}_3)_2\\text{CH}^+ > \\text{CH}_3\\text{CH}_2^+$',
      '$(\\text{CH}_3)_2\\text{CH}^+ > (\\text{CH}_3)_3\\text{C}^+ > \\text{CH}_2=\\text{CH}-\\text{CH}_2^+ > \\text{CH}_3\\text{CH}_2^+$',
      '$\\text{CH}_2=\\text{CH}-\\text{CH}_2^+ > (\\text{CH}_3)_3\\text{C}^+ > (\\text{CH}_3)_2\\text{CH}^+ > \\text{CH}_3\\text{CH}_2^+$',
      '$(\\text{CH}_3)_3\\text{C}^+ > \\text{CH}_3\\text{CH}_2^+ > (\\text{CH}_3)_2\\text{CH}^+ > \\text{CH}_2=\\text{CH}-\\text{CH}_2^+$',
    ],
    correctAnswer: 0,
    solution:
      'Tert-butyl cation ($9\\ \\alpha$-H) is more stable than allyl cation (resonance), which is slightly more stable than isopropyl ($6\\ \\alpha$-H) and ethyl ($3\\ \\alpha$-H).',
  },
  {
    id: 'CHE-GOC-M05',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'How many structural isomeric alkenes (excluding stereoisomers) have the molecular formula $\\text{C}_4\\text{H}_8$?',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'The three structural alkene isomers of $\\text{C}_4\\text{H}_8$ are: but-$1$-ene, but-$2$-ene, and $2$-methylpropene.',
  },
  {
    id: 'CHE-GOC-M06',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Addition of $\\text{HBr}$ to propene in the presence of benzoyl peroxide ($\\text{PhCO}_2\\text{O}_2$) gives predominantly:',
    options: [
      '$1$-bromopropane',
      '$2$-bromopropane',
      '$1,2$-dibromopropane',
      'Propyl benzoate',
    ],
    correctAnswer: 0,
    solution:
      'Peroxide initiates a free-radical chain reaction (Kharasch anti-Markovnikov effect), forming the more stable $2^\\circ$ carbon radical and yielding $1$-bromopropane.',
  },
  {
    id: 'CHE-GOC-M07',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which reagent converts but-$2$-yne cleanly into trans-but-$2$-ene?',
    options: [
      '$\\text{Na}$ in liquid $\\text{NH}_3$',
      '$\\text{H}_2 / \\text{Pd-BaSO}_4$ (Lindlar catalyst)',
      '$\\text{H}_2 / \\text{Pt}$',
      '$\\text{KMnO}_4 / \\text{H}^+$',
    ],
    correctAnswer: 0,
    solution:
      'Birch reduction ($\\text{Na}$ / liq. $\\text{NH}_3$) gives anti-addition to internal alkynes, producing the trans-alkene selectively.',
  },
  {
    id: 'CHE-GOC-M08',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Calculate the Degree of Unsaturation (Double Bond Equivalent, DBE) of benzene ($\\text{C}_6\\text{H}_6$).',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$\\text{DBE} = C + 1 - \\frac{H}{2} = 6 + 1 - \\frac{6}{2} = 4$ ($1$ ring + $3$ double bonds).',
  },
  {
    id: 'CHE-GOC-M09',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which compound undergoes electrophilic aromatic substitution (nitration) fastest?',
    options: ['Anisole ($\\text{C}_6\\text{H}_5\\text{OCH}_3$)', 'Benzene', 'Chlorobenzene', 'Nitrobenzene'],
    correctAnswer: 0,
    solution:
      '$-\\text{OCH}_3$ is a strong $+M$ ring-activating group, accelerating electrophilic aromatic substitution compared to benzene, $-\\text{Cl}$ (deactivating), and $-\\text{NO}_2$ (strongly deactivating).',
  },
  {
    id: 'CHE-GOC-M10',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Terminal alkynes like $\\text{CH}_3\\text{C}\\equiv\\text{CH}$ react with $\\text{NaNH}_2$ in liquid $\\text{NH}_3$ because:',
    options: [
      'The $sp$-hybridised terminal $\\text{C}-\\text{H}$ proton is acidic ($\\text{p}K_a \\approx 25$)',
      'Alkynes undergo nucleophilic addition at room temperature',
      '$\\text{NaNH}_2$ acts as an oxidising agent',
      'The triple bond undergoes free-radical cleavage',
    ],
    correctAnswer: 0,
    solution:
      'High $s$-character ($50\\%$) of the $sp$ carbon makes it electronegative enough to stabilise the carbanion conjugate base upon deprotonation by $\\text{NH}_2^-$.',
  },
  {
    id: 'CHE-GOC-A01',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'MS Chouhan Style',
    question:
      'Which of the following species are aromatic according to Hückel’s rule?',
    options: [
      'Cyclopentadienyl anion ($\\text{C}_5\\text{H}_5^-$)',
      'Tropylium cation ($\\text{C}_7\\text{H}_7^+$)',
      'Cyclopropenyl cation ($\\text{C}_3\\text{H}_3^+$)',
      'Cyclooctatetraene ($\\text{C}_8\\text{H}_8$)',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      '$\\text{C}_5\\text{H}_5^-$ ($6\\pi$), $\\text{C}_7\\text{H}_7^+$ ($6\\pi$), and $\\text{C}_3\\text{H}_3^+$ ($2\\pi$) are cyclic, planar, fully conjugated $(4n+2)\\pi$ aromatic ions; $\\text{C}_8\\text{H}_8$ adopts a non-planar tub conformation.',
  },
  {
    id: 'CHE-GOC-A02',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'MS Chouhan / JEE Adv Style',
    question:
      'How many total structural monochloro derivatives are formed upon free-radical monochlorination ($\\text{Cl}_2 / h\\nu$) of $2$-methylbutane?',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      '$(\\text{CH}_3)_2\\text{CH}\\text{CH}_2\\text{CH}_3$ has $4$ constitutionally distinct sets of hydrogens ($1$-chloro, $2$-chloro, $3$-chloro, $4$-chloro-$2$-methylbutane), giving $4$ structural isomers.',
  },
  {
    id: 'CHE-GOC-A03',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'MS Chouhan Style',
    question:
      'Which conformation of $n$-butane has the highest potential energy (maximum torsional and steric strain)?',
    options: ['Fully eclipsed', 'Gauche', 'Anti', 'Partially eclipsed'],
    correctAnswer: 0,
    solution:
      'In the fully eclipsed conformation ($\\theta = 0^\\circ$), the two bulky $-\\text{CH}_3$ groups directly eclipse each other, maximising both torsional and steric repulsion.',
  },
  {
    id: 'CHE-GOC-A04',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'How many stereoisomers (cis/trans and optical) are possible for $2,3$-dichlorobutane?',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$\\text{CH}_3\\text{CH(Cl)CH(Cl)CH}_3$ has $2$ identical chiral centres: it forms a $(2R,3R)/(2S,3S)$ enantiomeric pair plus one optically inactive meso $(2R,3S)$ isomer, totaling $3$ stereoisomers.',
  },
  {
    id: 'CHE-GOC-A05',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which of the following compounds exhibit tautomerism (significant keto-enol equilibrium)?',
    options: [
      'Acetylacetone ($\\text{CH}_3\\text{COCH}_2\\text{COCH}_3$)',
      'Cyclohexanone',
      'Phenol (keto-enol tautomerism favours phenol strongly, yet both tautomers exist)',
      'Benzophenone ($\\text{Ph}_2\\text{C}=\\text{O}$)',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Acetylacetone ($\\sim 80\\%$ enol due to intramolecular H-bonding and conjugation), cyclohexanone (has $\\alpha$-H), and phenol (enol form of cyclohexadienone) participate in keto-enol tautomerism; benzophenone has no $\\alpha$-hydrogen.',
  },
  {
    id: 'CHE-GOC-A06',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'MS Chouhan Style',
    question:
      'What is the major product when $3,3$-dimethylbut-$1$-ene reacts with dilute aqueous $\\text{H}_2\\text{SO}_4$?',
    options: [
      '$2,3$-dimethylbutan-$2$-ol',
      '$3,3$-dimethylbutan-$2$-ol',
      '$3,3$-dimethylbutan-$1$-ol',
      '$2,2$-dimethylbutan-$1$-ol',
    ],
    correctAnswer: 0,
    solution:
      'Protonation forms the $2^\\circ$ carbocation $(\\text{CH}_3)_3\\text{C}-\\text{CH}^+-\\text{CH}_3$, which undergoes a $1,2$-methyl shift to the much more stable $3^\\circ$ carbocation $(\\text{CH}_3)_2\\text{C}^+-\\text{CH}(\\text{CH}_3)_2$, yielding $2,3$-dimethylbutan-$2$-ol.',
  },
  {
    id: 'CHE-GOC-A07',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'How many stereogenic chiral carbons are present in $2,3,4$-trihydroxybutanal (an aldotetrose)?',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'In $\\text{HOCH}_2-\\text{CH(OH)}-\\text{CH(OH)}-\\text{CHO}$, carbons C-2 and C-3 each carry $4$ distinct substituents, giving $2$ chiral centres.',
  },
  {
    id: 'CHE-GOC-A08',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'MS Chouhan Style',
    question:
      'Which of the following is the strongest Brønsted acid in the gas/aqueous phase among the given hydrocarbons/oxygen acids?',
    options: [
      'Squaric acid / Picric acid? Compare: $2,4,6$-trinitrophenol',
      '$p$-Nitrophenol',
      'Phenol',
      'Ethanol',
    ],
    correctAnswer: 0,
    solution:
      'Three strongly electron-withdrawing $-\\text{NO}_2$ groups at ortho/para positions make $2,4,6$-trinitrophenol (picric acid, $\\text{p}K_a \\approx 0.4$) far stronger than $p$-nitrophenol, phenol, and ethanol.',
  },
  {
    id: 'CHE-GOC-A09',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Treatment of trans-$2$-butene with cold dilute alkaline $\\text{KMnO}_4$ (syn-dihydroxylation) vs. $\\text{mCPBA}$ followed by $\\text{H}_3\\text{O}^+$ (anti-dihydroxylation) yields which products respectively?',
    options: [
      'Cold $\\text{KMnO}_4$ gives a racemic $(d/l)$ mixture of butane-$2,3$-diol',
      '$\\text{mCPBA} / \\text{H}_3\\text{O}^+$ gives meso-butane-$2,3$-diol',
      'Cold $\\text{KMnO}_4$ gives meso-butane-$2,3$-diol',
      'Both pathways yield identical products',
    ],
    correctAnswer: [0, 1],
    solution:
      'Recall the mnemonic: TRANS + SYN $\\to$ Racemic ($d/l$), while TRANS + ANTI $\\to$ Meso. Thus cold $\\text{KMnO}_4$ (syn) gives racemic, and epoxidation + acid hydrolysis (anti) gives meso.',
  },
  {
    id: 'CHE-GOC-A10',
    subject: 'Chemistry',
    chapter: 'GOC & Hydrocarbons',
    classLevel: '11',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each hydrocarbon reaction in Column I with its stereochemical / mechanistic feature in Column II.',
    matrixRows: [
      'A. Alkene + $\\text{Br}_2 / \\text{CCl}_4$',
      'B. Alkene + $\\text{BH}_3\\cdot\\text{THF}$, then $\\text{H}_2\\text{O}_2 / \\text{OH}^-$',
      'C. Alkene + $\\text{H}_2 / \\text{Pt}$',
      'D. Internal alkyne + $\\text{Na}$ / liq. $\\text{NH}_3$',
    ],
    matrixCols: [
      'p. Anti-addition',
      'q. Syn-addition',
      'r. Cyclic bromonium ion intermediate',
      's. Anti-Markovnikov hydration',
    ],
    correctAnswer: {
      A: ['p', 'r'],
      B: ['q', 's'],
      C: ['q'],
      D: ['p'],
    },
    solution:
      '- **A**: Anti-addition via bromonium ion (**p, r**).\n- **B**: Hydroboration–oxidation gives syn, anti-Markovnikov alcohol (**q, s**).\n- **C**: Catalytic hydrogenation is syn (**q**).\n- **D**: Dissolving-metal reduction gives anti-addition (**p**).',
  },

  // =========================================================================
  // CHAPTER 7: Haloalkanes, Alcohols & Ethers (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'CHE-HAL-M01',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Reaction of tert-butyl methyl ether $(\\text{CH}_3)_3\\text{C}-\\text{O}-\\text{CH}_3$ with $1$ equivalent of anhydrous $\\text{HI}$ predominantly yields:',
    options: [
      '$(\\text{CH}_3)_3\\text{CI} + \\text{CH}_3\\text{OH}$',
      '$(\\text{CH}_3)_3\\text{COH} + \\text{CH}_3\\text{I}$',
      '$(\\text{CH}_3)_2\\text{C}=\\text{CH}_2 + \\text{CH}_3\\text{I}$',
      'No reaction occurs',
    ],
    correctAnswer: 0,
    solution:
      'Protonated ether undergoes $S_N1$ cleavage to form the stable $3^\\circ$ carbocation $(\\text{CH}_3)_3\\text{C}^+$, yielding $(\\text{CH}_3)_3\\text{CI}$ and $\\text{CH}_3\\text{OH}$.',
  },
  {
    id: 'CHE-HAL-M02',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which alkyl halide reacts fastest via the $S_N2$ mechanism with $\\text{NaCN}$ in DMSO?',
    options: ['$\\text{CH}_3\\text{Br}$', '$\\text{CH}_3\\text{CH}_2\\text{Br}$', '$(\\text{CH}_3)_2\\text{CHBr}$', '$(\\text{CH}_3)_3\\text{CBr}$'],
    correctAnswer: 0,
    solution:
      '$S_N2$ rate decreases with steric hindrance around the electrophilic carbon: methyl $>$ $1^\\circ > 2^\\circ > 3^\\circ$.',
  },
  {
    id: 'CHE-HAL-M03',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Lucas reagent (anhydrous $\\text{ZnCl}_2 + \\text{conc. HCl}$) produces immediate turbidity at room temperature with:',
    options: [
      '$2$-methylpropan-$2$-ol ($3^\\circ$ alcohol)',
      'Propan-$2$-ol ($2^\\circ$ alcohol)',
      'Propan-$1$-ol ($1^\\circ$ alcohol)',
      'Methanol',
    ],
    correctAnswer: 0,
    solution:
      'Tertiary alcohols form stable $3^\\circ$ carbocations rapidly in Lucas reagent, producing immediate insoluble alkyl chloride turbidity.',
  },
  {
    id: 'CHE-HAL-M04',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Heating phenol with chloroform ($\\text{CHCl}_3$) and aqueous $\\text{NaOH}$ followed by acidification (Reimer–Tiemann reaction) introduces which group predominantly at the ortho position?',
    options: ['$-\\text{CHO}$', '$-\\text{COOH}$', '$-\\text{CH}_2\\text{OH}$', '$-\\text{COCH}_3$'],
    correctAnswer: 0,
    solution:
      'Reimer–Tiemann reaction generates dichlorocarbene ($:\\text{CCl}_2$) to form salicylaldehyde ($o$-hydroxybenzaldehyde).',
  },
  {
    id: 'CHE-HAL-M05',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'When $1\\text{ mol}$ of ethylene glycol ($\\text{HOCH}_2\\text{CH}_2\\text{OH}$) reacts completely with excess sodium metal, how many moles of $\\text{H}_2$ gas are evolved?',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      'Each $-\\text{OH}$ proton liberates $\\frac{1}{2}\\text{ mol}$ $\\text{H}_2$. Two $-\\text{OH}$ groups yield $1\\text{ mol}$ $\\text{H}_2$.',
  },
  {
    id: 'CHE-HAL-M06',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which reagent oxidises a primary alcohol selectively to an aldehyde without over-oxidising it to a carboxylic acid?',
    options: [
      'PCC (Pyridinium chlorochromate) in $\\text{CH}_2\\text{Cl}_2$',
      'Acidified $\\text{KMnO}_4$',
      'Jones reagent ($\\text{CrO}_3 / \\text{H}_2\\text{SO}_4 / \\text{H}_2\\text{O}$)',
      'Hot conc. $\\text{HNO}_3$',
    ],
    correctAnswer: 0,
    solution:
      'PCC in anhydrous $\\text{CH}_2\\text{Cl}_2$ stops oxidation cleanly at the aldehyde stage.',
  },
  {
    id: 'CHE-HAL-M07',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In the Williamson ether synthesis to prepare tert-butyl ethyl ether, the correct choice of reactants is:',
    options: [
      '$(\\text{CH}_3)_3\\text{C}-\\text{O}^-\\text{Na}^+ + \\text{CH}_3\\text{CH}_2\\text{Br}$',
      '$\\text{CH}_3\\text{CH}_2\\text{O}^-\\text{Na}^+ + (\\text{CH}_3)_3\\text{CBr}$',
      '$(\\text{CH}_3)_3\\text{COH} + \\text{CH}_3\\text{CH}_2\\text{Br}$',
      'Both A and B give equal yields of ether',
    ],
    correctAnswer: 0,
    solution:
      'Williamson synthesis proceeds via $S_N2$, so the alkyl halide must be primary ($\\text{CH}_3\\text{CH}_2\\text{Br}$) and the alkoxide bulky ($t\\text{-BuO}^-$); using $t\\text{-BuBr}$ causes E2 elimination to isobutylene.',
  },
  {
    id: 'CHE-HAL-M08',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'How many moles of $\\text{HIO}_4$ (periodic acid) are consumed to oxidatively cleave $1\\text{ mol}$ of glycerol ($\\text{HOCH}_2-\\text{CH(OH)}-\\text{CH}_2\\text{OH}$)?',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'Glycerol has two adjacent $\\text{C}-\\text{C}$ bonds bearing vicinal $-\\text{OH}$ groups, consuming $2\\text{ mol}$ of $\\text{HIO}_4$ to form $2\\text{ HCHO} + 1\\text{ HCOOH}$.',
  },
  {
    id: 'CHE-HAL-M09',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Reaction of chlorobenzene with $\\text{NaOH}$ at $623\\text{ K}$ and $300\\text{ atm}$ followed by acidification (Dow’s process) yields:',
    options: ['Phenol', 'Benzene', 'Aniline', 'Benzyl alcohol'],
    correctAnswer: 0,
    solution:
      'Dow’s process converts chlorobenzene into sodium phenoxide via benzyne/nucleophilic aromatic substitution, yielding phenol upon acidification.',
  },
  {
    id: 'CHE-HAL-M10',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which halide conversion is known as the Finkelstein reaction?',
    options: [
      '$\\text{R}-\\text{Cl} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{R}-\\text{I} + \\text{NaCl}\\downarrow$',
      '$\\text{R}-\\text{Br} + \\text{AgF} \\to \\text{R}-\\text{F} + \\text{AgBr}$',
      '$\\text{R}-\\text{OH} + \\text{SOCl}_2 \\to \\text{R}-\\text{Cl} + \\text{SO}_2 + \\text{HCl}$',
      '$2\\text{R}-\\text{X} + 2\\text{Na} \\to \\text{R}-\\text{R} + 2\\text{NaX}$',
    ],
    correctAnswer: 0,
    solution:
      'Finkelstein halide exchange uses $\\text{NaI}$ in dry acetone; $\\text{NaCl}/\\text{NaBr}$ precipitates out, driving equilibrium forward.',
  },
  {
    id: 'CHE-HAL-A01',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'MS Chouhan / JEE Adv Style',
    question:
      'Optically active $(R)$-butan-$2$-ol is treated with $\\text{TsCl}$/pyridine followed by $\\text{NaI}$ in dry acetone. Which statements are true?',
    options: [
      '$\\text{TsCl}$/pyridine reacts with retention of configuration at C-2',
      '$\\text{NaI}$/acetone performs an $S_N2$ inversion at C-2',
      'The final product is $(S)$-$2$-iodobutane',
      'The final product is racemic',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Tosylation breaks only the $\\text{O}-\\text{H}$ bond (retention of $(R)$), and $\\text{I}^-$ displaces $-\\text{OTs}$ via $S_N2$ (inversion to $(S)$-$2$-iodobutane).',
  },
  {
    id: 'CHE-HAL-A02',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'MS Chouhan Style',
    question:
      'Reaction of $(R)$-butan-$2$-ol with $\\text{SOCl}_2$ in the presence of pyridine (Darzens process) vs. in dry diethyl ether ($S_Ni$) gives which stereochemical outcomes respectively?',
    options: [
      'Inversion in pyridine; retention in ether',
      'Retention in pyridine; inversion in ether',
      'Inversion in both',
      'Racemisation in both',
    ],
    correctAnswer: 0,
    solution:
      'Without pyridine, chlorosulfite collapses intramolecularly ($S_Ni$) with retention. With pyridine, $\\text{Cl}^-$ attacks from the backside ($S_N2$), giving inversion.',
  },
  {
    id: 'CHE-HAL-A03',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'How many moles of $\\text{CH}_3\\text{MgBr}$ are consumed per mole of $2$-(hydroxymethyl)benzoic acid ($o$-$\\text{HOCH}_2\\text{C}_6\\text{H}_4\\text{COOH}$) when excess Grignard reagent is added to liberate $\\text{CH}_4$ gas? (Count moles of $\\text{CH}_4$ produced)',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      'Both active hydrogens (one phenolic/benzylic $-\\text{OH}$ and one carboxylic $-\\text{COOH}$) react rapidly with $\\text{CH}_3\\text{MgBr}$ to liberate $2\\text{ mol}$ of $\\text{CH}_4$.',
  },
  {
    id: 'CHE-HAL-A04',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'MS Chouhan Style',
    question:
      'Which substrate undergoes $S_N1$ solvolysis in aqueous ethanol at the slowest rate (virtually unreactive)?',
    options: [
      '$1$-bromobicyclo$[2.2.1]$heptane (bridgehead halide)',
      'Benzyl bromide',
      'Allyl bromide',
      'tert-Butyl bromide',
    ],
    correctAnswer: 0,
    solution:
      'By Bredt’s rule, the bridgehead carbon cannot flatten to an $sp^2$ trigonal planar geometry due to severe ring strain, preventing $S_N1$ carbocation formation.',
  },
  {
    id: 'CHE-HAL-A05',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'When phenol is treated with $\\text{Br}_2$, which statements accurately describe the product distribution?',
    options: [
      'In $\\text{H}_2\\text{O}$, $2,4,6$-tribromophenol precipitates as a white solid',
      'In non-polar $\\text{CS}_2$ at $273\\text{ K}$, $p$-bromophenol is the major monobromo product',
      'Phenoxide ion in water accelerates bromination dramatically compared to $\\text{CS}_2$',
      'In $\\text{H}_2\\text{O}$, $m$-bromophenol is the major product',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'In water, phenol ionises partially to the ultra-activated phenoxide ion, leading to trisubstitution ($2,4,6$-tribromophenol). In $\\text{CS}_2$, monobromination occurs predominantly at the para position.',
  },
  {
    id: 'CHE-HAL-A06',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'When $1\\text{ mol}$ of anisole ($\\text{C}_6\\text{H}_5\\text{OCH}_3$) is heated with excess concentrated $\\text{HI}$, how many moles of $\\text{CH}_3\\text{I}$ are formed?',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      'The $\\text{C}_{sp^2}-\\text{O}$ aryl bond has partial double-bond character and resists cleavage; $\\text{I}^-$ attacks the methyl carbon ($S_N2$) to yield $1\\text{ mol}$ $\\text{CH}_3\\text{I}$ and $1\\text{ mol}$ phenol.',
  },
  {
    id: 'CHE-HAL-A07',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'MS Chouhan Style',
    question:
      'Pinacol ($2,3$-dimethylbutane-$2,3$-diol) on heating with dilute $\\text{H}_2\\text{SO}_4$ undergoes pinacol–pinacolone rearrangement to yield:',
    options: [
      '$3,3$-dimethylbutan-$2$-one',
      '$2,3$-dimethylbut-$1,3$-diene',
      '$2,2$-dimethylpropanal',
      '$2$-methylpentan-$3$-one',
    ],
    correctAnswer: 0,
    solution:
      'Protonation and loss of $\\text{H}_2\\text{O}$ forms a $3^\\circ$ carbocation, followed by a $1,2$-methyl shift to generate the resonance-stabilised protonated ketone, yielding pinacolone ($3,3$-dimethylbutan-$2$-one).',
  },
  {
    id: 'CHE-HAL-A08',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In the E2 dehydrohalogenation of $2$-bromobutane with alcoholic $\\text{KOH}$, how many total isomeric alkenes (counting cis/trans stereoisomers separately) are formed?',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'Products are but-$1$-ene (1), cis-but-$2$-ene (1), and trans-but-$2$-ene (1, major Zaitsev product), totaling $3$ alkenes.',
  },
  {
    id: 'CHE-HAL-A09',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'MS Chouhan Style',
    question:
      'When $p$-chlorotoluene is heated with $\\text{NaNH}_2$ in liquid $\\text{NH}_3$ (benzyne mechanism), what are the products formed?',
    options: [
      'A mixture of $p$-toluidine and $m$-toluidine',
      'Only $p$-toluidine',
      'Only $o$-toluidine',
      'Only $m$-toluidine',
    ],
    correctAnswer: 0,
    solution:
      'Elimination forms $3,4$-dehydrotoluene (a benzyne intermediate), allowing $\\text{NH}_2^-$ addition at both C-3 and C-4 to produce both $m$-toluidine and $p$-toluidine.',
  },
  {
    id: 'CHE-HAL-A10',
    subject: 'Chemistry',
    chapter: 'Haloalkanes, Alcohols & Ethers',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each reaction in Column I with its stereochemical / mechanistic outcome in Column II.',
    matrixRows: [
      'A. $(R)$-$2$-bromooctane + $\\text{NaOH}$ (aq. acetone)',
      'B. $(R)$-$2$-bromooctane + $\\text{H}_2\\text{O}$ / $\\text{EtOH}$ (solvolysis)',
      'C. $(S)$-butan-$2$-ol + $\\text{SOCl}_2$ (neat, no base)',
      'D. Phenol + $\\text{CO}_2 / \\text{NaOH}$ ($400\\text{ K}, 7\\text{ atm}$), then $\\text{H}^+$',
    ],
    matrixCols: [
      'p. Complete inversion ($S_N2$)',
      'q. Racemisation ($S_N1$)',
      'r. Retention ($S_Ni$)',
      's. Kolbe’s reaction (salicylic acid)',
    ],
    correctAnswer: {
      A: ['p'],
      B: ['q'],
      C: ['r'],
      D: ['s'],
    },
    solution:
      '- **A**: Strong nucleophile in polar aprotic solvent $\\to$ $S_N2$ inversion (**p**).\n- **B**: Weak nucleophile solvolysis $\\to$ $S_N1$ racemisation (**q**).\n- **C**: $S_Ni$ retention (**r**).\n- **D**: Kolbe–Schmitt carboxylation (**s**).',
  },

  // =========================================================================
  // CHAPTER 8: Aldehydes, Ketones & Carboxylic Acids (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'CHE-ALD-M01',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which compound gives BOTH a positive iodoform test ($\\text{I}_2/\\text{NaOH}$) and a positive Tollens’ test?',
    options: ['Acetaldehyde ($\\text{CH}_3\\text{CHO}$)', 'Acetone', 'Benzaldehyde', 'Propanal'],
    correctAnswer: 0,
    solution:
      '$\\text{CH}_3\\text{CHO}$ has both an aldehyde group (Tollens’ positive) and a $\\text{CH}_3\\text{CO}-$ group (iodoform positive).',
  },
  {
    id: 'CHE-ALD-M02',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Benzaldehyde reacts with concentrated $\\text{NaOH}$ (Cannizzaro reaction) to produce:',
    options: [
      'Benzyl alcohol and sodium benzoate',
      'Phenol and sodium formate',
      'Benzoic acid only',
      'Benzyl benzoate directly',
    ],
    correctAnswer: 0,
    solution:
      'Aldehydes lacking $\\alpha$-H undergo Cannizzaro disproportionation: $2\\text{PhCHO} + \\text{NaOH} \\to \\text{PhCH}_2\\text{OH} + \\text{PhCOONa}$.',
  },
  {
    id: 'CHE-ALD-M03',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which reagent converts $\\text{R}-\\text{COCl}$ selectively into $\\text{R}-\\text{CHO}$ (Rosenmund reduction)?',
    options: [
      '$\\text{H}_2 / \\text{Pd-BaSO}_4$',
      '$\\text{LiAlH}_4$',
      '$\\text{Zn-Hg} / \\text{conc. HCl}$',
      '$\\text{NH}_2\\text{NH}_2 / \\text{KOH}$',
    ],
    correctAnswer: 0,
    solution:
      'Rosenmund reduction uses Lindlar-like poisoned $\\text{Pd-BaSO}_4$ catalyst with $\\text{H}_2$ to stop reduction at the aldehyde.',
  },
  {
    id: 'CHE-ALD-M04',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Among $\\text{HCOOH}$, $\\text{CH}_3\\text{COOH}$, $\\text{ClCH}_2\\text{COOH}$, and $\\text{FCH}_2\\text{COOH}$, how many acids are stronger than acetic acid ($\\text{CH}_3\\text{COOH}$)?',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'Acid strength order: $\\text{FCH}_2\\text{COOH} > \\text{ClCH}_2\\text{COOH} > \\text{HCOOH} > \\text{CH}_3\\text{COOH}$. All $3$ others are stronger than acetic acid.',
  },
  {
    id: 'CHE-ALD-M05',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Wolff–Kishner reduction ($\\text{NH}_2\\text{NH}_2$, $\\text{KOH}$ in ethylene glycol, $\\Delta$) converts a carbonyl group $>\\text{C}=\\text{O}$ into:',
    options: ['$-\\text{CH}_2-$', '$-\\text{CH(OH)}-$', '$-\\text{COOH}$', '$-\\text{CH}=\\text{NH}$'],
    correctAnswer: 0,
    solution:
      'Wolff–Kishner reduces aldehydes and ketones completely to methylene ($-\\text{CH}_2-$) hydrocarbons under basic conditions.',
  },
  {
    id: 'CHE-ALD-M06',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which reaction converts a carboxylic acid with an $\\alpha$-hydrogen into an $\\alpha$-halo carboxylic acid using $\\text{X}_2 / \\text{red P}$?',
    options: [
      'Hell–Volhard–Zelinsky (HVZ) reaction',
      'Stephen reduction',
      'Etard reaction',
      'Perkin reaction',
    ],
    correctAnswer: 0,
    solution:
      'The HVZ reaction uses $\\text{Br}_2$ or $\\text{Cl}_2$ with catalytic red phosphorus to brominate/chlorinate at the $\\alpha$-carbon of carboxylic acids.',
  },
  {
    id: 'CHE-ALD-M07',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'How many moles of $\\text{NaHCO}_3$ react with $1\\text{ mol}$ of salicylic acid ($o$-hydroxybenzoic acid) to evolve $\\text{CO}_2$ gas?',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      'Only the $-\\text{COOH}$ group is acidic enough to decompose $\\text{NaHCO}_3$ (phenolic $-\\text{OH}$ does not), liberating $1\\text{ mol}$ $\\text{CO}_2$.',
  },
  {
    id: 'CHE-ALD-M08',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the reactivity order towards nucleophilic addition of $\\text{HCN}$?',
    options: [
      '$\\text{HCHO} > \\text{CH}_3\\text{CHO} > \\text{CH}_3\\text{COCH}_3$',
      '$\\text{CH}_3\\text{COCH}_3 > \\text{CH}_3\\text{CHO} > \\text{HCHO}$',
      '$\\text{CH}_3\\text{CHO} > \\text{HCHO} > \\text{CH}_3\\text{COCH}_3$',
      'All react at identical rates',
    ],
    correctAnswer: 0,
    solution:
      'Both steric hindrance and $+I$ electron donation from alkyl groups reduce electrophilicity of the carbonyl carbon: $\\text{HCHO} > \\text{CH}_3\\text{CHO} > \\text{CH}_3\\text{COCH}_3$.',
  },
  {
    id: 'CHE-ALD-M09',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'NTA Abhyas Style',
    question:
      'Which reagent oxidises toluene ($\\text{C}_6\\text{H}_5\\text{CH}_3$) directly to benzaldehyde ($\\text{C}_6\\text{H}_5\\text{CHO}$) via the Etard reaction?',
    options: [
      '$\\text{CrO}_2\\text{Cl}_2$ in $\\text{CS}_2$, followed by $\\text{H}_3\\text{O}^+$',
      'Hot alkaline $\\text{KMnO}_4$',
      '$\\text{K}_2\\text{Cr}_2\\text{O}_7 / \\text{H}_2\\text{SO}_4$',
      '$\\text{NaBH}_4$',
    ],
    correctAnswer: 0,
    solution:
      'Chromyl chloride ($\\text{CrO}_2\\text{Cl}_2$) forms a brown chromium complex with toluene that hydrolyses cleanly to benzaldehyde.',
  },
  {
    id: 'CHE-ALD-M10',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which compound does NOT give a positive Fehling’s test?',
    options: ['Benzaldehyde', 'Acetaldehyde', 'Propanal', 'Glucose'],
    correctAnswer: 0,
    solution:
      'Aromatic aldehydes like benzaldehyde lack $\\alpha$-H and are too weak as reducing agents to reduce Fehling’s solution (though they reduce Tollens’ reagent).',
  },
  {
    id: 'CHE-ALD-A01',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'MS Chouhan Style',
    question:
      'How many distinct structural $\\alpha,\\beta$-unsaturated carbonyl products are formed when a mixture of ethanal and propanal is heated with dilute $\\text{NaOH}$?',
    correctAnswer: 4,
    tolerance: 0,
    solution:
      'Two self-aldol and two cross-aldol condensations yield $4$ distinct structural enals: but-$2$-enal, $2$-methylpent-$2$-enal, pent-$2$-enal, and $2$-methylbut-$2$-enal.',
  },
  {
    id: 'CHE-ALD-A02',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'MS Chouhan Style',
    question:
      'When $3$-oxobutanoic acid ($\\text{CH}_3\\text{COCH}_2\\text{COOH}$) is gently heated, what is the major organic product?',
    options: ['Acetone ($\\text{CH}_3\\text{COCH}_3$) + $\\text{CO}_2$', 'Butan-$2$-one', 'Acetic acid', 'Acetic anhydride'],
    correctAnswer: 0,
    solution:
      '$\\beta$-keto acids readily undergo thermal decarboxylation via a cyclic $6$-membered transition state to yield an enol that tautomerises to acetone.',
  },
  {
    id: 'CHE-ALD-A03',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In a crossed Cannizzaro reaction between formaldehyde ($\\text{HCHO}$) and benzaldehyde ($\\text{PhCHO}$) with concentrated $\\text{NaOH}$, which statements are correct?',
    options: [
      '$\\text{HCHO}$ is preferentially oxidised to formate ion ($\\text{HCOO}^-$)',
      '$\\text{PhCHO}$ is preferentially reduced to benzyl alcohol ($\\text{PhCH}_2\\text{OH}$)',
      '$\\text{OH}^-$ attacks the more electrophilic carbonyl of $\\text{HCHO}$ faster',
      'Sodium benzoate is the major oxidised product',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      '$\\text{HCHO}$ is much more electrophilic than $\\text{PhCHO}$, so $\\text{OH}^-$ attacks $\\text{HCHO}$ to form the hydride donor, reducing $\\text{PhCHO}$ to $\\text{PhCH}_2\\text{OH}$ while $\\text{HCHO}$ becomes $\\text{HCOONa}$.',
  },
  {
    id: 'CHE-ALD-A04',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'How many total cyclic intramolecular aldol condensation products (structural) are formed when heptane-$2,6$-dione is heated with dilute $\\text{NaOH}$? (Hint: $6$-membered ring vs $4$-membered ring; count only the thermodynamically favoured unstrained $5$- or $6$-membered enone products)',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      'Heptane-$2,6$-dione is symmetric: enolate at C-1 attacks C-6 to form $3$-methylcyclohex-$2$-enone ($6$-membered ring). Attack from C-3 would form a strained $4$-membered ring. Thus $1$ major cyclic enone forms.',
  },
  {
    id: 'CHE-ALD-A05',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'MS Chouhan Style',
    question:
      'Which reagent reduces an acid-sensitive ketal-protected ester? Specifically, how do you convert $\\text{CH}_3\\text{COCH}_2\\text{CH}_2\\text{COOC}_2\\text{H}_5$ selectively to $\\text{CH}_3\\text{CH(OH)CH}_2\\text{CH}_2\\text{COOC}_2\\text{H}_5$?',
    options: [
      '$\\text{NaBH}_4$ in ethanol',
      '$\\text{LiAlH}_4$ in dry ether',
      '$\\text{Zn-Hg} / \\text{HCl}$',
      'DIBAL-H at $-78^\\circ\\text{C}$',
    ],
    correctAnswer: 0,
    solution:
      '$\\text{NaBH}_4$ is a mild chemoselective hydride donor that reduces ketones/aldehydes cleanly while leaving esters untouched.',
  },
  {
    id: 'CHE-ALD-A06',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'When $1\\text{ mol}$ of benzil ($\\text{Ph}-\\text{CO}-\\text{CO}-\\text{Ph}$) reacts with $\\text{NaOH}$ followed by $\\text{H}^+$ (benzilic acid rearrangement), how many phenyl rings are attached to the carbinol carbon in the product?',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      '1,2-phenyl shift produces benzilic acid, $\\text{Ph}_2\\text{C(OH)COOH}$, which has $2$ phenyl rings on the $-\\text{C(OH)}-$ carbon.',
  },
  {
    id: 'CHE-ALD-A07',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'MS Chouhan Style',
    question:
      'Chloral ($\\text{CCl}_3\\text{CHO}$) forms a remarkably stable hydrate $\\text{CCl}_3\\text{CH(OH)}_2$ in water primarily due to:',
    options: [
      'Strong $-I$ effect of $-\\text{CCl}_3$ and intramolecular hydrogen bonding between $-\\text{OH}$ and $\\text{Cl}$',
      'Resonance stabilisation of chloral hydrate',
      'Steric relief on forming $sp^2$ carbon',
      'Low polarity of the $\\text{C}=\\text{O}$ bond',
    ],
    correctAnswer: 0,
    solution:
      'The electron-withdrawing $-\\text{CCl}_3$ destabilises the $\\text{C}=\\text{O}$ dipole and strongly stabilises the tetrahedral hydrate, reinforced by intramolecular $\\text{O}-\\text{H}\\cdots\\text{Cl}$ H-bonds.',
  },
  {
    id: 'CHE-ALD-A08',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which of the following compounds give a positive iodoform test ($\\text{I}_2 / \\text{NaOH}$)?',
    options: [
      'Butan-$2$-one',
      'Propan-$2$-ol',
      'Ethanol',
      'Pentan-$3$-one',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Methyl ketones ($\\text{CH}_3\\text{CO}-$) and alcohols oxidisable to $\\text{CH}_3\\text{CO}-$ or $\\text{CH}_3\\text{CHO}$ (butan-$2$-one, propan-$2$-ol, ethanol) give yellow $\\text{CHI}_3$; pentan-$3$-one does not.',
  },
  {
    id: 'CHE-ALD-A09',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In the Baeyer–Villiger oxidation of $2$-methylcyclohexanone with $\\text{mCPBA}$, oxygen inserts preferentially next to the more substituted carbon. How many total ring atoms (including the inserted oxygen) are in the resulting lactone ring?',
    correctAnswer: 7,
    tolerance: 0,
    solution:
      'Insertion of one oxygen atom expands the $6$-membered cyclic ketone into a $7$-membered lactone (caprolactone derivative).',
  },
  {
    id: 'CHE-ALD-A10',
    subject: 'Chemistry',
    chapter: 'Aldehydes, Ketones & Carboxylic Acids',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each named organic reaction in Column I with its starting material / product transformation in Column II.',
    matrixRows: [
      'A. Stephen reduction',
      'B. Gattermann–Koch reaction',
      'C. Perkin reaction',
      'D. Claisen condensation',
    ],
    matrixCols: [
      'p. $\\text{R}-\\text{CN} \\to \\text{R}-\\text{CHO}$',
      'q. Benzene $\\to$ Benzaldehyde',
      'r. $\\text{PhCHO} + (\\text{CH}_3\\text{CO})_2\\text{O} \\to$ Cinnamic acid',
      's. Ethyl acetate $\\to$ Ethyl acetoacetate',
    ],
    correctAnswer: {
      A: ['p'],
      B: ['q'],
      C: ['r'],
      D: ['s'],
    },
    solution:
      '- **A (Stephen)**: Nitrile $+\\ \\text{SnCl}_2/\\text{HCl} \\to$ aldehyde (**p**).\n- **B (Gattermann–Koch)**: Benzene $+\\ \\text{CO}, \\text{HCl}, \\text{AlCl}_3 \\to$ benzaldehyde (**q**).\n- **C (Perkin)**: Aromatic aldehyde + anhydride $\\to \\alpha,\\beta$-unsaturated acid (**r**).\n- **D (Claisen)**: Ester + alkoxide $\\to \\beta$-keto ester (**s**).',
  },

  // =========================================================================
  // CHAPTER 9: Amines & Biomolecules (10 Main + 10 Advanced)
  // =========================================================================
  {
    id: 'CHE-AMN-M01',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'What is the correct decreasing order of basic strength in aqueous solution among methyl-substituted amines?',
    options: [
      '$(\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$',
      '$(\\text{CH}_3)_3\\text{N} > (\\text{CH}_3)_2\\text{NH} > \\text{CH}_3\\text{NH}_2 > \\text{NH}_3$',
      '$\\text{CH}_3\\text{NH}_2 > (\\text{CH}_3)_2\\text{NH} > (\\text{CH}_3)_3\\text{N} > \\text{NH}_3$',
      '$(\\text{CH}_3)_2\\text{NH} > (\\text{CH}_3)_3\\text{N} > \\text{CH}_3\\text{NH}_2 > \\text{NH}_3$',
    ],
    correctAnswer: 0,
    solution:
      'Due to inductive, solvation, and steric effects in water, methylamines follow $2^\\circ > 1^\\circ > 3^\\circ > \\text{NH}_3$.',
  },
  {
    id: 'CHE-AMN-M02',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which amine gives a foul-smelling isocyanide (carbylamine test) when warmed with $\\text{CHCl}_3$ and alcoholic $\\text{KOH}$?',
    options: [
      'Aniline ($1^\\circ$ amine)',
      'Diethylamine ($2^\\circ$ amine)',
      'Triethylamine ($3^\\circ$ amine)',
      '$N$-methylaniline ($2^\\circ$ amine)',
    ],
    correctAnswer: 0,
    solution:
      'Only primary ($1^\\circ$) aliphatic and aromatic amines undergo the carbylamine reaction to produce offensive-smelling isocyanides.',
  },
  {
    id: 'CHE-AMN-M03',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In Gabriel phthalimide synthesis, which amine CANNOT be prepared?',
    options: ['Aniline', 'Methylamine', 'Benzylamine', 'Ethylamine'],
    correctAnswer: 0,
    solution:
      'Aryl halides like chlorobenzene do not undergo $S_N2$ nucleophilic substitution with potassium phthalimide, so aromatic primary amines (aniline) cannot be prepared.',
  },
  {
    id: 'CHE-AMN-M04',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Hinsberg’s reagent used to distinguish $1^\\circ$, $2^\\circ$, and $3^\\circ$ amines is:',
    options: [
      'Benzenesulfonyl chloride ($\\text{C}_6\\text{H}_5\\text{SO}_2\\text{Cl}$)',
      'Benzoyl chloride ($\\text{C}_6\\text{H}_5\\text{COCl}$)',
      '$p$-Toluenesulfonic acid',
      'Nitrous acid ($\\text{HNO}_2$)',
    ],
    correctAnswer: 0,
    solution:
      'Benzenesulfonyl chloride forms alkali-soluble sulfonamide with $1^\\circ$ amines, alkali-insoluble sulfonamide with $2^\\circ$ amines, and does not react with $3^\\circ$ amines.',
  },
  {
    id: 'CHE-AMN-M05',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'How many peptide bonds ($-\\text{CO}-\\text{NH}-$) link the amino acid residues in a single linear tetrapeptide?',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'A linear peptide of $n$ amino acids has $n - 1$ peptide linkages. For a tetrapeptide ($n=4$), there are $3$ peptide bonds.',
  },
  {
    id: 'CHE-AMN-M06',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which nitrogenous base is found in RNA but NOT in DNA?',
    options: ['Uracil', 'Thymine', 'Cytosine', 'Guanine'],
    correctAnswer: 0,
    solution:
      'RNA contains Adenine, Guanine, Cytosine, and Uracil (whereas DNA contains Thymine instead of Uracil).',
  },
  {
    id: 'CHE-AMN-M07',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Hofmann bromamide degradation of propanamide ($\\text{CH}_3\\text{CH}_2\\text{CONH}_2$) with $\\text{Br}_2 / \\text{NaOH}$ yields:',
    options: ['Ethylamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$)', 'Propylamine', 'Methylamine', 'Propanoic acid'],
    correctAnswer: 0,
    solution:
      'Hofmann bromamide degradation steps down the carbon chain by one carbon, converting $\\text{RCONH}_2$ to $\\text{RNH}_2$ (ethylamine).',
  },
  {
    id: 'CHE-AMN-M08',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'How many optically active stereoisomers (total D/L aldohexoses) exist for the open-chain structure of aldohexoses like glucose ($\\text{HOCH}_2(\\text{CHOH})_4\\text{CHO}$)?',
    correctAnswer: 16,
    tolerance: 0,
    solution:
      'Aldohexoses contain $4$ distinct chiral centres, yielding $2^4 = 16$ stereoisomers.',
  },
  {
    id: 'CHE-AMN-M09',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which of the following is the ONLY naturally occurring achiral (optically inactive) $\\alpha$-amino acid?',
    options: ['Glycine', 'Alanine', 'Valine', 'Serine'],
    correctAnswer: 0,
    solution:
      'Glycine ($\\text{H}_2\\text{N}-\\text{CH}_2-\\text{COOH}$) has two hydrogens on the $\\alpha$-carbon and is therefore achiral.',
  },
  {
    id: 'CHE-AMN-M10',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Coupling of benzenediazonium chloride with phenol in mildly alkaline medium ($\\text{pH } 9-10$) gives:',
    options: [
      '$p$-Hydroxyazobenzene (orange dye)',
      '$p$-Aminoazobenzene (yellow dye)',
      'Chlorobenzene',
      'Phenylhydrazine',
    ],
    correctAnswer: 0,
    solution:
      'Electrophilic diazo coupling with phenoxide ion occurs at the para position to form $p$-hydroxyazobenzene (orange azo dye).',
  },
  {
    id: 'CHE-AMN-A01',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which of the following carbohydrates are reducing sugars and exhibit mutarotation in aqueous solution?',
    options: ['$\\alpha$-D-Glucose', 'Maltose', 'Lactose', 'Sucrose'],
    correctAnswer: [0, 1, 2],
    solution:
      'Glucose, maltose, and lactose possess a free hemiacetal carbon enabling ring-opening and mutarotation; sucrose is non-reducing because both anomeric carbons are tied in the glycosidic bond.',
  },
  {
    id: 'CHE-AMN-A02',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'How many moles of acetic anhydride ($(\\text{CH}_3\\text{CO})_2\\text{O}$) are consumed by $1\\text{ mol}$ of D-glucose upon complete acetylation to glucose pentaacetate?',
    correctAnswer: 5,
    tolerance: 0,
    solution:
      'D-Glucose has $5$ hydroxyl ($-\\text{OH}$) groups, consuming $5\\text{ mol}$ of acetic anhydride to confirm the presence of five $-\\text{OH}$ groups.',
  },
  {
    id: 'CHE-AMN-A03',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'An $\\alpha$-amino acid has $\\text{p}K_{a1} = 2.34$ ($-\\text{COOH}$) and $\\text{p}K_{a2} = 9.60$ ($-\\text{NH}_3^+$). What is its isoelectric point ($\\text{pI}$)?',
    options: ['$5.97$', '$7.26$', '$11.94$', '$4.80$'],
    correctAnswer: 0,
    solution:
      'For a neutral amino acid without an ionisable side chain, $\\text{pI} = \\frac{\\text{p}K_{a1} + \\text{p}K_{a2}}{2} = \\frac{2.34 + 9.60}{2} = 5.97$.',
  },
  {
    id: 'CHE-AMN-A04',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'MS Chouhan Style',
    question:
      'How many moles of $\\text{CH}_3\\text{I}$ are required to convert $1\\text{ mol}$ of ethylamine ($\\text{CH}_3\\text{CH}_2\\text{NH}_2$) into a quaternary ammonium iodide salt ($[\\text{CH}_3\\text{CH}_2\\text{N}(\\text{CH}_3)_3]^+\\text{I}^-$) in exhaustive methylation?',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      'Exhaustive methylation replaces two $\\text{N}-\\text{H}$ hydrogens and quaternises the nitrogen lone pair, consuming $3\\text{ mol}$ of $\\text{CH}_3\\text{I}$.',
  },
  {
    id: 'CHE-AMN-A05',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Upon direct nitration of aniline with $\\text{HNO}_3 / \\text{H}_2\\text{SO}_4$ at $288\\text{ K}$, a surprisingly large ($\\sim 47\\%$) yield of $m$-nitroaniline is obtained because:',
    options: [
      'In strongly acidic medium, aniline is protonated to the meta-directing anilinium ion ($-\\text{NH}_3^+$)',
      '$-\\text{NH}_2$ is inherently a meta-directing group',
      'Ortho and para positions undergo oxidation completely',
      'Nitration follows a free-radical pathway',
    ],
    correctAnswer: 0,
    solution:
      'Protonation forms $\\text{C}_6\\text{H}_5\\text{NH}_3^+$, where $-\\text{NH}_3^+$ is strongly deactivating and meta-directing. Protecting $-\\text{NH}_2$ by acetylation suppresses this.',
  },
  {
    id: 'CHE-AMN-A06',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which statements are correct regarding D-glucose and D-fructose?',
    options: [
      'Both form the exact same osazone (glucosazone) when treated with excess phenylhydrazine',
      'Both reduce Tollens’ reagent and Fehling’s solution',
      'D-Glucose and D-mannose are C-2 epimers',
      'D-Fructose exists in water exclusively as a $6$-membered pyranose ring',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      'Osazone formation involves C-1 and C-2, erasing stereochemical/functional differences between glucose, mannose, and fructose. Fructose forms both $5$-membered furanose and $6$-membered pyranose rings in water.',
  },
  {
    id: 'CHE-AMN-A07',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'MS Chouhan Style',
    question:
      'How many moles of phenylhydrazine ($\\text{PhNHNH}_2$) are consumed per mole of D-glucose to form glucosazone?',
    correctAnswer: 3,
    tolerance: 0,
    solution:
      '$1\\text{ mol}$ forms the hydrazone at C-1, $1\\text{ mol}$ oxidises C-2 $-\\text{CHOH}-$ to $-\\text{C}=\\text{O}$ (releasing aniline + $\\text{NH}_3$), and $1\\text{ mol}$ condenses at C-2: total $3\\text{ mol}$.',
  },
  {
    id: 'CHE-AMN-A08',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which reagent converts benzenediazonium chloride into fluorobenzene (Balz–Schiemann reaction)?',
    options: [
      '$\\text{HBF}_4$, followed by gentle heating ($\\Delta$)',
      '$\\text{CuF} / \\text{HF}$',
      '$\\text{NaF}$ in water at $0^\\circ\\text{C}$',
      '$\\text{BF}_3$ at room temperature',
    ],
    correctAnswer: 0,
    solution:
      '$\\text{ArN}_2^+\\text{Cl}^- + \\text{HBF}_4 \\to \\text{ArN}_2^+\\text{BF}_4^- \\xrightarrow{\\Delta} \\text{Ar}-\\text{F} + \\text{BF}_3 + \\text{N}_2$.',
  },
  {
    id: 'CHE-AMN-A09',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'MS Chouhan Style',
    question:
      'Why is $N,N$-dimethyl-o-toluidine ($2,N,N$-trimethylaniline) a significantly STRONGER base than $N,N$-dimethylaniline in aqueous solution?',
    options: [
      'Steric Inhibition of Resonance (SIR) twists the $-\\text{N(CH}_3)_2$ group out of the benzene plane, increasing lone-pair availability',
      'Ortho-effect makes aniline derivatives more acidic',
      'Intramolecular H-bonding stabilises the free amine',
      'The methyl group exerts a strong $-M$ effect',
    ],
    correctAnswer: 0,
    solution:
      'Bulky ortho methyl forces $-\\text{NMe}_2$ out of coplanarity with the ring (SIR), preventing lone-pair delocalisation into the benzene ring and boosting basicity.',
  },
  {
    id: 'CHE-AMN-A10',
    subject: 'Chemistry',
    chapter: 'Amines & Biomolecules',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each biomolecule / polymer / amine reagent in Column I with its key chemical property in Column II.',
    matrixRows: [
      'A. Sucrose',
      'B. Starch (Amylose)',
      'C. Cellulose',
      'D. $\\text{NaNO}_2 + \\text{HCl}$ ($0-5^\\circ\\text{C}$) + Aniline',
    ],
    matrixCols: [
      'p. Non-reducing disaccharide',
      'q. $\\alpha$-D-Glucose polymer ($C_1$-$C_4$ linkage)',
      'r. $\\beta$-D-Glucose polymer ($C_1$-$C_4$ linkage)',
      's. Forms stable diazonium salt',
    ],
    correctAnswer: {
      A: ['p'],
      B: ['q'],
      C: ['r'],
      D: ['s'],
    },
    solution:
      '- **A (Sucrose)**: Non-reducing (**p**).\n- **B (Amylose)**: $\\alpha$-D-glucose chain (**q**).\n- **C (Cellulose)**: $\\beta$-D-glucose chain (**r**).\n- **D (Diazotisation)**: Yields benzenediazonium chloride (**s**).',
  },

  // =========================================================================
  // CHAPTER 10: p-Block, d-f Block & Qualitative Analysis (10 Main + 10 Adv)
  // =========================================================================
  {
    id: 'CHE-INQ-M01',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'How many $\\text{P}-\\text{O}-\\text{P}$ bridges and $\\text{P}=\\text{O}$ bonds are present in cyclic trimetaphosphoric acid $(\\text{HPO}_3)_3$ respectively?',
    options: ['$3$ and $3$', '$3$ and $6$', '$6$ and $3$', '$2$ and $3$'],
    correctAnswer: 0,
    solution:
      'Cyclic $\\text{H}_3\\text{P}_3\\text{O}_9$ forms a 6-membered alternating ring with $3$ $\\text{P}-\\text{O}-\\text{P}$ bridges and $3$ $\\text{P}=\\text{O}$ bonds.',
  },
  {
    id: 'CHE-INQ-M02',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which noble gas compound does NOT exist / has never been isolated as a stable stoichiometric fluoride?',
    options: ['$\\text{NeF}_2$', '$\\text{XeF}_2$', '$\\text{XeF}_4$', '$\\text{KrF}_2$'],
    correctAnswer: 0,
    solution:
      'Neon has a very high first ionisation enthalpy ($2080\\text{ kJ/mol}$), so $\\text{NeF}_2$ does not form.',
  },
  {
    id: 'CHE-INQ-M03',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'What is the basicity (number of replaceable acidic protons) of hypophosphorous acid ($\\text{H}_3\\text{PO}_2$)?',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      '$\\text{H}_3\\text{PO}_2$ has structure $\\text{H}_2\\text{P}(=\\text{O})(\\text{OH})$: only $1$ $-\\text{OH}$ proton is ionisable, making it monobasic.',
  },
  {
    id: 'CHE-INQ-M04',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which reagent is used in qualitative analysis to confirm $\\text{NH}_4^+$ ion by forming a brown precipitate?',
    options: [
      'Nessler’s reagent ($\\text{K}_2[\\text{HgI}_4]$ in alkaline $\\text{KOH}$)',
      'Potassium ferrocyanide',
      'Dimethylglyoxime',
      'Barium chloride',
    ],
    correctAnswer: 0,
    solution:
      'Nessler’s reagent reacts with $\\text{NH}_4^+$ / $\\text{NH}_3$ to give a brown precipitate of iodide of Millon’s base.',
  },
  {
    id: 'CHE-INQ-M05',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Lanthanoid contraction explains why:',
    options: [
      '$\\text{Zr}$ ($4d$) and $\\text{Hf}$ ($5d$) have nearly identical atomic radii',
      '$\\text{La}^{3+}$ is smaller than $\\text{Lu}^{3+}$',
      '$\\text{Ce}^{4+}$ is a strong reducing agent',
      'All lanthanoids show $+6$ oxidation state',
    ],
    correctAnswer: 0,
    solution:
      'Poor shielding by $4f$ electrons causes steady contraction across the lanthanoid series, making post-lanthanoid $5d$ elements ($\\text{Hf}$) nearly identical in size to $4d$ ($\\text{Zr}$).',
  },
  {
    id: 'CHE-INQ-M06',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In Marshall’s acid (peroxodisulfuric acid, $\\text{H}_2\\text{S}_2\\text{O}_8$), what is the oxidation state of each sulfur atom?',
    correctAnswer: 6,
    tolerance: 0,
    solution:
      '$\\text{H}_2\\text{S}_2\\text{O}_8$ contains one $-\\text{O}-\\text{O}-$ peroxo linkage ($2\\text{ O}$ at $-1$ and $6\\text{ O}$ at $-2$): $2(+1) + 2x + 6(-2) + 2(-1) = 0 \\implies x = +6$.',
  },
  {
    id: 'CHE-INQ-M07',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'In the chromyl chloride test for $\\text{Cl}^-$ ions, heating a chloride salt with $\\text{K}_2\\text{Cr}_2\\text{O}_7$ and conc. $\\text{H}_2\\text{SO}_4$ produces red vapours of:',
    options: ['$\\text{CrO}_2\\text{Cl}_2$', '$\\text{CrCl}_3$', '$\\text{Cl}_2\\text{O}_7$', '$\\text{CrO}_5$'],
    correctAnswer: 0,
    solution:
      '$\\text{CrO}_2\\text{Cl}_2$ (chromyl chloride) is evolved as deep red vapours.',
  },
  {
    id: 'CHE-INQ-M08',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which $3d$ transition metal ion is colourless in aqueous solution?',
    options: ['$\\text{Zn}^{2+}$', '$\\text{Cu}^{2+}$', '$\\text{Ni}^{2+}$', '$\\text{Co}^{2+}$'],
    correctAnswer: 0,
    solution:
      '$\\text{Zn}^{2+}$ has a completely filled $3d^{10}$ subshell with no $d$-$d$ electronic transitions possible, making it colourless.',
  },
  {
    id: 'CHE-INQ-M09',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Main',
    type: 'NUMERICAL',
    sourceTag: 'NTA Abhyas Style',
    question:
      'How many $3$-centre-$2$-electron ($3c$-$2e$) banana bonds are present in one molecule of diborane ($\\text{B}_2\\text{H}_6$)?',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      '$\\text{B}_2\\text{H}_6$ has $4$ terminal $2c$-$2e$ $\\text{B}-\\text{H}$ bonds and $2$ bridging $3c$-$2e$ $\\text{B}-\\text{H}-\\text{B}$ bonds.',
  },
  {
    id: 'CHE-INQ-M10',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Main',
    type: 'SCQ',
    sourceTag: 'JEE Main PYQ Style',
    question:
      'Which halogen exhibits ONLY the $-1$ oxidation state in all its compounds?',
    options: ['Fluorine ($\\text{F}$)', 'Chlorine ($\\text{Cl}$)', 'Bromine ($\\text{Br}$)', 'Iodine ($\\text{I}$)'],
    correctAnswer: 0,
    solution:
      'Fluorine is the most electronegative element and lacks $d$-orbitals, exhibiting only $-1$ oxidation state in compounds.',
  },
  {
    id: 'CHE-INQ-A01',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In $a\\,\\text{MnO}_4^- + b\\,\\text{C}_2\\text{O}_4^{2-} + c\\,\\text{H}^+ \\to d\\,\\text{Mn}^{2+} + e\\,\\text{CO}_2 + f\\,\\text{H}_2\\text{O}$, find the smallest positive integer value of $(a + b)$.',
    correctAnswer: 7,
    tolerance: 0,
    solution:
      'Balanced equation: $2\\,\\text{MnO}_4^- + 5\\,\\text{C}_2\\text{O}_4^{2-} + 16\\,\\text{H}^+ \\to 2\\,\\text{Mn}^{2+} + 10\\,\\text{CO}_2 + 8\\,\\text{H}_2\\text{O}$. Thus $a + b = 2 + 5 = 7$.',
  },
  {
    id: 'CHE-INQ-A02',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which statements are correct regarding $\\text{K}_2\\text{Cr}_2\\text{O}_7$ and $\\text{KMnO}_4$?',
    options: [
      'In acidic medium, $\\text{Cr}_2\\text{O}_7^{2-}$ converts to yellow $\\text{CrO}_4^{2-}$ when $\\text{pH}$ is made alkaline',
      '$\\text{MnO}_4^-$ is intensely purple due to Ligand-to-Metal Charge Transfer (LMCT), despite $\\text{Mn(VII)}$ being $d^0$',
      'In $\\text{Cr}_2\\text{O}_7^{2-}$, all six terminal $\\text{Cr}-\\text{O}$ bond lengths are equal, while the two bridging $\\text{Cr}-\\text{O}$ bonds are longer',
      '$\\text{CrO}_5$ (blue butterfly peroxide) has $\\text{Cr}$ in $+10$ oxidation state',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      '$\\text{Cr}_2\\text{O}_7^{2-} + 2\\text{OH}^- \\rightleftharpoons 2\\text{CrO}_4^{2-} + \\text{H}_2\\text{O}$. Both $\\text{MnO}_4^-$ and $\\text{Cr}_2\\text{O}_7^{2-}$ owe their colour to LMCT. In $\\text{CrO}_5$, two peroxo linkages give $\\text{Cr}$ an oxidation state of $+6$.',
  },
  {
    id: 'CHE-INQ-A03',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'On passing $\\text{NH}_3(g)$ over heated $\\text{CuO}$ or heating ammonium dichromate $(\\text{NH}_4)_2\\text{Cr}_2\\text{O}_7$: how many moles of $\\text{N}_2$ gas are produced upon thermal decomposition of $2\\text{ mol}$ of $(\\text{NH}_4)_2\\text{Cr}_2\\text{O}_7$?',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      '$(\\text{NH}_4)_2\\text{Cr}_2\\text{O}_7 \\xrightarrow{\\Delta} \\text{N}_2 + \\text{Cr}_2\\text{O}_3 + 4\\text{H}_2\\text{O}$. Each mole yields $1\\text{ mol}$ $\\text{N}_2$, so $2\\text{ mol}$ yield $2\\text{ mol}$ $\\text{N}_2$.',
  },
  {
    id: 'CHE-INQ-A04',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Why does $\\text{Cu}^{2+}$ precipitate as $\\text{CuS}$ (Group II) in acidic $\\text{H}_2\\text{S}$ medium, whereas $\\text{Zn}^{2+}$ (Group IV) precipitates only in ammoniacal $\\text{H}_2\\text{S}$ medium?',
    options: [
      '$K_{sp}(\\text{CuS}) \\ll K_{sp}(\\text{ZnS})$, so low $[\\text{S}^{2-}]$ suppressed by $\\text{HCl}$ suffices for $\\text{CuS}$',
      '$\\text{ZnS}$ dissolves in $\\text{NH}_4\\text{OH}$',
      '$\\text{CuS}$ is soluble in dilute $\\text{HCl}$',
      '$\\text{HCl}$ increases $[\\text{S}^{2-}]$ via common-ion effect',
    ],
    correctAnswer: 0,
    solution:
      'Acidic $\\text{HCl}$ suppresses $\\text{H}_2\\text{S}$ ionisation via common-ion effect, keeping $[\\text{S}^{2-}]$ low enough to exceed only $K_{sp}(\\text{CuS})$ ($\\sim 10^{-36}$) without precipitating $\\text{ZnS}$ ($\\sim 10^{-24}$).',
  },
  {
    id: 'CHE-INQ-A05',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In the brown-ring test for nitrate ($\\text{NO}_3^-$), the brown ring complex formed is $[\\text{Fe(H}_2\\text{O)}_5(\\text{NO})]\\text{SO}_4$. What is the formal oxidation state of $\\text{Fe}$ in this complex (considering $\\text{NO}^+$ ligand)?',
    correctAnswer: 1,
    tolerance: 0,
    solution:
      'With $\\text{NO}$ coordinated as $\\text{NO}^+$ (nitrosonium), $x + 5(0) + (+1) = +2 \\implies x = +1$.',
  },
  {
    id: 'CHE-INQ-A06',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Disproportionation of $\\text{Cl}_2$ in cold dilute $\\text{NaOH}$ vs. hot concentrated $\\text{NaOH}$ produces which chlorine-containing anions respectively?',
    options: [
      '$\\text{Cl}^- + \\text{ClO}^-$ (cold); $\\text{Cl}^- + \\text{ClO}_3^-$ (hot)',
      '$\\text{Cl}^- + \\text{ClO}_3^-$ (cold); $\\text{Cl}^- + \\text{ClO}^-$ (hot)',
      '$\\text{ClO}^- + \\text{ClO}_2^-$ (cold); $\\text{Cl}^- + \\text{ClO}_4^-$ (hot)',
      'Only $\\text{Cl}^-$ in both',
    ],
    correctAnswer: 0,
    solution:
      'Cold dilute $\\text{NaOH}$ gives chloride + hypochlorite ($\\text{ClO}^-$); hot conc. $\\text{NaOH}$ disproportionates further to chloride + chlorate ($\\text{ClO}_3^-$).',
  },
  {
    id: 'CHE-INQ-A07',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Which statements regarding xenon fluorides and their hydrolysis are true?',
    options: [
      '$\\text{XeF}_2$ hydrolyses slowly in water to give $\\text{Xe}, \\text{HF},$ and $\\text{O}_2$',
      'Complete hydrolysis of $\\text{XeF}_6$ gives $\\text{XeO}_3$ (explosive solid) and $\\text{HF}$',
      '$\\text{XeF}_4$ acts as a fluoride ion donor with $\\text{PF}_5$ to form $[\\text{XeF}_3]^+[\\text{PF}_6]^-$',
      '$\\text{XeO}_3$ has a linear shape',
    ],
    correctAnswer: [0, 1, 2],
    solution:
      '$2\\text{XeF}_2 + 2\\text{H}_2\\text{O} \\to 2\\text{Xe} + 4\\text{HF} + \\text{O}_2$; $\\text{XeF}_6 + 3\\text{H}_2\\text{O} \\to \\text{XeO}_3 + 6\\text{HF}$; $\\text{XeF}_4 + \\text{PF}_5 \\to [\\text{XeF}_3]^+[\\text{PF}_6]^-$. $\\text{XeO}_3$ is trigonal pyramidal ($sp^3$), not linear.',
  },
  {
    id: 'CHE-INQ-A08',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'NUMERICAL',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'In solid $\\text{PCl}_5$, it exists as $[\\text{PCl}_4]^+[\\text{PCl}_6]^-$. What is the difference between the coordination numbers of phosphorus in the anion and the cation?',
    correctAnswer: 2,
    tolerance: 0,
    solution:
      '$[\\text{PCl}_6]^-$ has $\\text{CN} = 6$ (octahedral) and $[\\text{PCl}_4]^+$ has $\\text{CN} = 4$ (tetrahedral). Difference $= 6 - 4 = 2$.',
  },
  {
    id: 'CHE-INQ-A09',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'SCQ',
    sourceTag: 'JEE Advanced PYQ Style',
    question:
      'Borax ($\\text{Na}_2\\text{B}_4\\text{O}_7\\cdot 10\\text{H}_2\\text{O}$) actually contains the tetranuclear unit $[\\text{B}_4\\text{O}_5(\\text{OH})_4]^{2-}$. How many boron atoms in this ion are $sp^2$ and $sp^3$ hybridised respectively?',
    options: ['$2\\ sp^2$ and $2\\ sp^3$', '$4\\ sp^2$ and $0\\ sp^3$', '$0\\ sp^2$ and $4\\ sp^3$', '$3\\ sp^2$ and $1\\ sp^3$'],
    correctAnswer: 0,
    solution:
      'In $[\\text{B}_4\\text{O}_5(\\text{OH})_4]^{2-}$, two borons are $3$-coordinated ($sp^2$ planar) and two borons are $4$-coordinated ($sp^3$ tetrahedral).',
  },
  {
    id: 'CHE-INQ-A10',
    subject: 'Chemistry',
    chapter: 'p-Block, d-f Block & Qualitative Analysis',
    classLevel: '12',
    examLevel: 'Advanced',
    type: 'MATRIX',
    sourceTag: 'JEE Advanced Matrix Match',
    question:
      'Match each cation in qualitative inorganic analysis (Column I) with its characteristic precipitate / colour test (Column II).',
    matrixRows: [
      'A. $\\text{Ni}^{2+}$ + DMG / $\\text{NH}_4\\text{OH}$',
      'B. $\\text{Fe}^{3+}$ + $\\text{K}_4[\\text{Fe(CN)}_6]$',
      'C. $\\text{Cu}^{2+}$ + $\\text{K}_4[\\text{Fe(CN)}_6]$',
      'D. $\\text{Pb}^{2+}$ + $\\text{K}_2\\text{CrO}_4$',
    ],
    matrixCols: [
      'p. Rosy-red precipitate',
      'q. Prussian blue precipitate',
      'r. Chocolate-brown precipitate',
      's. Yellow precipitate',
    ],
    correctAnswer: {
      A: ['p'],
      B: ['q'],
      C: ['r'],
      D: ['s'],
    },
    solution:
      '- **A**: $[\\text{Ni(DMG)}_2]$ rosy-red (**p**).\n- **B**: $\\text{Fe}_4[\\text{Fe(CN)}_6]_3$ Prussian blue (**q**).\n- **C**: $\\text{Cu}_2[\\text{Fe(CN)}_6]$ chocolate-brown (**r**).\n- **D**: $\\text{PbCrO}_4$ yellow (**s**).',
  },
];

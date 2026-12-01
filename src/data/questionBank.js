/**
 * ============================================================================
 * JEE MAIN & JEE ADVANCED — MASTER QUESTION BANK INDEX
 * ============================================================================
 *
 * Modularized across three subject files for fast, clean editing:
 *   - ./physicsQuestions.js   (200 questions: 10 chapters × 20 each)
 *   - ./chemistryQuestions.js (200 questions: 10 chapters × 20 each)
 *   - ./mathQuestions.js      (200 questions: 10 chapters × 20 each)
 *
 * HOW TO ADD OR EDIT QUESTIONS:
 * Open the subject file you want to modify and add an object matching:
 * {
 *   id: 'PHY-KIN-M11',
 *   subject: 'Physics',
 *   chapter: 'Kinematics & Laws of Motion',
 *   classLevel: '11',
 *   examLevel: 'Main', // 'Main' | 'Advanced'
 *   type: 'SCQ',       // 'SCQ' | 'MCQ' | 'NUMERICAL' | 'MATRIX'
 *   sourceTag: 'JEE Main PYQ Style',
 *   question: '...',
 *   options: ['...', '...', '...', '...'],
 *   correctAnswer: 0,
 *   solution: '...'
 * }
 * Or paste JSON batches directly in the UI under Question Bank -> Bulk Import!
 * ============================================================================
 */

import { PHYSICS_QUESTIONS } from './physicsQuestions.js';
import { CHEMISTRY_QUESTIONS } from './chemistryQuestions.js';
import { MATH_QUESTIONS } from './mathQuestions.js';

export const SUBJECTS = ['Physics', 'Chemistry', 'Mathematics'];

export const CHAPTER_CATALOG = {
  Physics: [
    { name: 'Kinematics & Laws of Motion', classLevel: '11' },
    { name: 'Work, Energy & Rotational Dynamics', classLevel: '11' },
    { name: 'Gravitation, Fluids & SHM', classLevel: '11' },
    { name: 'Thermodynamics & Kinetic Theory', classLevel: '11' },
    { name: 'Electrostatics & Capacitance', classLevel: '12' },
    { name: 'Current Electricity', classLevel: '12' },
    { name: 'Magnetism & Electromagnetic Induction', classLevel: '12' },
    { name: 'Optics (Ray & Wave)', classLevel: '12' },
    { name: 'Modern Physics & Nuclear', classLevel: '12' },
    { name: 'Alternating Current & EM Waves', classLevel: '12' },
  ],
  Chemistry: [
    { name: 'Mole Concept & Atomic Structure', classLevel: '11' },
    { name: 'Chemical Thermodynamics & Equilibrium', classLevel: '11' },
    { name: 'Chemical Bonding & Coordination Compounds', classLevel: '12' },
    { name: 'Electrochemistry & Chemical Kinetics', classLevel: '12' },
    { name: 'Solutions & Surface / Solid State', classLevel: '12' },
    { name: 'GOC & Hydrocarbons', classLevel: '11' },
    { name: 'Haloalkanes, Alcohols & Ethers', classLevel: '12' },
    { name: 'Aldehydes, Ketones & Carboxylic Acids', classLevel: '12' },
    { name: 'Amines & Biomolecules', classLevel: '12' },
    { name: 'p-Block, d-f Block & Qualitative Analysis', classLevel: '12' },
  ],
  Mathematics: [
    { name: 'Quadratic Equations & Complex Numbers', classLevel: '11' },
    { name: 'Sequences, Series & Binomial Theorem', classLevel: '11' },
    { name: 'Permutations, Combinations & Probability', classLevel: '11' },
    { name: 'Matrices & Determinants', classLevel: '12' },
    { name: 'Trigonometry, Straight Lines & Circles', classLevel: '11' },
    { name: 'Conic Sections', classLevel: '11' },
    { name: 'Limits, Continuity & Differentiability', classLevel: '12' },
    { name: 'Applications of Derivatives', classLevel: '12' },
    { name: 'Definite & Indefinite Integration', classLevel: '12' },
    { name: 'Differential Equations, Vectors & 3D', classLevel: '12' },
  ],
};

export { PHYSICS_QUESTIONS, CHEMISTRY_QUESTIONS, MATH_QUESTIONS };

export const QUESTION_BANK = [
  ...PHYSICS_QUESTIONS,
  ...CHEMISTRY_QUESTIONS,
  ...MATH_QUESTIONS,
];

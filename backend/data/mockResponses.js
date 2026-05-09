const mockData = {
  // ─── MATHEMATICS ──────────────────────────────────────────────
  mathematics: {
    default: {
      explanation: `Mathematics is the science of numbers, shapes, quantities, and patterns. It helps us solve real-world problems using logic and structured thinking. Every branch of maths — whether algebra, geometry, or arithmetic — builds on core ideas that make complex problems manageable.\n\nFor example, when you calculate how much paint is needed for a wall, you use area. When splitting a bill equally, you use division. Maths is everywhere!`,
      keyPoints: [
        "Numbers are the building blocks of all mathematics",
        "Algebra uses letters (variables) to represent unknown values",
        "Geometry deals with shapes, sizes, and spatial relationships",
        "Fractions represent parts of a whole",
        "The order of operations: BODMAS/PEMDAS must always be followed",
        "Every equation maintains balance — what you do to one side, do to the other",
      ],
      quiz: [
        { question: "What does BODMAS stand for?", answer: "Brackets, Orders (powers), Division, Multiplication, Addition, Subtraction — it defines the order of operations in maths." },
        { question: "If x + 5 = 12, what is x?", answer: "x = 7. Subtract 5 from both sides: x = 12 − 5 = 7." },
        { question: "What is the area formula for a rectangle?", answer: "Area = Length × Width (or A = l × b)" },
        { question: "What is a prime number?", answer: "A number greater than 1 that has no factors other than 1 and itself. Examples: 2, 3, 5, 7, 11, 13..." },
      ],
      memoryTips: [
        "🧮 BODMAS — 'Big Orange Dogs Make Awful Smells' to remember the order",
        "📐 Area of rectangle = L × W (Length times Width)",
        "🔢 Prime numbers: start from 2 and go — 2, 3, 5, 7, 11, 13, 17, 19...",
        "⚖️ Equations are like weighing scales — always keep both sides equal",
        "✏️ Tip: Draw a diagram for geometry problems — it makes them 10× easier!",
      ],
    },
    pythagoras: {
      explanation: `The Pythagorean Theorem is one of the most famous results in all of mathematics, named after the ancient Greek mathematician Pythagoras. It applies to right-angled triangles.\n\nIn any right-angled triangle, the square of the longest side (called the hypotenuse) is equal to the sum of the squares of the other two sides.\n\nFormula: a² + b² = c²\nWhere 'c' is the hypotenuse (the side opposite the right angle), and 'a' and 'b' are the other two sides.\n\nExample: If a = 3 and b = 4, then c² = 9 + 16 = 25, so c = 5.`,
      keyPoints: [
        "Applies ONLY to right-angled triangles",
        "The hypotenuse is always the longest side (opposite the 90° angle)",
        "Formula: a² + b² = c²",
        "Pythagorean triplets: (3,4,5), (5,12,13), (8,15,17) are common sets",
        "Used to find unknown side lengths in construction, navigation, and physics",
        "Can be reversed: if a²+b²=c², the triangle IS right-angled",
      ],
      quiz: [
        { question: "State the Pythagorean Theorem formula.", answer: "a² + b² = c², where c is the hypotenuse of a right-angled triangle." },
        { question: "A right triangle has sides 6 cm and 8 cm. What is the hypotenuse?", answer: "c² = 6² + 8² = 36 + 64 = 100 → c = 10 cm" },
        { question: "What is a Pythagorean triplet?", answer: "Three positive integers a, b, c that satisfy a²+b²=c². Example: 3, 4, 5." },
        { question: "Can the Pythagorean theorem be used for all triangles?", answer: "No! It only applies to right-angled triangles (triangles with a 90° angle)." },
      ],
      memoryTips: [
        "📐 Remember: a² + b² = c² (the two short sides squared = hypotenuse squared)",
        "🔢 Classic triplets to memorize: 3-4-5, 5-12-13, 8-15-17",
        "🏗️ Think of it as a ramp: the slant (hypotenuse) is always longer than either base or height",
        "✅ Quick check: always identify which side is the hypotenuse first (it's opposite the right angle)",
      ],
    },
  },

  // ─── SCIENCE ──────────────────────────────────────────────────
  science: {
    default: {
      explanation: `Science is the systematic study of the natural world through observation, experimentation, and evidence. It is divided into three core branches for school students: Physics (forces, energy, motion), Chemistry (matter and reactions), and Biology (living organisms).\n\nScience uses a method called the Scientific Method: Observe → Question → Hypothesis → Experiment → Analyze → Conclude. This structured approach ensures that findings are reliable and repeatable.`,
      keyPoints: [
        "Science is based on evidence, not assumptions",
        "Physics explains motion, electricity, sound, and light",
        "Chemistry studies atoms, molecules, and chemical reactions",
        "Biology covers cells, organisms, ecosystems, and genetics",
        "The Scientific Method is universal — used by all scientists worldwide",
        "SI units (meters, kilograms, seconds) are used for measurement",
      ],
      quiz: [
        { question: "What are the three main branches of science taught in school?", answer: "Physics, Chemistry, and Biology" },
        { question: "What is the Scientific Method?", answer: "Observe → Question → Hypothesis → Experiment → Analyze → Conclude" },
        { question: "What is the SI unit of force?", answer: "Newton (N)" },
        { question: "What does DNA stand for?", answer: "Deoxyribonucleic Acid — it carries genetic information in living organisms." },
      ],
      memoryTips: [
        "🔬 PCB = Physics, Chemistry, Biology — the three pillars of school science",
        "⚗️ Scientific Method: 'Odd Questions Help Everyone And Collaborate' (O-Q-H-E-A-C)",
        "⚡ F = ma (Force = mass × acceleration) — Newton's second law",
        "🧬 DNA is a double helix — imagine a twisted ladder storing your body's blueprint",
      ],
    },
    photosynthesis: {
      explanation: `Photosynthesis is the process by which green plants (and some other organisms) convert sunlight, water, and carbon dioxide into food (glucose) and oxygen. It is essentially how plants make their own food.\n\nThis process happens mainly in the leaves, specifically inside structures called chloroplasts, which contain the green pigment chlorophyll. Chlorophyll is responsible for absorbing light energy.\n\nThe balanced chemical equation:\n6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂\n\n(Carbon dioxide + Water + Sunlight → Glucose + Oxygen)\n\nPhotosynthesis has two stages:\n1. Light reactions (in thylakoid membranes) — capture light energy\n2. Calvin Cycle / Dark reactions (in stroma) — produce glucose`,
      keyPoints: [
        "Occurs in chloroplasts, specifically using chlorophyll",
        "Inputs: Carbon dioxide (CO₂), Water (H₂O), Sunlight",
        "Outputs: Glucose (C₆H₁₂O₆) and Oxygen (O₂)",
        "Equation: 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂",
        "Two stages: Light reactions and the Calvin Cycle",
        "Photosynthesis is the basis of all food chains on Earth",
      ],
      quiz: [
        { question: "What are the raw materials for photosynthesis?", answer: "Carbon dioxide (CO₂), Water (H₂O), and Sunlight (light energy)" },
        { question: "Where in the cell does photosynthesis occur?", answer: "In the chloroplasts, which contain the pigment chlorophyll" },
        { question: "Write the equation for photosynthesis.", answer: "6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂" },
        { question: "What is the role of chlorophyll?", answer: "Chlorophyll is the green pigment that absorbs light energy to drive photosynthesis." },
        { question: "What gas is released as a by-product of photosynthesis?", answer: "Oxygen (O₂)" },
      ],
      memoryTips: [
        "🌿 'CO₂ + H₂O + Light = Sugar + O₂' — Plants eat sunlight!",
        "☀️ Think: SUN + WATER + AIR → FOOD + FRESH AIR",
        "🌱 Chloro = green, phyll = leaf — chlorophyll is the green stuff in leaves",
        "📝 Mnemonic for equation: 'Six Cows + Six Horses + Light = One Big Sugar + Six Oxygens'",
        "🔄 Light reactions happen in DAY, Calvin cycle can happen anytime",
      ],
    },
    newton: {
      explanation: `Sir Isaac Newton formulated three fundamental laws of motion in 1687, which form the foundation of classical mechanics.\n\n**First Law (Law of Inertia):** An object at rest stays at rest, and an object in motion stays in motion at the same speed and direction, unless acted upon by an external force.\n\n**Second Law (F = ma):** The force acting on an object equals its mass multiplied by its acceleration. More force → more acceleration. More mass → less acceleration for the same force.\n\n**Third Law (Action-Reaction):** For every action, there is an equal and opposite reaction. When you push a wall, the wall pushes back on you with the same force.`,
      keyPoints: [
        "First Law: Objects resist change in motion (inertia)",
        "Second Law: F = ma (Force = Mass × Acceleration)",
        "Third Law: Every action has an equal and opposite reaction",
        "Inertia depends on mass — heavier objects resist change more",
        "Unit of force: Newton (N); 1 N = 1 kg·m/s²",
        "Third law explains rocket propulsion and swimming",
      ],
      quiz: [
        { question: "State Newton's First Law of Motion.", answer: "An object at rest remains at rest and an object in motion continues in motion at constant velocity unless an unbalanced external force acts on it." },
        { question: "What is the formula from Newton's Second Law?", answer: "F = ma (Force = Mass × Acceleration)" },
        { question: "A 5 kg object accelerates at 3 m/s². What is the force?", answer: "F = 5 × 3 = 15 Newtons" },
        { question: "Give an example of Newton's Third Law.", answer: "A rocket expels gas downward (action) and the rocket moves upward (reaction). Or: you push a wall, the wall pushes you back." },
      ],
      memoryTips: [
        "1️⃣ First Law = Lazy Law — objects are lazy and don't want to change!",
        "2️⃣ Second Law = F = ma — 'Frying Makes Ants' (F·M·A)",
        "3️⃣ Third Law = Mirror Law — every push gets a push back",
        "🚀 Rocket works because of the 3rd law — exhaust goes down, rocket goes up",
        "⚖️ Unit: 1 Newton = force needed to accelerate 1 kg at 1 m/s²",
      ],
    },
  },

  // ─── HISTORY ──────────────────────────────────────────────────
  history: {
    default: {
      explanation: `History is the study of past events, people, civilizations, and how they shaped the present world. For Indian students, history encompasses ancient civilizations (Indus Valley, Vedic period), medieval kingdoms (Mughals, Marathas), and the modern independence struggle.\n\nStudying history helps us understand patterns — why wars happen, how cultures evolve, and how ordinary people changed the course of events. It also builds critical thinking by analyzing cause and effect across centuries.`,
      keyPoints: [
        "History is divided into: Ancient, Medieval, and Modern periods",
        "Primary sources (diaries, inscriptions) vs Secondary sources (textbooks, biographies)",
        "The Indus Valley Civilization (3300–1300 BCE) was India's earliest urban culture",
        "The Mughal Empire (1526–1857) shaped much of North India's culture and architecture",
        "India's independence movement (1857–1947) was led by the Indian National Congress",
        "Mahatma Gandhi championed non-violent civil disobedience (Satyagraha)",
      ],
      quiz: [
        { question: "When did India gain independence?", answer: "August 15, 1947, from British colonial rule." },
        { question: "What was the Indus Valley Civilization known for?", answer: "Advanced urban planning, drainage systems, standardized weights, and script (yet to be deciphered)." },
        { question: "Who founded the Mughal Empire in India?", answer: "Babur, after the First Battle of Panipat in 1526." },
        { question: "What is Satyagraha?", answer: "Mahatma Gandhi's philosophy of non-violent resistance or truth-force used against British rule." },
      ],
      memoryTips: [
        "📅 1857 = First War of Independence (Sepoy Mutiny)",
        "📅 1885 = Indian National Congress founded",
        "📅 1947 = Independence (15 August)",
        "👑 Mughal order: Babur → Humayun → Akbar → Jahangir → Shah Jahan → Aurangzeb",
        "🕊️ Gandhi's tools: Salt March (1930), Non-Cooperation, Civil Disobedience",
      ],
    },
  },

  // ─── ENGLISH ──────────────────────────────────────────────────
  english: {
    default: {
      explanation: `English language arts for students covers four key skills: Reading, Writing, Speaking, and Listening. At the school level, the focus is on grammar (parts of speech, tenses, punctuation), comprehension (understanding passages deeply), composition (writing essays, letters, stories), and literature (poems, plays, prose).\n\nStrong English skills open doors to better academic performance across all subjects, since most textbooks, exams, and communication in higher education are in English.`,
      keyPoints: [
        "8 Parts of Speech: Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, Interjection",
        "12 Tenses cover past, present, and future with simple, continuous, perfect forms",
        "Comprehension: Read actively — identify main idea, theme, and author's tone",
        "Essay structure: Introduction → Body Paragraphs → Conclusion",
        "Active vs Passive voice changes the subject-verb relationship",
        "Punctuation guides the reader — commas, periods, question marks, colons, semicolons",
      ],
      quiz: [
        { question: "What are the 8 parts of speech?", answer: "Noun, Pronoun, Verb, Adjective, Adverb, Preposition, Conjunction, Interjection" },
        { question: "Convert to passive voice: 'She wrote the letter.'", answer: "'The letter was written by her.'" },
        { question: "What is a metaphor? Give an example.", answer: "A direct comparison without using 'like' or 'as'. Example: 'Life is a rollercoaster.'" },
        { question: "What is the difference between a phrase and a clause?", answer: "A phrase has no subject+verb combo (e.g., 'in the park'). A clause has a subject and verb (e.g., 'she runs in the park')." },
      ],
      memoryTips: [
        "📝 FANBOYS for conjunctions: For, And, Nor, But, Or, Yet, So",
        "🔠 Parts of speech: 'Never Visit Paris Without Absolutely Proper Clothing In January' (Noun, Verb, Pronoun, Without=Preposition, Adj, Prep, Conj, Interjection)",
        "✍️ Essay = Burger: Bun (intro) + Patty (body) + Bun (conclusion)",
        "🔄 Active→Passive: Object becomes Subject + 'was/were' + past participle + 'by' + original subject",
      ],
    },
  },

  // ─── GEOGRAPHY ────────────────────────────────────────────────
  geography: {
    default: {
      explanation: `Geography is the study of Earth's landscapes, environments, and the relationship between people and their environments. It is divided into Physical Geography (landforms, climate, rivers, oceans) and Human Geography (population, agriculture, cities, trade).\n\nFor Indian students, geography includes understanding India's physical features (Himalayas, Deccan Plateau, Indo-Gangetic Plain), monsoons, agricultural patterns, and global geographical phenomena.`,
      keyPoints: [
        "India has 4 major physical divisions: Mountains, Plains, Plateau, Coastal Plains & Islands",
        "The Himalayas are fold mountains — formed by tectonic plate collision",
        "The monsoon (June–September) brings 80% of India's annual rainfall",
        "The Indo-Gangetic Plain is India's most fertile agricultural region",
        "Latitude and longitude form the grid system for locating places on Earth",
        "Tropics of Cancer (23.5°N) and Capricorn (23.5°S) define the tropical zone",
      ],
      quiz: [
        { question: "What latitude does the Tropic of Cancer pass through India?", answer: "23.5°N — it passes through states like Gujarat, Rajasthan, MP, Jharkhand, West Bengal, etc." },
        { question: "What causes the Indian Monsoon?", answer: "Differential heating of land and sea creates low pressure over India, drawing moisture-laden winds from the Indian Ocean." },
        { question: "What are the three ranges of the Himalayas?", answer: "1. Himadri (Greater Himalayas), 2. Himachal (Lesser Himalayas), 3. Shiwaliks (Outer Himalayas)" },
        { question: "What is the difference between latitude and longitude?", answer: "Latitude: horizontal lines measuring distance N/S of equator (0°–90°). Longitude: vertical lines measuring distance E/W of Prime Meridian (0°–180°)." },
      ],
      memoryTips: [
        "🏔️ Himalayas: 'Greater, Lesser, Outer' — think tallest to shortest going south",
        "🌧️ Monsoon months: JJAS (June, July, August, September)",
        "🌐 Latitude = Flat (horizontal), Longitude = Long (vertical)",
        "🗺️ India's neighboring countries: Pakistan, Afghanistan, China, Nepal, Bhutan, Bangladesh, Myanmar, Sri Lanka (clockwise from NW)",
        "🌡️ Equator = 0°, Tropic of Cancer = 23.5°N, Arctic Circle = 66.5°N",
      ],
    },
  },

  // ─── PHYSICS ──────────────────────────────────────────────────
  physics: {
    default: {
      explanation: `Physics is the branch of science that studies matter, energy, and the fundamental forces of nature. For higher classes (9–12), key topics include mechanics (motion, force, work), thermodynamics (heat), optics (light), electromagnetism, and modern physics.\n\nPhysics is highly mathematical — equations and graphs are essential tools for describing physical phenomena. Understanding concepts like velocity, acceleration, energy conservation, and electric circuits forms the backbone of physics education.`,
      keyPoints: [
        "Velocity = displacement/time; Acceleration = change in velocity/time",
        "Newton's Laws of Motion govern all mechanical movement",
        "Work = Force × Displacement (W = Fd), in Joules (J)",
        "Energy is conserved — it cannot be created or destroyed, only converted",
        "Ohm's Law: V = IR (Voltage = Current × Resistance)",
        "Speed of light: 3 × 10⁸ m/s in vacuum",
      ],
      quiz: [
        { question: "What is the SI unit of energy?", answer: "Joule (J)" },
        { question: "State Ohm's Law.", answer: "V = IR — Voltage equals Current times Resistance. Current is directly proportional to voltage at constant temperature." },
        { question: "What is the difference between speed and velocity?", answer: "Speed is scalar (magnitude only). Velocity is vector (magnitude + direction)." },
        { question: "What is kinetic energy?", answer: "KE = ½mv² — energy possessed by a moving object (m = mass, v = velocity)" },
      ],
      memoryTips: [
        "⚡ V = IR — 'Very Important Rule' (Voltage = current × Resistance)",
        "🏃 v = u + at — velocity, initial velocity, acceleration, time",
        "💡 KE = ½mv² — 'Half My Velocity Squared'",
        "🔋 Power = Work/Time = P = W/t, in Watts (W)",
        "🌊 Wave speed = frequency × wavelength (v = fλ)",
      ],
    },
  },

  // ─── CHEMISTRY ────────────────────────────────────────────────
  chemistry: {
    default: {
      explanation: `Chemistry is the science of matter — what it is made of, how it changes, and how it interacts. For school students, chemistry covers atoms and molecules, the periodic table, chemical reactions, acids and bases, and organic chemistry basics.\n\nUnderstanding chemistry helps explain everyday phenomena: why iron rusts, why cooking changes food, how medicines work, and what makes plastics so versatile.`,
      keyPoints: [
        "Matter is made of atoms; atoms of the same type form elements",
        "The Periodic Table organizes 118 elements by atomic number",
        "Molecules form when atoms bond — covalent (sharing) or ionic (transferring electrons)",
        "pH scale: 0–6 = acid, 7 = neutral, 8–14 = base/alkali",
        "Chemical reactions: reactants → products (mass is conserved)",
        "Organic chemistry: carbon-based compounds, hydrocarbons, polymers",
      ],
      quiz: [
        { question: "What is the atomic number of Carbon?", answer: "6 — Carbon has 6 protons in its nucleus." },
        { question: "What does pH measure?", answer: "The acidity or alkalinity of a solution. pH < 7 = acidic, pH 7 = neutral, pH > 7 = basic/alkaline." },
        { question: "What is the chemical formula of water?", answer: "H₂O — two hydrogen atoms bonded to one oxygen atom." },
        { question: "What is the difference between a physical and chemical change?", answer: "Physical change: no new substance formed (melting ice). Chemical change: new substance formed (burning wood, rusting iron)." },
      ],
      memoryTips: [
        "🧪 pH below 7 = Acid (think: A comes before N for Neutral)",
        "⚗️ H₂O, CO₂, NaCl — learn these common formulas first",
        "🔥 LEO the lion says GER: Loss of Electrons = Oxidation; Gain of Electrons = Reduction",
        "📊 First 20 elements of periodic table: H, He, Li, Be, B, C, N, O, F, Ne, Na, Mg, Al, Si, P, S, Cl, Ar, K, Ca",
        "🧬 Valency of common elements: H=1, O=2, N=3, C=4, Na=1, Cl=1",
      ],
    },
  },

  // ─── BIOLOGY ──────────────────────────────────────────────────
  biology: {
    default: {
      explanation: `Biology is the scientific study of living organisms — from single-celled bacteria to complex ecosystems. For school students, the main topics include cell biology (structure and function of cells), human physiology (body systems), genetics (heredity and DNA), ecology (organisms and their environments), and plant biology.\n\nBiology explains how your heart pumps blood, why you look similar to your parents, and how ecosystems maintain balance. It connects directly to medicine, agriculture, and environmental science.`,
      keyPoints: [
        "The cell is the basic structural and functional unit of life",
        "Plant cells have cell walls, chloroplasts, and central vacuoles; animal cells do not",
        "Human body systems: digestive, circulatory, respiratory, nervous, excretory, reproductive",
        "DNA carries genetic information; genes are segments of DNA",
        "Photosynthesis (plants) and cellular respiration are complementary processes",
        "Ecosystems consist of biotic (living) and abiotic (non-living) components",
      ],
      quiz: [
        { question: "What is the powerhouse of the cell?", answer: "Mitochondria — they produce ATP (energy) through cellular respiration." },
        { question: "What is the difference between plant and animal cells?", answer: "Plant cells have: cell wall, chloroplasts, large central vacuole. Animal cells have: centrioles, no cell wall, no chloroplasts." },
        { question: "What does DNA stand for and what is its function?", answer: "Deoxyribonucleic Acid — it stores genetic information and controls cell activities." },
        { question: "Name the four chambers of the human heart.", answer: "Right Atrium, Right Ventricle, Left Atrium, Left Ventricle." },
      ],
      memoryTips: [
        "⚡ Mitochondria = powerhouse (makes ATP energy)",
        "🌿 Plant cell extras: 'CCV' — Cell wall, Chloroplasts, Vacuole (large)",
        "🧬 DNA → RNA → Protein (Central Dogma of Molecular Biology)",
        "❤️ Heart chambers: 'A before V' — Atrium receives blood, Ventricle pumps it out",
        "🌱 Food chain: Producer → Primary Consumer → Secondary Consumer → Tertiary Consumer",
      ],
    },
  },
};

/**
 * Get mock study material based on subject and topic
 */
function getMockResponse(subject, topic, className) {
  const subjectKey = subject.toLowerCase().replace(/\s+/g, '');
  const topicKey = topic.toLowerCase().replace(/\s+/g, '');

  const subjectData = mockData[subjectKey] || mockData['science'];

  // Try to find a topic-specific response
  let response = null;
  for (const key of Object.keys(subjectData)) {
    if (key !== 'default' && topicKey.includes(key)) {
      response = subjectData[key];
      break;
    }
  }

  // Fall back to default
  if (!response) {
    response = subjectData.default;
  }

  return {
    subject,
    topic,
    class: className,
    ...response,
    generatedAt: new Date().toISOString(),
  };
}

module.exports = { getMockResponse };

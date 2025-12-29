import { Question } from './types';

// Gemini Gem Link
export const GEMINI_GEM_URL = "https://gemini.google.com/gem/1eq6MUv8V_I4GaE-2plctbkEsR50RUbXV?usp=sharing";

export const QUIZ_BATCH_SIZE = 33;

// Expanded Question Bank
export const QUESTION_BANK: Question[] = [
  // --- Original Set (IDs 1-100) ---
  {
    id: 1,
    question: "Which of the following is the minimum energy required to remove an electron from the Fermi level of a metal to vacuum?",
    options: { A: "Ionization energy", B: "Work function", C: "Binding energy", D: "Activation energy" },
    correctAnswer: "B",
    explanation: "功函數（Work function）是指使金屬表面電子（位在費米能階 Ef）脫離並進入真空中所需的最小能量。"
  },
  {
    id: 2,
    question: "According to the Pauli Exclusion Principle, what is the maximum number of electrons that can occupy a single energy orbital?",
    options: { A: "1", B: "2", C: "4", D: "8" },
    correctAnswer: "B",
    explanation: "包立不相容原理規定一個能階軌域最多只能填入兩個自旋方向相反的電子。"
  },
  {
    id: 3,
    question: "Which bond type is characterized by \"delocalized electrons\" shared among all atoms in a lattice?",
    options: { A: "Ionic", B: "Covalent", C: "Metallic", D: "Van der Waals" },
    correctAnswer: "C",
    explanation: "金屬鍵是由帶正電原子核與「未定域化電子海」（delocalized electrons）間的引力形成。"
  },
  {
    id: 4,
    question: "Why is diamond an electrical insulator despite having high thermal conductivity?",
    options: { A: "Small energy gap", B: "Metallic bonding", C: "Large energy gap (Eg=5.4 eV)", D: "Weak secondary bonds" },
    correctAnswer: "C",
    explanation: "鑽石能隙極大，電子無法跳躍導電，但其聲子（phonon）振動能高效傳導熱能。"
  },
  {
    id: 5,
    question: "What is the Atomic Packing Factor (APF) for a Face-Centered Cubic (FCC) structure?",
    options: { A: "0.52", B: "0.68", C: "0.74", D: "0.34" },
    correctAnswer: "C",
    explanation: "FCC 為最密堆積結構，其 APF 為 74%。"
  },
  {
    id: 6,
    question: "In the BCC structure, what is the relationship between the lattice constant (a) and atomic radius (R)?",
    options: { A: "a = 2R", B: "√2a = 4R", C: "√3a = 4R", D: "a = 4R" },
    correctAnswer: "C",
    explanation: "體心立方（BCC）的原子接觸方向為最長對角線，故 √3a = 4R。"
  },
  {
    id: 7,
    question: "Which crystal system has lattice parameters a ≠ b ≠ c and α = γ = 90°, β ≠ 90°?",
    options: { A: "Monoclinic", B: "Triclinic", C: "Orthorhombic", D: "Tetragonal" },
    correctAnswer: "A",
    explanation: "單斜晶系（Monoclinic）具有三邊不等長及一個非 90 度的夾角。"
  },
  {
    id: 8,
    question: "At what temperature does pure iron transform from α-Fe (BCC) to γ-Fe (FCC)?",
    options: { A: "727°C", B: "770°C", C: "912°C", D: "1394°C" },
    correctAnswer: "C",
    explanation: "純鐵在 912°C 發生同素異形轉變，由 BCC 變為 FCC。"
  },
  {
    id: 9,
    question: "What are the Miller indices for the close-packed planes in an FCC crystal?",
    options: { A: "{100}", B: "{110}", C: "{111}", D: "{112}" },
    correctAnswer: "C",
    explanation: "FCC 的最密堆積面族為 {111}。"
  },
  {
    id: 10,
    question: "Which defect is formed by a pair of a cation vacancy and an anion vacancy in ionic crystals?",
    options: { A: "Frenkel defect", B: "Schottky defect", C: "Substitutional defect", D: "Edge dislocation" },
    correctAnswer: "B",
    explanation: "蕭特基缺陷（Schottky defect）是成對的陰陽離子空位以維持電中性。"
  },
  {
    id: 11,
    question: "The Burgers vector (b) of an edge dislocation is:",
    options: { A: "Parallel to the dislocation line", B: "Perpendicular to the dislocation line", C: "At 45 degrees to the line", D: "Not defined" },
    correctAnswer: "B",
    explanation: "刃差排的特性是其柏氏向量（Burgers vector）垂直於差排線。"
  },
  {
    id: 12,
    question: "Which strengthening mechanism is described by the Hall-Petch equation?",
    options: { A: "Solid solution strengthening", B: "Grain size refinement", C: "Strain hardening", D: "Precipitation hardening" },
    correctAnswer: "B",
    explanation: "霍爾-佩奇方程式（Hall-Petch equation）描述降伏強度隨晶粒細化而提升的現象。"
  },
  {
    id: 13,
    question: "What is the typical result of \"cold working\" on metal properties?",
    options: { A: "Increased ductility", B: "Decreased strength", C: "Increased dislocation density", D: "Decreased hardness" },
    correctAnswer: "C",
    explanation: "冷作加工會造成差排密度大幅增加（由 10^6 增至 10^12 cm^-2），進而強化金屬。"
  },
  {
    id: 14,
    question: "In the \"Snoek Effect,\" interstitial atoms in BCC iron jump between sites due to:",
    options: { A: "Magnetic fields", B: "Applied tensile stress", C: "Chemical gradients", D: "Radiation damage" },
    correctAnswer: "B",
    explanation: "Snoek 效應是 BCC 金屬中間隙原子在應力場作用下發生的定向跳躍。"
  },
  {
    id: 15,
    question: "Which type of semiconductor is produced by doping Silicon with Phosphorus (Group VA)?",
    options: { A: "p-type", B: "n-type", C: "intrinsic", D: "insulator" },
    correctAnswer: "B",
    explanation: "摻雜五價元素（如 P）提供多餘電子，形成 n 型半導體。"
  },
  {
    id: 16,
    question: "The \"Curie Temperature\" is the point where a material loses its:",
    options: { A: "Conductivity", B: "Ductility", C: "Ferromagnetism", D: "Crystallinity" },
    correctAnswer: "C",
    explanation: "居禮溫度是鐵磁性物質轉變為順磁性的臨界溫度。"
  },
  {
    id: 17,
    question: "What happens to the electrical conductivity of a metal as temperature increases?",
    options: { A: "Increases", B: "Decreases", C: "Remains constant", D: "Drops to zero" },
    correctAnswer: "B",
    explanation: "溫度上升使金屬晶格振動加劇，電子散射增加（平均自由徑下降），導致導電度下降。"
  },
  {
    id: 18,
    question: "Which material exhibits \"Superplasticity\"?",
    options: { A: "Coarse-grained ceramics", B: "Single crystals", C: "Fine-grained materials at high temperatures", D: "Amorphous polymers at 0K" },
    correctAnswer: "C",
    explanation: "超塑性是指細晶粒材料在高溫、低應變速率下展現極大伸長率的現象。"
  },
  {
    id: 19,
    question: "What is the coordination number of an atom in an HCP structure?",
    options: { A: "6", B: "8", C: "10", D: "12" },
    correctAnswer: "D",
    explanation: "六方最密堆積（HCP）的配位數與 FCC 相同，均為 12。"
  },
  {
    id: 20,
    question: "The slope of the stress-strain curve in the elastic region is known as:",
    options: { A: "Yield strength", B: "Ductility", C: "Young's modulus", D: "Poisson's ratio" },
    correctAnswer: "C",
    explanation: "應力-應變曲線彈性區的斜率代表楊氏模數（Young's modulus）。"
  },
  {
    id: 25,
    question: "Which information can be obtained from a \"TTT Diagram\"?",
    options: { A: "Elastic modulus", B: "Phase transformation time at constant temperature", C: "Equilibrium melting point", D: "Dislocation density" },
    correctAnswer: "B",
    explanation: "等溫變態圖（TTT）顯示在定溫下，相變化隨時間進行的狀況。"
  },
  {
    id: 26,
    question: "What is the crystal structure of Martensite in steels?",
    options: { A: "FCC", B: "BCC", C: "BCT", D: "HCP" },
    correctAnswer: "C",
    explanation: "馬氏體（Martensite）是過飽和碳的體心正方（BCT）結構。"
  },
  {
    id: 30,
    question: "Which is the strongest phase in the Iron-Carbon system?",
    options: { A: "Ferrite", B: "Pearlite", C: "Austenite", D: "Martensite" },
    correctAnswer: "D",
    explanation: "馬氏體具有極高硬度與強度，是鋼中最硬的相。"
  },
  {
    id: 37,
    question: "Which semiconductor has a \"Direct Band Gap\"?",
    options: { A: "Silicon (Si)", B: "Germanium (Ge)", C: "Gallium Arsenide (GaAs)", D: "Diamond" },
    correctAnswer: "C",
    explanation: "GaAs 是典型的直接能隙半導體，發光效率高。"
  },
  {
    id: 40,
    question: "What is the \"Eutectic Reaction\" formula?",
    options: { A: "L → α + β", B: "γ → α + Fe3C", C: "L + α → β", D: "α + β → γ" },
    correctAnswer: "A",
    explanation: "共晶反應是指液相冷卻轉變為兩個固相。"
  },
  {
    id: 44,
    question: "The \"Shape Memory Effect\" is based on which transformation?",
    options: { A: "Eutectic", B: "Recrystallization", C: "Thermoelastic Martensite", D: "Diffusion" },
    correctAnswer: "C",
    explanation: "形狀記憶效應利用的是熱彈性馬氏體變態的可逆性。"
  },
  {
    id: 48,
    question: "In \"Fick’s First Law,\" J = -D(dC/dx), what does J represent?",
    options: { A: "Concentration", B: "Diffusion coefficient", C: "Flux", D: "Distance" },
    correctAnswer: "C",
    explanation: "J 代表擴散通量（Flux），即單位時間單位面積通過的粒子數。"
  },
  {
    id: 53,
    question: "The \"Kirkendall Effect\" provides evidence for which diffusion mechanism?",
    options: { A: "Direct exchange", B: "Ring mechanism", C: "Vacancy mechanism", D: "Interstitial mechanism" },
    correctAnswer: "C",
    explanation: "柯肯達爾效應證實了原子擴散主要是透過空位機制進行。"
  },
  {
    id: 61,
    question: "The \"Scheil Equation\" assumes:",
    options: { A: "Complete diffusion in the solid", B: "No diffusion in the solid and complete mixing in the liquid", C: "Equilibrium at all times", D: "No heat loss" },
    correctAnswer: "B",
    explanation: "謝爾方程式假設固相無擴散且液相完全混合。"
  },
  {
    id: 76,
    question: "The \"Gibbs Phase Rule\" for a condensed system at constant pressure is:",
    options: { A: "F = C - P + 2", B: "F = C - P + 1", C: "F = C + P", D: "F = P - C" },
    correctAnswer: "B",
    explanation: "在固定壓力下，吉布斯相律簡化為 F = C - P + 1。"
  },
  {
    id: 81,
    question: "\"Griffith Criterion\" explains the fracture of:",
    options: { A: "Ductile metals", B: "Brittle solids", C: "Rubbers", D: "Liquids" },
    correctAnswer: "B",
    explanation: "葛里菲斯準則描述了脆性固體中裂縫擴展的能量條件。"
  },
  {
    id: 93,
    question: "\"Inoculation\" in casting is the process of adding:",
    options: { A: "Flux", B: "Nucleating agents (Grain refiners)", C: "Excessive heat", D: "Carbon" },
    correctAnswer: "B",
    explanation: "接種是加入晶粒細化劑以促進成核的技術。"
  },
  {
    id: 100,
    question: "The \"Hume-Rothery Rules\" include which of the following?",
    options: { A: "Large difference in atomic radii", B: "Same crystal structure and similar electronegativity", C: "Different valence", D: "Large temperature difference" },
    correctAnswer: "B",
    explanation: "休姆-羅瑟里定則要求結構相同、電負度與半徑相近（<15%）。"
  },

  // --- New Set (IDs 101-133) for 2nd Round ---
  {
    id: 101,
    question: "Which polymer structure is responsible for the reversible high elasticity of rubber?",
    options: { A: "Crystalline lamellae", B: "Cross-linked network", C: "Linear chains", D: "Dendritic structure" },
    correctAnswer: "B",
    explanation: "橡膠的高彈性來自於硫化過程形成的交聯（cross-linked）網狀結構，限制了分子鏈的滑動但允許彈性變形。"
  },
  {
    id: 102,
    question: "What is the primary function of the matrix in a fiber-reinforced composite?",
    options: { A: "Carry the main load", B: "Protect fibers and transfer load", C: "Reduce density", D: "Increase electrical conductivity" },
    correctAnswer: "B",
    explanation: "複合材料中的基材（Matrix）主要負責保護纖維並將應力傳遞給纖維（Reinforcement）。"
  },
  {
    id: 103,
    question: "Which type of corrosion occurs when two dissimilar metals are electrically connected in an electrolyte?",
    options: { A: "Pitting corrosion", B: "Crevice corrosion", C: "Galvanic corrosion", D: "Erosion corrosion" },
    correctAnswer: "C",
    explanation: "伽伐尼腐蝕（Galvanic corrosion）發生在兩種不同電位的金屬接觸並處於電解質中時，電位較低的金屬會加速腐蝕。"
  },
  {
    id: 104,
    question: "The 'Jominy End Quench Test' is used to measure which property of steel?",
    options: { A: "Hardness", B: "Hardenability", C: "Toughness", D: "Ductility" },
    correctAnswer: "B",
    explanation: "Jominy 末端淬火試驗專門用於測量鋼材的硬化能（Hardenability），即形成馬氏體的深度能力。"
  },
  {
    id: 105,
    question: "In a phase diagram, what is the 'Lever Rule' used to calculate?",
    options: { A: "Grain size", B: "Phase transformation temperature", C: "Relative amounts of phases", D: "Rate of diffusion" },
    correctAnswer: "C",
    explanation: "槓桿法則（Lever Rule）利用結線長度比例來計算在特定溫度與成分下各相的相對重量比例。"
  },
  {
    id: 106,
    question: "Which heat treatment process involves heating steel and cooling it in still air to refine grain size?",
    options: { A: "Annealing", B: "Normalizing", C: "Quenching", D: "Tempering" },
    correctAnswer: "B",
    explanation: "正常化（Normalizing）是將鋼材加熱至奧氏體區後在靜止空氣中冷卻，目的是細化晶粒與均勻結構。"
  },
  {
    id: 107,
    question: "What is the main advantage of 'Thermosetting' polymers over 'Thermoplastics'?",
    options: { A: "Recyclability", B: "High thermal stability and rigidity", C: "Ease of molding", D: "High ductility" },
    correctAnswer: "B",
    explanation: "熱固性（Thermosetting）塑膠固化後形成網狀結構，具有較高的熱穩定性與剛性，受熱不軟化。"
  },
  {
    id: 108,
    question: "The 'S-N Curve' is typically used to characterize which failure mechanism?",
    options: { A: "Creep", B: "Fatigue", C: "Brittle fracture", D: "Yielding" },
    correctAnswer: "B",
    explanation: "S-N 曲線（應力-壽命曲線）用於描述材料在疲勞（Fatigue）負荷下的壽命表現。"
  },
  {
    id: 109,
    question: "Which stainless steel class is non-magnetic and cannot be hardened by heat treatment?",
    options: { A: "Martensitic", B: "Ferritic", C: "Austenitic", D: "Duplex" },
    correctAnswer: "C",
    explanation: "奧氏體（Austenitic）不鏽鋼（如 304）具 FCC 結構，無磁性且無法透過熱處理強化，只能冷作硬化。"
  },
  {
    id: 110,
    question: "What is the typical microstructure of 'Gray Cast Iron'?",
    options: { A: "Graphite flakes in pearlite/ferrite matrix", B: "Graphite nodules in ferrite", C: "Cementite matrix", D: "Tempered martensite" },
    correctAnswer: "A",
    explanation: "灰鑄鐵的特徵是碳以片狀石墨（Graphite flakes）形態存在，導致其脆性高但減震性好。"
  },
  {
    id: 111,
    question: "Which of the following is an example of a 'Ceramic Matrix Composite' (CMC)?",
    options: { A: "Fiberglass", B: "Carbon-Carbon (C/C)", C: "Concrete", D: "Plywood" },
    correctAnswer: "B",
    explanation: "碳-碳複合材料（C/C）是典型的陶瓷基複合材料，耐極高溫。"
  },
  {
    id: 112,
    question: "The 'Glass Transition Temperature' (Tg) is the temperature where a polymer transforms from:",
    options: { A: "Liquid to solid", B: "Hard/glassy to soft/rubbery", C: "Crystalline to amorphous", D: "Solid to gas" },
    correctAnswer: "B",
    explanation: "玻璃轉移溫度（Tg）是高分子材料由堅硬玻璃態轉變為柔軟橡膠態的臨界溫度。"
  },
  {
    id: 113,
    question: "Which element is the primary alloying addition to Copper to make 'Bronze'?",
    options: { A: "Zinc", B: "Tin", C: "Nickel", D: "Aluminum" },
    correctAnswer: "B",
    explanation: "青銅（Bronze）主要是銅與錫（Tin, Sn）的合金；而黃銅（Brass）是銅鋅合金。"
  },
  {
    id: 114,
    question: "What is the effect of increasing the 'Degree of Polymerization' on polymer properties?",
    options: { A: "Decreases melting point", B: "Increases strength and viscosity", C: "Decreases density", D: "Increases transparency" },
    correctAnswer: "B",
    explanation: "聚合度增加代表分子鏈變長，分子間作用力增強，導致強度與熔體黏度上升。"
  },
  {
    id: 115,
    question: "Which type of magnetism is temporary and opposes the external magnetic field?",
    options: { A: "Ferromagnetism", B: "Paramagnetism", C: "Diamagnetism", D: "Antiferromagnetism" },
    correctAnswer: "C",
    explanation: "抗磁性（Diamagnetism）是所有物質皆有的特性，產生微弱且與外加磁場方向相反的磁矩。"
  },
  {
    id: 116,
    question: "What is the purpose of 'Sacrificial Anodes' in cathodic protection?",
    options: { A: "To strengthen the metal", B: "To corrode preferentially protecting the cathode", C: "To form a passive layer", D: "To reduce friction" },
    correctAnswer: "B",
    explanation: "犧牲陽極（如鋅塊）電位較低，會優先腐蝕，從而保護主結構（陰極）不被腐蝕。"
  },
  {
    id: 117,
    question: "In the context of creep, what is 'Steady-state creep'?",
    options: { A: "Initial rapid strain", B: "Constant strain rate deformation", C: "Accelerated failure", D: "Elastic deformation" },
    correctAnswer: "B",
    explanation: "穩態潛變（Secondary/Steady-state creep）階段，應變速率保持恆定，是工程設計最關注的階段。"
  },
  {
    id: 118,
    question: "Which nondestructive testing (NDT) method is best for detecting internal cracks in thick metals?",
    options: { A: "Dye Penetrant", B: "Ultrasonic Testing", C: "Visual Inspection", D: "Magnetic Particle" },
    correctAnswer: "B",
    explanation: "超音波檢測（Ultrasonic Testing）利用聲波反射原理，能有效偵測厚件內部的缺陷。"
  },
  {
    id: 119,
    question: "What does the 'Charpy V-Notch' test measure?",
    options: { A: "Tensile strength", B: "Impact energy (Toughness)", C: "Hardness", D: "Fatigue limit" },
    correctAnswer: "B",
    explanation: "夏比衝擊試驗（Charpy test）用於測量材料在高速衝擊下的吸收能量，即韌性。"
  },
  {
    id: 120,
    question: "Which phenomenon explains the increase in electrical resistance of metals with cold working?",
    options: { A: "Grain growth", B: "Scattering of electrons by defects", C: "Reduced surface area", D: "Phase transformation" },
    correctAnswer: "B",
    explanation: "冷作加工增加晶格缺陷（如差排），這些缺陷會散射電子，導致電阻率些微上升。"
  },
  {
    id: 121,
    question: "What is 'Vulcanization' of rubber?",
    options: { A: "Melting process", B: "Adding sulfur to form cross-links", C: "Spinning into fibers", D: "Bleaching color" },
    correctAnswer: "B",
    explanation: "硫化是利用硫原子將橡膠分子鏈交聯，大幅提升彈性、強度與耐熱性。"
  },
  {
    id: 122,
    question: "Which material typically has the highest 'Specific Strength' (Strength-to-weight ratio)?",
    options: { A: "Steel", B: "Concrete", C: "Carbon Fiber Reinforced Polymer (CFRP)", D: "Lead" },
    correctAnswer: "C",
    explanation: "碳纖維複合材料（CFRP）具有極高的強度與極輕的重量，比強度遠優於傳統金屬。"
  },
  {
    id: 123,
    question: "A material that has properties that are the same in all directions is called:",
    options: { A: "Anisotropic", B: "Isotropic", C: "Orthotropic", D: "Amorphous" },
    correctAnswer: "B",
    explanation: "均向性（Isotropic）材料在各個方向的物理性質皆相同。"
  },
  {
    id: 124,
    question: "What is the primary mechanism of heat conduction in ceramics?",
    options: { A: "Electron movement", B: "Phonon (Lattice vibration)", C: "Convection", D: "Radiation" },
    correctAnswer: "B",
    explanation: "陶瓷通常是絕緣體，熱傳導主要依靠晶格振動的量子化能量（聲子 Phonon）傳遞。"
  },
  {
    id: 125,
    question: "Which test uses a diamond pyramid indenter?",
    options: { A: "Brinell", B: "Rockwell", C: "Vickers", D: "Mohs" },
    correctAnswer: "C",
    explanation: "維氏硬度（Vickers）使用 136 度角的鑽石金字塔壓頭。"
  },
  {
    id: 126,
    question: "What is 'Spheroidizing' used for in high-carbon steels?",
    options: { A: "To maximize hardness", B: "To improve machinability and ductility", C: "To increase corrosion resistance", D: "To refine grain size" },
    correctAnswer: "B",
    explanation: "球化處理將層狀雪明碳鐵轉變為球狀，使高碳鋼變軟，最易於切削加工。"
  },
  {
    id: 127,
    question: "Which of the following is a 'Smart Material'?",
    options: { A: "Mild Steel", B: "Piezoelectric ceramic", C: "PVC", D: "Concrete" },
    correctAnswer: "B",
    explanation: "壓電陶瓷（Piezoelectric）能將機械能與電能互換，屬於智慧材料。"
  },
  {
    id: 128,
    question: "The 'Bainite' microstructure is formed by:",
    options: { A: "Slow cooling in furnace", B: "Isothermal transformation below nose of TTT", C: "Quenching to room temperature", D: "Heating martensite" },
    correctAnswer: "B",
    explanation: "變韌鐵（Bainite）是在 TTT 圖鼻部下方進行等溫變態所生成的組織。"
  },
  {
    id: 129,
    question: "What is the main purpose of 'Tempering' after 'Quenching'?",
    options: { A: "Increase hardness", B: "Relieve internal stresses and increase toughness", C: "Melt the material", D: "Increase carbon content" },
    correctAnswer: "B",
    explanation: "回火（Tempering）的主要目的是消除淬火應力並恢復韌性，雖然會犧牲部分硬度。"
  },
  {
    id: 130,
    question: "Which type of bond is responsible for the high boiling point of water?",
    options: { A: "Ionic", B: "Covalent", C: "Hydrogen bond", D: "Metallic" },
    correctAnswer: "C",
    explanation: "氫鍵（Hydrogen bond）是分子間的強作用力，導致水具有異常高的沸點。"
  },
  {
    id: 131,
    question: "In optical fibers, the core must have a refractive index ___ than the cladding.",
    options: { A: "Lower", B: "Higher", C: "Equal", D: "Variable" },
    correctAnswer: "B",
    explanation: "光纖核心折射率必須高於包覆層，才能產生全反射（Total Internal Reflection）傳導光訊號。"
  },
  {
    id: 132,
    question: "What is 'Crevice Corrosion'?",
    options: { A: "Corrosion in flowing water", B: "Localized corrosion in stagnant zones like gaps", C: "Uniform surface rust", D: "High temperature oxidation" },
    correctAnswer: "B",
    explanation: "間隙腐蝕（Crevice corrosion）發生在電解液滯留的狹縫處，因氧氣濃度差異引起。"
  },
  {
    id: 133,
    question: "Which material is commonly used as a semiconductor dopant to create P-type silicon?",
    options: { A: "Phosphorus", B: "Arsenic", C: "Boron", D: "Antimony" },
    correctAnswer: "C",
    explanation: "硼（Boron）是三價元素，摻雜入矽中會產生電洞，形成 P 型半導體。"
  }
];
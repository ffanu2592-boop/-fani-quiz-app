import { Question, Subject } from '../types';

export const DEFAULT_SUBJECTS: Subject[] = [
  {
    name: 'Biology',
    icon: 'Atom',
    description: 'Biotechnology, genetics, inheritance, cell cycles, and physiological systems.',
    color: 'from-emerald-650 to-teal-550 bg-emerald-600',
  },
  {
    name: 'Maths',
    icon: 'Brain',
    description: 'Vector coordinates, rigid motions, geometry transformations, and statistics.',
    color: 'from-blue-650 to-indigo-550 bg-blue-600',
  },
  {
    name: 'Chemistry',
    icon: 'Compass',
    description: 'Chemical equilibrium, Le Chatelier principle, organic alcohols, and carboxylic acids.',
    color: 'from-amber-650 to-orange-550 bg-amber-600',
  },
  {
    name: 'Physics',
    icon: 'Trophy',
    description: 'Thermodynamics, heat transfer, electromagnetism, and nuclear binding configurations.',
    color: 'from-purple-650 to-pink-550 bg-purple-600',
  },
];

export const DEFAULT_QUESTIONS: Question[] = [
  {
    "id": "csv-1-1781102139416-768",
    "subject": "Biology",
    "questionText": "What is the integration of natural and engineering sciences to achieve the application of organisms and cells?",
    "options": [
      "Biochemistry",
      "Biotechnology",
      "Bioengineering",
      "Biophysics"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Biotechnology** is defined as the integration of natural and engineering sciences to achieve the application of organisms, cells, and parts for products and services."
  },
  {
    "id": "csv-2-1781102139416-644",
    "subject": "Biology",
    "questionText": "Which animal body part inspired the design of injection needles?",
    "options": [
      "Bird beak",
      "Spider web",
      "Mosquito proboscis",
      "Elephant trunk"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Injection needle technology was specifically copied from the nature of a **mosquito's proboscis**"
  },
  {
    "id": "csv-3-1781102139416-426",
    "subject": "Biology",
    "questionText": "The East Gate Center in Harare was designed by imitating the mound architecture of which organism?",
    "options": [
      "Bees",
      "Ants",
      "Spiders",
      "Termites"
    ],
    "correctAnswerIndex": 3,
    "explanation": "The **East Gate Center in Harare** was designed by imitating the mound architecture of **termites**, which features chimneys to maintain constant temperature and humidity."
  },
  {
    "id": "csv-4-1781102139416-505",
    "subject": "Biology",
    "questionText": "What device is used to measure the level of blood sugar from a fingertip?",
    "options": [
      "Digital thermometer",
      "HIV test tool",
      "Diabetic test tool",
      "Pregnancy test tool"
    ],
    "correctAnswerIndex": 2,
    "explanation": "A **diabetic test tool** is used to measure blood sugar levels by taking a blood sample from a fingertip."
  },
  {
    "id": "csv-5-1781102139416-69",
    "subject": "Biology",
    "questionText": "Which ethical principle from biological studies aims to substitute animal experiments with alternative techniques like computer models?",
    "options": [
      "Reduction",
      "Refinement",
      "Replacement",
      "Restructuring"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The ethical principle of **replacement** involves substituting animal experiments with alternative techniques, such as cell cultures or computer-simulated models."
  },
  {
    "id": "csv-6-1781102139416-17",
    "subject": "Biology",
    "questionText": "What are organisms that lack a backbone or vertebral column called?",
    "options": [
      "Vertebrates",
      "Chordates",
      "Invertebrates",
      "Mammals"
    ],
    "correctAnswerIndex": 2,
    "explanation": "**Invertebrates** are a diverse group of animals characterized by the lack of a backbone or vertebral column."
  },
  {
    "id": "csv-7-1781102139416-499",
    "subject": "Biology",
    "questionText": "Which series of major changes in body structure occurs as certain insects develop?",
    "options": [
      "Metabolism",
      "Metamorphosis",
      "Mitochondria",
      "Meiosis"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Metamorphosis** refers to a series of major changes in body structure that occur as certain insects develop from larvae to adults."
  },
  {
    "id": "csv-8-1781102139416-247",
    "subject": "Biology",
    "questionText": "What is the self-regulatory process by which animals maintain stable internal conditions regardless of external changes?",
    "options": [
      "Photosynthesis",
      "Homeostasis",
      "Osmosis",
      "Respiration"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Homeostasis** is the self-regulatory process through which animals maintain stable internal conditions regardless of external environmental changes."
  },
  {
    "id": "csv-9-1781102139416-618",
    "subject": "Biology",
    "questionText": "Which organ is the main one responsible for osmoregulation in humans?",
    "options": [
      "Liver",
      "Heart",
      "Lungs",
      "Kidney"
    ],
    "correctAnswerIndex": 3,
    "explanation": "In humans, the **kidney** is the main organ responsible for **osmoregulation**, which involves balancing water and electrolytes."
  },
  {
    "id": "csv-10-1781102139417-503",
    "subject": "Biology",
    "questionText": "What are protein molecules that act as biological catalysts and accelerate chemical reactions?",
    "options": [
      "Hormones",
      "Vitamins",
      "Enzymes",
      "Antibodies"
    ],
    "correctAnswerIndex": 2,
    "explanation": "**Enzymes** are protein molecules that act as biological catalysts to accelerate the rate of chemical reactions by lowering activation energy."
  },
  {
    "id": "csv-11-1781102139417-133",
    "subject": "Biology",
    "questionText": "What is the process of breaking intra-molecular bonds that distorts the shape and active site of an enzyme?",
    "options": [
      "Solubility",
      "Denaturation",
      "Precipitation",
      "Catalysis"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Denaturation** is the process of breaking intra-molecular bonds, which distorts the shape and active site of an enzyme, often caused by high heat or pH changes."
  },
  {
    "id": "csv-12-1781102139417-26",
    "subject": "Biology",
    "questionText": "In which enzyme model does the active site mold into precise positions only upon substrate binding?",
    "options": [
      "Lock and Key model",
      "Induced fit model",
      "Transition state model",
      "Static model"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The **induced fit model** states that when a substrate binds to an enzyme, the active site molds into precise positions to perform catalytic functions."
  },
  {
    "id": "csv-13-1781102139417-4",
    "subject": "Biology",
    "questionText": "Which enzyme class catalyzes the transfer of electrons from one molecule to another?",
    "options": [
      "Transferases",
      "Hydrolases",
      "Oxidoreductases",
      "Lyases"
    ],
    "correctAnswerIndex": 2,
    "explanation": "**Oxidoreductases** are a class of enzymes that catalyze the transfer of electrons from one molecule to another."
  },
  {
    "id": "csv-14-1781102139417-183",
    "subject": "Biology",
    "questionText": "Which enzyme is used in the dairy industry to hydrolyze protein during cheese manufacture?",
    "options": [
      "Amylase",
      "Rennin",
      "Lipase",
      "Cellulase"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Rennin** is an enzyme used in the dairy industry to hydrolyze protein during the manufacture of cheese."
  },
  {
    "id": "csv-15-1781102139417-526",
    "subject": "Biology",
    "questionText": "What is the final step in modern malting that prevents further germination of the green malt?",
    "options": [
      "Steeping",
      "Germinating",
      "Kilning",
      "Soaking"
    ],
    "correctAnswerIndex": 2,
    "explanation": "**Kilning** is the final step in modern malting, involving heat treatment to dry the green malt and prevent further germination."
  },
  {
    "id": "csv-16-1781102139417-609",
    "subject": "Biology",
    "questionText": "What is the basic structural and functional unit of inheritance located on chromosomes?",
    "options": [
      "Nucleus",
      "Histone",
      "Gene",
      "Centromere"
    ],
    "correctAnswerIndex": 2,
    "explanation": "A **gene** is the basic structural and functional unit of inheritance, located at specific positions on chromosomes called loci."
  },
  {
    "id": "csv-17-1781102139417-367",
    "subject": "Biology",
    "questionText": "Which scientists are credited with discovering the double helix structure of a DNA molecule?",
    "options": [
      "Gregor Mendel",
      "Charles Darwin",
      "James Watson and Francis Crick",
      "Louis Pasteur"
    ],
    "correctAnswerIndex": 2,
    "explanation": "**James Watson and Francis Crick** are the scientists credited with discovering the double helix structure of the DNA molecule."
  },
  {
    "id": "csv-18-1781102139417-296",
    "subject": "Biology",
    "questionText": "Which nitrogenous base is found in RNA but replaced by thymine in DNA?",
    "options": [
      "Adenine",
      "Cytosine",
      "Guanine",
      "Uracil"
    ],
    "correctAnswerIndex": 3,
    "explanation": "In RNA, the nitrogenous base **uracil** replaces the thymine that is typically found in DNA."
  },
  {
    "id": "csv-19-1781102139417-689",
    "subject": "Biology",
    "questionText": "In which stage of the cell cycle does DNA replication proceed to form identical sister chromatids?",
    "options": [
      "G1 phase",
      "S phase",
      "G2 phase",
      "M phase"
    ],
    "correctAnswerIndex": 1,
    "explanation": "DNA replication proceeds during the **S phase** (synthesis phase) of the cell cycle to form identical sister chromatids."
  },
  {
    "id": "csv-20-1781102139417-599",
    "subject": "Biology",
    "questionText": "Which stage of mitosis involves all chromosomes aligning at the equatorial plane or metaphase plate?",
    "options": [
      "Prophase",
      "Metaphase",
      "Anaphase",
      "Telophase"
    ],
    "correctAnswerIndex": 1,
    "explanation": "During **metaphase**, all chromosomes align at the equatorial plane, or metaphase plate, in the middle of the cell."
  },
  {
    "id": "csv-21-1781102139417-258",
    "subject": "Biology",
    "questionText": "What process in Prophase I of Meiosis involves homologous chromosomes exchanging small segments of DNA?",
    "options": [
      "Cytokinesis",
      "Synapsis",
      "Crossing over",
      "Independent assortment"
    ],
    "correctAnswerIndex": 2,
    "explanation": "**Crossing over** involves homologous chromosomes pairing up and exchanging segments of DNA during Prophase I of meiosis to increase genetic variation."
  },
  {
    "id": "csv-22-1781102139417-491",
    "subject": "Biology",
    "questionText": "What is the synthesis of mRNA molecules within the cell nucleus from a DNA template?",
    "options": [
      "Translation",
      "Transcription",
      "Replication",
      "Transformation"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Transcription** is the process where mRNA molecules are synthesized within the cell nucleus using a DNA template."
  },
  {
    "id": "csv-23-1781102139417-650",
    "subject": "Biology",
    "questionText": "What is the typical phenotypic ratio of a Mendelian monohybrid cross in the F2 generation?",
    "options": [
      "1:01",
      "1:02:01",
      "3:01",
      "9:3:3:1"
    ],
    "correctAnswerIndex": 2,
    "explanation": "In a Mendelian monohybrid cross, the **F2 generation** typically exhibits a **3:1 phenotypic ratio** of dominant to recessive traits."
  },
  {
    "id": "csv-24-1781102139417-760",
    "subject": "Biology",
    "questionText": "Which law states that separate genes for separate traits are passed independently from parents to offspring?",
    "options": [
      "Law of Segregation",
      "Law of Dominance",
      "Law of Independent Assortment",
      "Law of Inheritance"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The **Law of Independent Assortment** states that separate genes for separate traits are passed independently from parents to offspring."
  },
  {
    "id": "csv-25-1781102139417-804",
    "subject": "Biology",
    "questionText": "What is the sex chromosome combination for a human female?",
    "options": [
      "XY",
      "YY",
      "XO",
      "XX"
    ],
    "correctAnswerIndex": 3,
    "explanation": "A human female is determined genetically by having two **X chromosomes (XX)**."
  },
  {
    "id": "csv-26-1781102139417-504",
    "subject": "Biology",
    "questionText": "Which type of inheritance involves both alleles being expressed equally, such as coat color in short-horned cattle?",
    "options": [
      "Incomplete dominance",
      "Co-dominance",
      "Complete dominance",
      "Sex-linked inheritance"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Co-dominance** is a condition where both alleles are expressed equally, such as the roan coat color seen in short-horned cattle."
  },
  {
    "id": "csv-27-1781102139417-873",
    "subject": "Biology",
    "questionText": "An individual with blood type O must have which specific genotype?",
    "options": [
      "AA",
      "BB",
      "AB",
      "OO"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Because type O blood has no antigens, an individual must have the specific **OO genotype** to express this blood type."
  },
  {
    "id": "csv-28-1781102139417-670",
    "subject": "Biology",
    "questionText": "Which genetic disorder occurs when a person has an extra copy of chromosome 21?",
    "options": [
      "Turner syndrome",
      "Huntington's disease",
      "Down syndrome",
      "Cystic fibrosis"
    ],
    "correctAnswerIndex": 2,
    "explanation": "**Down syndrome** (trisomy 21) is a genetic disorder that occurs when an individual has three copies of chromosome 21."
  },
  {
    "id": "csv-29-1781102139417-903",
    "subject": "Biology",
    "questionText": "What is the technique that introduces genes into existing cells to modify them and prevent disease?",
    "options": [
      "Cloning",
      "Gene therapy",
      "Selective breeding",
      "Inbreeding"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Gene therapy** is a technique that introduces genes into existing cells to modify them, aiming to prevent or cure diseases."
  },
  {
    "id": "csv-30-1781102139417-840",
    "subject": "Biology",
    "questionText": "Which type of gene therapy involves transferring DNA to somatic cells, meaning effects are not passed to offspring?",
    "options": [
      "Germ line therapy",
      "Somatic gene therapy",
      "Stem cell therapy",
      "Viral therapy"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Somatic gene therapy** involves transferring DNA to somatic (body) cells, meaning the effects are not passed on to future generations."
  },
  {
    "id": "csv-31-1781102139417-16",
    "subject": "Biology",
    "questionText": "What is the process of producing offspring through mating genetically similar organisms to maintain stable traits?",
    "options": [
      "Crossbreeding",
      "Natural selection",
      "Inbreeding",
      "Hybridization"
    ],
    "correctAnswerIndex": 2,
    "explanation": "**Inbreeding** is the process of producing offspring by mating genetically similar organisms to maintain stable traits."
  },
  {
    "id": "csv-32-1781102139417-624",
    "subject": "Biology",
    "questionText": "What hybrid field links biology and computer science to support the storage and analysis of biological data?",
    "options": [
      "Biotechnology",
      "Bioinformatics",
      "Genomics",
      "Proteomics"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Bioinformatics** is a growing hybrid field that links biology and computer science to support the storage and analysis of biological data."
  },
  {
    "id": "csv-33-1781102139417-169",
    "subject": "Biology",
    "questionText": "Which type of muscle is involuntary, non-striated, and found in the walls of hollow organs like the stomach?",
    "options": [
      "Skeletal muscle",
      "Smooth muscle",
      "Cardiac muscle",
      "Striated muscle"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Smooth muscle** is involuntary, non-striated, and located in the walls of hollow organs like the stomach and intestines."
  },
  {
    "id": "csv-34-1781102139417-653",
    "subject": "Biology",
    "questionText": "Which bone cells are involved in the formation of new bone?",
    "options": [
      "Osteocytes",
      "Osteoclasts",
      "Osteoblasts",
      "Osteoprogenitor"
    ],
    "correctAnswerIndex": 2,
    "explanation": "**Osteoblasts** are the specific type of bone cells involved in the formation of new bone."
  },
  {
    "id": "csv-35-1781102139417-20",
    "subject": "Biology",
    "questionText": "Which part of the human skeleton consists of the skull, rib cage, and vertebral column?",
    "options": [
      "Appendicular skeleton",
      "Axial skeleton",
      "Pectoral girdle",
      "Pelvic girdle"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The **axial skeleton** is the division of the human skeleton that consists of the skull, rib cage, and vertebral column."
  },
  {
    "id": "csv-36-1781102139417-36",
    "subject": "Biology",
    "questionText": "Which joint type allows the rounded head of one bone to sit in the cup of another, permitting movement in all directions?",
    "options": [
      "Hinge joint",
      "Pivot joint",
      "Gliding joint",
      "Ball and socket joint"
    ],
    "correctAnswerIndex": 3,
    "explanation": "A **ball and socket joint** features the rounded head of one bone sitting in the cup of another, allowing movement in all directions."
  },
  {
    "id": "csv-37-1781102139418-23",
    "subject": "Biology",
    "questionText": "Where is immature sperm matured and stored in the male reproductive system?",
    "options": [
      "Testes",
      "Epididymis",
      "Vas deferens",
      "Seminal vesicle"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Immature sperm cells are matured and stored in the **epididymis** until ejaculation."
  },
  {
    "id": "csv-38-1781102139418-56",
    "subject": "Biology",
    "questionText": "Which hollow, pear-shaped organ serves as the home to a developing fetus during pregnancy?",
    "options": [
      "Ovary",
      "Fallopian tube",
      "Uterus",
      "Vagina"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The **uterus (womb)** is a hollow, pear-shaped organ that serves as the home for a developing fetus during pregnancy."
  },
  {
    "id": "csv-39-1781102139418-724",
    "subject": "Biology",
    "questionText": "What is the process of development of female egg cells from germ cells in the ovaries?",
    "options": [
      "Spermatogenesis",
      "Oogenesis",
      "Ovulation",
      "Menstruation"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Oogenesis** is the developmental process of female egg cells from germ cells within the ovaries."
  },
  {
    "id": "csv-40-1781102139418-284",
    "subject": "Biology",
    "questionText": "In which phase of the menstrual cycle does the ovary release a mature egg?",
    "options": [
      "Follicular phase",
      "Luteal phase",
      "Ovulation phase",
      "Menstrual phase"
    ],
    "correctAnswerIndex": 2,
    "explanation": "During the **ovulation phase** of the menstrual cycle, the ovary ruptures to release a mature egg."
  },
  {
    "id": "csv-41-1781102139418-556",
    "subject": "Biology",
    "questionText": "Which contraceptive method serves as a physical barrier and is the only one that helps prevent STIs?",
    "options": [
      "Oral pill",
      "Condom",
      "IUD",
      "Implant"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Condoms** (male and female) are the only contraceptive method that acts as a physical barrier and helps prevent sexually transmitted infections (STIs)."
  },
  {
    "id": "csv-42-1781102139418-412",
    "subject": "Biology",
    "questionText": "Which bacterial STI is caused by the overgrowth of bacteria naturally found in the vagina, often causing a fishy odor?",
    "options": [
      "Chlamydia",
      "Syphilis",
      "Gonorrhea",
      "Bacterial Vaginosis"
    ],
    "correctAnswerIndex": 3,
    "explanation": "**Bacterial Vaginosis** is a vaginal inflammation caused by the overgrowth of naturally occurring bacteria, often characterized by a fishy odor."
  },
  {
    "id": "csv-43-1781102139418-511",
    "subject": "Biology",
    "questionText": "What is the study of the transmission, causation, and control of diseases in a population?",
    "options": [
      "Pathobiology",
      "Ecology",
      "Epidemiology",
      "Demography"
    ],
    "correctAnswerIndex": 2,
    "explanation": "**Epidemiology** is the systematic study of the transmission, causation, and control of diseases within a population."
  },
  {
    "id": "csv-44-1781102139418-927",
    "subject": "Biology",
    "questionText": "Which harmful traditional practice involves the partial or total removal of external female genital organs?",
    "options": [
      "Early marriage",
      "Abduction",
      "Female Genital Mutilation",
      "Kidnapping"
    ],
    "correctAnswerIndex": 2,
    "explanation": "**Female Genital Mutilation (FGM)** is a harmful traditional practice involving the partial or total removal of external female genital organs."
  },
  {
    "id": "csv-45-1781102139418-569",
    "subject": "Biology",
    "questionText": "Which stimulant drug is the active ingredient found in the leaves of the Khat plant?",
    "options": [
      "Caffeine",
      "Nicotine",
      "Cathinone",
      "Morphine"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The leaves of the **Khat plant** contain a stimulant drug called **cathinone**, which stimulates the central nervous system."
  },
  {
    "id": "csv-46-1781102139418-810",
    "subject": "Biology",
    "questionText": "Which population growth model shows an S-shaped curve as growth levels off due to limited resources?",
    "options": [
      "Exponential model",
      "Logistic growth model",
      "Linear model",
      "Static model"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The **logistic growth model** represents population growth that levels off as resources become limited, resulting in an S-shaped curve."
  },
  {
    "id": "csv-47-1781102139418-383",
    "subject": "Biology",
    "questionText": "What term describes the maximum population size that the available resources in an environment can sustain?",
    "options": [
      "Zero growth",
      "Carrying capacity",
      "Fertility rate",
      "Density-independent limit"
    ],
    "correctAnswerIndex": 1,
    "explanation": "**Carrying capacity (K)** is the maximum population size that the available resources in a given environment can sustain."
  },
  {
    "id": "csv-48-1781102139418-39",
    "subject": "Biology",
    "questionText": "What graphical representation shows the age and sex distribution of a specific population?",
    "options": [
      "Survivorship curve",
      "Growth curve",
      "Population pyramid",
      "Scatter plot"
    ],
    "correctAnswerIndex": 2,
    "explanation": "A **population pyramid** is a graphical representation used to show the age and sex distribution of a specific population."
  },
  {
    "id": "csv-49-1781102139418-175",
    "subject": "Biology",
    "questionText": "Which survivorship curve is typical of humans, where mortality is low in early years and high in older ages?",
    "options": [
      "Type I",
      "Type II",
      "Type III",
      "Type IV"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Type I survivorship curves are typical of species with low mortality in early life and high mortality in older age groups, such as humans."
  },
  {
    "id": "csv-50-1781102139418-370",
    "subject": "Biology",
    "questionText": "The dry stone terraces built by the Konso people are primarily an indigenous practice for which purpose?",
    "options": [
      "Aesthetic landscaping",
      "Marking territory",
      "Soil and water conservation",
      "Mining minerals"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The award-winning stone terraces constructed by the Konso people are an extraordinary system engineered for soil and water conservation."
  },
  {
    "id": "csv-51-1781102139418-987",
    "subject": "Chemistry",
    "questionText": "Which type of reaction proceeds only in one direction and goes to completion?",
    "options": [
      "Reversible reaction",
      "Heterogeneous reaction",
      "Irreversible reaction",
      "Dynamic reaction"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Irreversible reactions, or one-way reactions, are those in which reactants are converted to products and very little reactant is left."
  },
  {
    "id": "csv-52-1781102139418-440",
    "subject": "Chemistry",
    "questionText": "What symbol is used in a chemical equation to indicate a reversible reaction?",
    "options": [
      "Single arrow pointing right",
      "Double arrow (?)",
      "Single arrow pointing left",
      "Equal sign"
    ],
    "correctAnswerIndex": 1,
    "explanation": "A double arrow (?) indicates that a reaction is reversible and can proceed in both the forward and reverse directions."
  },
  {
    "id": "csv-53-1781102139418-849",
    "subject": "Chemistry",
    "questionText": "When is a chemical system said to be in a state of equilibrium?",
    "options": [
      "When all reactants are consumed",
      "When concentrations are equal",
      "When forward and reverse rates are equal",
      "When the reaction stops"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Equilibrium is attained when the rate of the forward reaction equals the rate of the reverse reaction."
  },
  {
    "id": "csv-54-1781102139418-438",
    "subject": "Chemistry",
    "questionText": "Which of the following is a necessary condition for a reaction to reach equilibrium?",
    "options": [
      "Open container",
      "High temperature",
      "Closed vessel",
      "Presence of a catalyst"
    ],
    "correctAnswerIndex": 2,
    "explanation": "A reaction must take place in a closed vessel to maintain equilibrium so that no substances can escape."
  },
  {
    "id": "csv-55-1781102139418-972",
    "subject": "Chemistry",
    "questionText": "In the reaction aA + bB ? cC + dD, what is the correct expression for Kc?",
    "options": [
      "[A]?[B]? / [C]?[D]?",
      "[C]?[D]? / [A]?[B]?",
      "[A][B] / [C][D]",
      "[C][D] / [A][B]"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The equilibrium constant Kc is the ratio of product concentrations to reactant concentrations, each raised to the power of its coefficient."
  },
  {
    "id": "csv-56-1781102139418-653",
    "subject": "Chemistry",
    "questionText": "For a reaction involving only gases, how is the constant expressed in partial pressures?",
    "options": [
      "Kc",
      "Kq",
      "Kp",
      "Qc"
    ],
    "correctAnswerIndex": 2,
    "explanation": "When all reactants and products are gases, their concentrations can be expressed as partial pressures, denoted as Kp."
  },
  {
    "id": "csv-57-1781102139418-54",
    "subject": "Chemistry",
    "questionText": "In a heterogeneous equilibrium, which species are omitted from the expression?",
    "options": [
      "Gases",
      "Aqueous solutions",
      "Pure solids and pure liquids",
      "All reactants"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The concentrations of pure solids and pure liquids are constant and therefore not included in the equilibrium expression."
  },
  {
    "id": "csv-58-1781102139418-321",
    "subject": "Chemistry",
    "questionText": "What is the relationship between Kp and Kc (where ?n is gas mole change)?",
    "options": [
      "Kp = Kc(RT)??",
      "Kp = Kc / (RT)??",
      "Kc = Kp(RT)??",
      "Kp = Kc + RT"
    ],
    "correctAnswerIndex": 0,
    "explanation": "The relationship is given by the equation Kp = Kc(RT)??, where ?n is the moles of gaseous products minus gaseous reactants."
  },
  {
    "id": "csv-59-1781102139418-425",
    "subject": "Chemistry",
    "questionText": "If the value of Kc is very large (e.g. > 10?), what does it indicate?",
    "options": [
      "Reaction proceeds slightly",
      "Reaction goes to completion",
      "Reaction is at start",
      "Reaction is slow"
    ],
    "correctAnswerIndex": 1,
    "explanation": "A very large Kc indicates the mixture consists mainly of products and the reaction goes near to completion."
  },
  {
    "id": "csv-60-1781102139418-745",
    "subject": "Chemistry",
    "questionText": "What is the purpose of calculating the reaction quotient (Qc)?",
    "options": [
      "Determine activation energy",
      "Identify the catalyst",
      "Predict reaction direction",
      "Calculate reaction rate"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Qc is compared with Kc to determine if a system is at equilibrium and, if not, which way the reaction will shift."
  },
  {
    "id": "csv-61-1781102139418-945",
    "subject": "Chemistry",
    "questionText": "If Qc < Kc, in which direction will the reaction proceed?",
    "options": [
      "Toward the reactants",
      "It will stop",
      "Toward the products",
      "It remains unchanged"
    ],
    "correctAnswerIndex": 2,
    "explanation": "When Qc is less than Kc, the reaction proceeds to the right to form more products until equilibrium is established."
  },
  {
    "id": "csv-62-1781102139418-533",
    "subject": "Chemistry",
    "questionText": "What happens if the concentration of a reactant is increased at equilibrium?",
    "options": [
      "Shifts to the left",
      "Shifts to the right",
      "Kc increases",
      "The reaction stops"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Increasing reactant concentration causes the system to consume the added substance, shifting equilibrium to the product side."
  },
  {
    "id": "csv-63-1781102139419-994",
    "subject": "Chemistry",
    "questionText": "How does an increase in pressure affect equilibrium involving different gas moles?",
    "options": [
      "Shifts to more moles",
      "Shifts to fewer moles",
      "Decreases reaction rate",
      "Has no effect"
    ],
    "correctAnswerIndex": 1,
    "explanation": "An increase in pressure (by volume decrease) shifts equilibrium toward the side with the smaller number of gaseous molecules."
  },
  {
    "id": "csv-64-1781102139419-895",
    "subject": "Chemistry",
    "questionText": "For an endothermic reaction, how does increasing temperature affect equilibrium?",
    "options": [
      "Shifts to the left",
      "Shifts to the right",
      "Decreases Kc",
      "Has no effect"
    ],
    "correctAnswerIndex": 1,
    "explanation": "For endothermic reactions, adding heat acts like adding a reactant, shifting equilibrium toward the products."
  },
  {
    "id": "csv-65-1781102139419-161",
    "subject": "Chemistry",
    "questionText": "What effect does a catalyst have on the position of chemical equilibrium?",
    "options": [
      "Shifts it to the right",
      "Shifts it to the left",
      "No effect on position",
      "Increases product yield"
    ],
    "correctAnswerIndex": 2,
    "explanation": "A catalyst increases the rate at which equilibrium is reached but does not change the position or the value of Kc."
  },
  {
    "id": "csv-66-1781102139419-975",
    "subject": "Chemistry",
    "questionText": "Which industrial process is used for the manufacture of ammonia?",
    "options": [
      "Contact process",
      "Solvay process",
      "Haber process",
      "Ostwald process"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The Haber process is the industrial method used to convert atmospheric nitrogen and hydrogen into ammonia."
  },
  {
    "id": "csv-67-1781102139419-74",
    "subject": "Chemistry",
    "questionText": "What catalyst is commonly used in the Haber process?",
    "options": [
      "Vanadium pentoxide",
      "Platinum",
      "Iron",
      "Nickel"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Iron (often with promoters) is used as a catalyst in the Haber process to speed up the reaction."
  },
  {
    "id": "csv-68-1781102139419-435",
    "subject": "Chemistry",
    "questionText": "The Contact process is used for the industrial production of which chemical?",
    "options": [
      "Ammonia",
      "Nitric acid",
      "Sulphuric acid",
      "Hydrochloric acid"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The Contact process involves the catalytic oxidation of sulphur dioxide to produce sulphuric acid."
  },
  {
    "id": "csv-69-1781102139419-356",
    "subject": "Chemistry",
    "questionText": "What catalyst is used in the Contact process to convert SO? to SO??",
    "options": [
      "Iron",
      "Nickel",
      "Vanadium pentoxide",
      "Palladium"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Vanadium (V) oxide (V?O?) is the catalyst used commercially for the oxidation of SO? to SO?."
  },
  {
    "id": "csv-70-1781102139419-25",
    "subject": "Chemistry",
    "questionText": "In the reaction N?(g) + 3H?(g) ? 2NH?(g), what is the value of ?n?",
    "options": [
      "-2",
      "2",
      "4",
      "0"
    ],
    "correctAnswerIndex": 0,
    "explanation": "?n is the moles of gaseous products (2) minus the moles of gaseous reactants (1 + 3 = 4), which is 2 - 4 = -2."
  },
  {
    "id": "csv-71-1781102139419-667",
    "subject": "Chemistry",
    "questionText": "If Kc = 1 for a reaction, what can be said about the equilibrium mixture?",
    "options": [
      "Only products present",
      "Only reactants present",
      "Significant amounts of both",
      "Reaction hasn't started"
    ],
    "correctAnswerIndex": 2,
    "explanation": "A Kc value of 1 indicates that reactants and products are present in roughly equal amounts."
  },
  {
    "id": "csv-72-1781102139419-754",
    "subject": "Chemistry",
    "questionText": "Why is the concentration of a pure solid ignored in the Kc expression?",
    "options": [
      "Concentration is zero",
      "Concentration is constant",
      "It is not a reactant",
      "It is not a gas"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The molar concentration of a pure solid is constant at a given temperature and is included within Kc."
  },
  {
    "id": "csv-73-1781102139419-424",
    "subject": "Chemistry",
    "questionText": "In the Haber process, how is the yield increased via Le Chateliers principle?",
    "options": [
      "Removing NH? as it forms",
      "Decreasing pressure",
      "Increasing volume",
      "Using an open vessel"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Continuously removing ammonia causes the equilibrium to shift to the right to produce more product."
  },
  {
    "id": "csv-74-1781102139419-285",
    "subject": "Chemistry",
    "questionText": "What happens to the reverse reaction rate as product concentration increases?",
    "options": [
      "It decreases",
      "It remains constant",
      "It increases",
      "It stops"
    ],
    "correctAnswerIndex": 2,
    "explanation": "As product concentration increases, more collisions occur between product molecules, increasing the reverse reaction rate."
  },
  {
    "id": "csv-75-1781102139419-429",
    "subject": "Chemistry",
    "questionText": "Which of the following describes a dynamic equilibrium?",
    "options": [
      "The reaction stops",
      "Continual interconversion",
      "Rapidly changing levels",
      "Open vessel required"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Dynamic equilibrium means forward and reverse reactions occur at the same rate, so concentrations remain constant."
  },
  {
    "id": "csv-76-1781102139419-182",
    "subject": "Chemistry",
    "questionText": "What is the functional group of an alcohol?",
    "options": [
      "Carbonyl group",
      "Hydroxyl group (-OH)",
      "Carboxyl group",
      "Alkoxy group"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Alcohols are organic compounds where one or more hydrogen atoms are replaced by a hydroxyl group (-OH)."
  },
  {
    "id": "csv-77-1781102139419-33",
    "subject": "Chemistry",
    "questionText": "How are alcohols classified if they contain two hydroxyl groups?",
    "options": [
      "Monohydric",
      "Dihydric",
      "Trihydric",
      "Polyhydric"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Dihydric alcohols, also called glycols or diols, contain two hydroxyl groups per molecule."
  },
  {
    "id": "csv-78-1781102139419-121",
    "subject": "Chemistry",
    "questionText": "Which alcohol is found in all alcoholic beverages?",
    "options": [
      "Methanol",
      "Propanol",
      "Ethanol",
      "Butanol"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Ethanol (ethyl alcohol) is the specific alcohol present in beverages like 'Tella', 'Tej', and beer."
  },
  {
    "id": "csv-79-1781102139419-19",
    "subject": "Chemistry",
    "questionText": "What is a primary (1) alcohol?",
    "options": [
      "OH on a tertiary carbon",
      "OH on a primary carbon",
      "OH on a benzene ring",
      "OH in a carboxyl group"
    ],
    "correctAnswerIndex": 1,
    "explanation": "In a primary alcohol, the carbon carrying the -OH group is attached to only one other carbon atom."
  },
  {
    "id": "csv-80-1781102139419-710",
    "subject": "Chemistry",
    "questionText": "Which of the following alcohols is a trihydric alcohol?",
    "options": [
      "Ethanol",
      "Ethane-1,2-diol",
      "Glycerol",
      "2-Propanol"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Propane-1,2,3-triol, commonly known as glycerol, contains three hydroxyl groups."
  },
  {
    "id": "csv-81-1781102139419-279",
    "subject": "Chemistry",
    "questionText": "Why do alcohols have higher boiling points than similar alkanes?",
    "options": [
      "Van der Waals forces",
      "Ionic bonding",
      "Hydrogen bonding",
      "Covalent bonding"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Alcohols form intermolecular hydrogen bonds due to the polar -OH group, leading to higher boiling points."
  },
  {
    "id": "csv-82-1781102139419-455",
    "subject": "Chemistry",
    "questionText": "What is the product of the catalytic hydration of ethene?",
    "options": [
      "Methanol",
      "Ethanol",
      "Ethanal",
      "Ethanoic acid"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The hydration of ethene with steam in the presence of an acid catalyst (H?PO?) produces ethanol."
  },
  {
    "id": "csv-83-1781102139420-495",
    "subject": "Chemistry",
    "questionText": "Which enzyme converts glucose into ethanol and CO? during fermentation?",
    "options": [
      "Invertase",
      "Maltase",
      "Zymase",
      "Diastase"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Zymase is the enzyme that catalyzes the fermentation of glucose into ethanol and carbon dioxide."
  },
  {
    "id": "csv-84-1781102139420-864",
    "subject": "Chemistry",
    "questionText": "What is the product of the catalytic oxidation of a primary alcohol?",
    "options": [
      "Ketone",
      "Ether",
      "Carboxylic acid",
      "Alkane"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Primary alcohols are oxidized first to aldehydes and then to carboxylic acids by strong oxidizing agents."
  },
  {
    "id": "csv-85-1781102139420-605",
    "subject": "Chemistry",
    "questionText": "Oxidation of a secondary alcohol yields which type of compound?",
    "options": [
      "Aldehyde",
      "Ketone",
      "Carboxylic acid",
      "Ether"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Secondary alcohols are oxidized to form ketones."
  },
  {
    "id": "csv-86-1781102139420-577",
    "subject": "Chemistry",
    "questionText": "Why are tertiary alcohols generally resistant to oxidation?",
    "options": [
      "No H on the C-OH carbon",
      "They are too bulky",
      "Too many alkyl groups",
      "They are non-polar"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Oxidation requires a hydrogen atom to be attached to the carbon bearing the hydroxyl group; tertiary alcohols lack this."
  },
  {
    "id": "csv-87-1781102139420-532",
    "subject": "Chemistry",
    "questionText": "What is the functional group of an ether?",
    "options": [
      "-OH",
      "-CHO",
      "-O-",
      "-CO-"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Ethers are compounds in which an oxygen atom is bonded to two alkyl or aryl substituents (R-O-R')."
  },
  {
    "id": "csv-88-1781102139420-765",
    "subject": "Chemistry",
    "questionText": "How do ether boiling points compare to comparable alcohols?",
    "options": [
      "Ethers are higher",
      "They are equal",
      "Ethers are much lower",
      "Ethers are slightly higher"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Ethers cannot form hydrogen bonds with each other, resulting in lower boiling points than corresponding alcohols."
  },
  {
    "id": "csv-89-1781102139420-607",
    "subject": "Chemistry",
    "questionText": "Which functional group consists of a C=O double bond?",
    "options": [
      "Hydroxyl",
      "Alkoxy",
      "Carbonyl",
      "Carboxyl"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The carbonyl group is characterized by a carbon atom double-bonded to an oxygen atom."
  },
  {
    "id": "csv-90-1781102139420-163",
    "subject": "Chemistry",
    "questionText": "What is the IUPAC suffix used for naming aldehydes?",
    "options": [
      "-ol",
      "-one",
      "-al",
      "-oic acid"
    ],
    "correctAnswerIndex": 2,
    "explanation": "In the IUPAC system, aldehydes are named by replacing the '-e' of the parent alkane with the suffix '-al'."
  },
  {
    "id": "csv-91-1781102139420-173",
    "subject": "Chemistry",
    "questionText": "What is the simplest ketone?",
    "options": [
      "Methanone",
      "Ethanone",
      "Propanone (Acetone)",
      "Butanone"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Propanone, commonly known as acetone, is the simplest member of the ketone family."
  },
  {
    "id": "csv-92-1781102139420-305",
    "subject": "Chemistry",
    "questionText": "Which functional group is found in carboxylic acids?",
    "options": [
      "-OH",
      "-CHO",
      "-CO-",
      "-COOH"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Carboxylic acids contain the carboxyl group (-COOH), a carbonyl and hydroxyl group on the same carbon."
  },
  {
    "id": "csv-93-1781102139420-234",
    "subject": "Chemistry",
    "questionText": "What is the common name for methanoic acid?",
    "options": [
      "Acetic acid",
      "Formic acid",
      "Propionic acid",
      "Butyric acid"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Methanoic acid is commonly called formic acid because it was first isolated from ants (Formica)."
  },
  {
    "id": "csv-94-1781102139420-222",
    "subject": "Chemistry",
    "questionText": "Which acid is found in vinegar?",
    "options": [
      "Formic acid",
      "Acetic acid",
      "Oxalic acid",
      "Benzoic acid"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Vinegar contains approximately 8-10% ethanoic acid, commonly known as acetic acid."
  },
  {
    "id": "csv-95-1781102139420-311",
    "subject": "Chemistry",
    "questionText": "What are dicarboxylic acids?",
    "options": [
      "Acids with two carbons",
      "Acids with two OH groups",
      "Acids with two -COOH",
      "Acids with two C=O"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Dicarboxylic acids are organic acids that contain two carboxyl groups in their structure."
  },
  {
    "id": "csv-96-1781102139420-524",
    "subject": "Chemistry",
    "questionText": "What is the reaction between a carboxylic acid and alcohol called?",
    "options": [
      "Hydration",
      "Hydrolysis",
      "Esterification",
      "Hydrogenation"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Esterification is the reaction between a carboxylic acid and alcohol to produce an ester and water."
  },
  {
    "id": "csv-97-1781102139420-550",
    "subject": "Chemistry",
    "questionText": "How are unsaturated fatty acids different from saturated ones?",
    "options": [
      "More carbon atoms",
      "One or more C=C bonds",
      "Only in animals",
      "Higher melting points"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Unsaturated fatty acids contain at least one carbon-carbon double bond."
  },
  {
    "id": "csv-98-1781102139420-219",
    "subject": "Chemistry",
    "questionText": "What is the 'hardening of oils' in the food industry?",
    "options": [
      "Adding salt to oil",
      "Freezing oil",
      "Hydrogenation to fats",
      "Oxidizing oil"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Hardening of oils is the process of converting liquid oils into solid fats by adding hydrogen."
  },
  {
    "id": "csv-99-1781102139420-427",
    "subject": "Chemistry",
    "questionText": "What term describes bad odor/taste from fat oxidation?",
    "options": [
      "Esterification",
      "Fermentation",
      "Rancidity",
      "Saponification"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Rancidity refers to the chemical decomposition (often oxidation) of fats and oils leading to bad smells."
  },
  {
    "id": "csv-100-1781102139420-152",
    "subject": "Chemistry",
    "questionText": "Which esters are responsible for the fragrance of oranges?",
    "options": [
      "Isopentyl acetate",
      "Ethyl butyrate",
      "Octyl acetate",
      "Methyl anthranilate"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Octyl acetate is the ester that provides the characteristic fragrance of oranges."
  },
  {
    "id": "csv-101-1781102139420-491",
    "subject": "Physics",
    "questionText": "What is defined as the spontaneous transfer of energy from a hotter region to a cooler region?",
    "options": [
      "Temperature",
      "Internal Energy",
      "Heat",
      "Specific Heat"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Heat is the energy in transit due solely to temperature differences."
  },
  {
    "id": "csv-102-1781102139420-403",
    "subject": "Physics",
    "questionText": "Which state is reached when two objects in thermal contact exchange no net heat?",
    "options": [
      "Boiling point",
      "Thermal equilibrium",
      "Critical point",
      "Triple point"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Thermal equilibrium occurs when temperatures balance and net heat transfer stops."
  },
  {
    "id": "csv-103-1781102139420-778",
    "subject": "Physics",
    "questionText": "What is the sum of internal kinetic energy and internal potential energy in a substance?",
    "options": [
      "Heat",
      "Absolute Zero",
      "Internal Energy",
      "Thermodynamic work"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Internal energy includes molecular kinetic energy and potential energy from attractive forces."
  },
  {
    "id": "csv-104-1781102139420-324",
    "subject": "Physics",
    "questionText": "Which mechanism transfers heat through direct collisions of neighboring particles?",
    "options": [
      "Radiation",
      "Convection",
      "Sublimation",
      "Conduction"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Conduction involves heat transmission via collisions between atoms or molecules."
  },
  {
    "id": "csv-105-1781102139421-776",
    "subject": "Physics",
    "questionText": "Which heat transfer method involves the movement of fluid currents?",
    "options": [
      "Conduction",
      "Radiation",
      "Convection",
      "Evaporation"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Convection is heat transfer due to the bulk movement of a fluid."
  },
  {
    "id": "csv-106-1781102139421-644",
    "subject": "Physics",
    "questionText": "Which mechanism of heat transfer does not require a medium for transmission?",
    "options": [
      "Conduction",
      "Convection",
      "Radiation",
      "Calorimetry"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Radiation occurs via electromagnetic waves and can travel through a vacuum."
  },
  {
    "id": "csv-107-1781102139421-373",
    "subject": "Physics",
    "questionText": "What is the heat required to change the temperature of an object by 1C or 1 K?",
    "options": [
      "Latent Heat",
      "Specific Heat",
      "Heat Capacity",
      "Thermal Expansion"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Heat capacity is the ratio of heat transferred to the resulting change in temperature."
  },
  {
    "id": "csv-108-1781102139421-723",
    "subject": "Physics",
    "questionText": "What is the specific heat capacity of water at 15C?",
    "options": [
      "900 J/kgC",
      "4186 J/kgC",
      "128 J/kgC",
      "2090 J/kgC"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Water has a high specific heat capacity of 4186 J/kgC."
  },
  {
    "id": "csv-109-1781102139421-337",
    "subject": "Physics",
    "questionText": "How is the coefficient of area expansion (?) related to the linear coefficient (?)?",
    "options": [
      "? = ?",
      "? = 3?",
      "? = 0.5?",
      "? = 2?"
    ],
    "correctAnswerIndex": 3,
    "explanation": "The area expansion coefficient is approximately twice the linear expansion coefficient."
  },
  {
    "id": "csv-110-1781102139421-619",
    "subject": "Physics",
    "questionText": "At what temperature does water reach its maximum density?",
    "options": [
      "0C",
      "100C",
      "4C",
      "-4C"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Water's volume decreases as it is heated from 0C to 4C, where it is most dense."
  },
  {
    "id": "csv-111-1781102139421-696",
    "subject": "Physics",
    "questionText": "What is the energy absorbed or released during a phase change at constant temperature?",
    "options": [
      "Specific Heat",
      "Internal Energy",
      "Latent Heat",
      "Kinetic Energy"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Latent heat is the energy involved in state changes without temperature variation."
  },
  {
    "id": "csv-112-1781102139421-88",
    "subject": "Physics",
    "questionText": "What is the heat required to change 1 kg of a substance from solid to liquid?",
    "options": [
      "Latent heat of fusion",
      "Latent heat of vaporization",
      "Specific heat capacity",
      "Boiling point"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Latent heat of fusion is the energy needed for a unit mass to melt."
  },
  {
    "id": "csv-113-1781102139421-287",
    "subject": "Physics",
    "questionText": "What is the process of a solid changing directly into a vapor?",
    "options": [
      "Fusion",
      "Condensation",
      "Sublimation",
      "Vaporization"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Sublimation is a phase change from solid to gas without becoming a liquid."
  },
  {
    "id": "csv-114-1781102139421-130",
    "subject": "Physics",
    "questionText": "Which point on a phase diagram allows all three phases to coexist in equilibrium?",
    "options": [
      "Critical point",
      "Triple point",
      "Boiling point",
      "Melting point"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The triple point is the unique P-T combination where solid, liquid, and gas coexist."
  },
  {
    "id": "csv-115-1781102139421-287",
    "subject": "Physics",
    "questionText": "In an isolated system, what is the fundamental principle of calorimetry?",
    "options": [
      "Q_lost = Q_gained",
      "Work = Heat",
      "E = mc",
      "PV = nRT"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Calorimetry relies on the conservation of energy where heat lost equals heat gained."
  },
  {
    "id": "csv-116-1781102139421-623",
    "subject": "Physics",
    "questionText": "What formula calculates the energy supplied by an electrical heater in calorimetry?",
    "options": [
      "Q = mL",
      "E = Pt",
      "V = IR",
      "P = IV"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The energy E is the product of the heater's power P and time t."
  },
  {
    "id": "csv-117-1781102139421-479",
    "subject": "Physics",
    "questionText": "Above what point do the properties of gas and liquid phases merge into one?",
    "options": [
      "Triple point",
      "Boiling point",
      "Critical point",
      "Absolute zero"
    ],
    "correctAnswerIndex": 2,
    "explanation": "At the critical point, phase boundaries disappear and a supercritical fluid forms."
  },
  {
    "id": "csv-118-1781102139421-331",
    "subject": "Physics",
    "questionText": "What is the magnitude of the elementary charge of an electron?",
    "options": [
      "1.0 C",
      "9.0 x 10? C",
      "1.6 x 10?? C",
      "6.25 x 10? C"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The smallest unit of charge is approximately 1.6 x 10?? C."
  },
  {
    "id": "csv-119-1781102139421-961",
    "subject": "Physics",
    "questionText": "According to Coulomb's Law, what happens to the force if the distance between charges doubles?",
    "options": [
      "It doubles",
      "It is halved",
      "It quadruples",
      "It is one-fourth"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Force is inversely proportional to the square of the distance (1/r)."
  },
  {
    "id": "csv-120-1781102139421-834",
    "subject": "Physics",
    "questionText": "How is electric field strength (E) defined at a point?",
    "options": [
      "Force times charge",
      "Force per unit charge",
      "Potential per distance",
      "Flux per area"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Electric field strength is the electrostatic force per unit positive charge."
  },
  {
    "id": "csv-121-1781102139421-71",
    "subject": "Physics",
    "questionText": "Which of the following is NOT a property of electric field lines?",
    "options": [
      "They never cross",
      "They begin on positive charges",
      "They are parallel to surfaces",
      "They indicate field strength"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Electric field lines are always perpendicular to the surface of a charged body."
  },
  {
    "id": "csv-122-1781102139421-71",
    "subject": "Physics",
    "questionText": "What does electric flux measure?",
    "options": [
      "Total charge",
      "Electric potential",
      "Field lines through an area",
      "Resistance"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Electric flux is a measure of field lines crossing a given surface area."
  },
  {
    "id": "csv-123-1781102139421-287",
    "subject": "Physics",
    "questionText": "What is the SI unit of electric potential?",
    "options": [
      "Ampere",
      "Ohm",
      "Joule",
      "Volt"
    ],
    "correctAnswerIndex": 3,
    "explanation": "The SI unit for electric potential and potential difference is the Volt (V)."
  },
  {
    "id": "csv-124-1781102139421-297",
    "subject": "Physics",
    "questionText": "What is the relationship between potential difference and electric field in a uniform field?",
    "options": [
      "?V = E/d",
      "?V = Ed",
      "?V = E + d",
      "?V = qE"
    ],
    "correctAnswerIndex": 1,
    "explanation": "In a uniform field, potential difference is the product of field strength and distance."
  },
  {
    "id": "csv-125-1781102139421-476",
    "subject": "Physics",
    "questionText": "What are surfaces where every point has the same electric potential called?",
    "options": [
      "Isotonic surfaces",
      "Equipotential surfaces",
      "Magnetic surfaces",
      "Conductors"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Equipotential surfaces connect points of equal potential; work along them is zero."
  },
  {
    "id": "csv-126-1781102139421-988",
    "subject": "Physics",
    "questionText": "What is defined as the rate of flow of charges through a conductor?",
    "options": [
      "Resistance",
      "Potential",
      "Capacitance",
      "Electric current"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Current is the time rate of change of charge flow (I = ?q/?t)."
  },
  {
    "id": "csv-127-1781102139422-566",
    "subject": "Physics",
    "questionText": "What is the average velocity of free electrons moving through a conductor?",
    "options": [
      "Light velocity",
      "Terminal velocity",
      "Drift velocity",
      "Escape velocity"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Drift velocity is the average velocity electrons attain under an electric field."
  },
  {
    "id": "csv-128-1781102139422-627",
    "subject": "Physics",
    "questionText": "Which law states current is directly proportional to potential difference at constant temperature?",
    "options": [
      "Coulomb's Law",
      "Kirchhoff's Law",
      "Ohm's Law",
      "Faraday's Law"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Ohm's Law states V = IR for ohmic conductors."
  },
  {
    "id": "csv-129-1781102139422-24",
    "subject": "Physics",
    "questionText": "In a series circuit, which quantity is the same through all resistors?",
    "options": [
      "Voltage",
      "Resistance",
      "Power",
      "Current"
    ],
    "correctAnswerIndex": 3,
    "explanation": "A series circuit provides a single path, so current is identical everywhere."
  },
  {
    "id": "csv-130-1781102139422-148",
    "subject": "Physics",
    "questionText": "What is the equivalent resistance for three resistors in parallel?",
    "options": [
      "R = R1+R2+R3",
      "1/R = 1/R1 + 1/R2 + 1/R3",
      "R = R1 x R2 / R3",
      "R = (R1+R2)/R3"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Parallel resistance is found by summing the reciprocals of individual resistances."
  },
  {
    "id": "csv-131-1781102139422-555",
    "subject": "Physics",
    "questionText": "Which instrument must be connected in series to measure current?",
    "options": [
      "Voltmeter",
      "Galvanometer",
      "Ammeter",
      "Potentiometer"
    ],
    "correctAnswerIndex": 2,
    "explanation": "An ammeter measures current and must be placed in the flow path (series)."
  },
  {
    "id": "csv-132-1781102139422-62",
    "subject": "Physics",
    "questionText": "Which rule states the total current entering a junction equals the current leaving it?",
    "options": [
      "Kirchhoff's Loop Rule",
      "Kirchhoff's Junction Rule",
      "Ohm's Law",
      "Lenz's Law"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The junction rule is based on the law of conservation of charge."
  },
  {
    "id": "csv-133-1781102139422-422",
    "subject": "Physics",
    "questionText": "What is the SI unit of capacitance?",
    "options": [
      "Henry",
      "Farad",
      "Tesla",
      "Weber"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Capacitance is measured in Farads (F), defined as 1 Coulomb per Volt."
  },
  {
    "id": "csv-134-1781102139422-353",
    "subject": "Physics",
    "questionText": "What is the effect of inserting a dielectric into a capacitor?",
    "options": [
      "Capacitance decreases",
      "Capacitance increases",
      "Charge is lost",
      "Voltage increases"
    ],
    "correctAnswerIndex": 1,
    "explanation": "A dielectric increases the capacitance by a factor of the dielectric constant (k)."
  },
  {
    "id": "csv-135-1781102139422-47",
    "subject": "Physics",
    "questionText": "Which particles are collectively known as nucleons?",
    "options": [
      "Electrons and protons",
      "Protons and neutrons",
      "Neutrons and electrons",
      "Protons and photons"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Protons and neutrons are the constituents of the nucleus, called nucleons."
  },
  {
    "id": "csv-136-1781102139422-79",
    "subject": "Physics",
    "questionText": "What are atoms with the same number of protons but different neutrons called?",
    "options": [
      "Isomers",
      "Isobars",
      "Isotopes",
      "Allotropes"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Isotopes are versions of an element that differ only in neutron count."
  },
  {
    "id": "csv-137-1781102139422-367",
    "subject": "Physics",
    "questionText": "What is the approximate range of the strong nuclear force?",
    "options": [
      "Infinite",
      "10?? m",
      "10?? m",
      "1 meter"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The strong force is very short-ranged, acting over about 10?? meters."
  },
  {
    "id": "csv-138-1781102139422-964",
    "subject": "Physics",
    "questionText": "What is the difference between the mass of a nucleus and its individual nucleons?",
    "options": [
      "Binding energy",
      "Mass defect",
      "Atomic mass",
      "Isotope mass"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Mass defect is the \"missing mass\" converted to energy during nucleus formation."
  },
  {
    "id": "csv-139-1781102139422-877",
    "subject": "Physics",
    "questionText": "Which equation relates mass defect to nuclear binding energy?",
    "options": [
      "F = ma",
      "P = IV",
      "V = IR",
      "E = mc"
    ],
    "correctAnswerIndex": 3,
    "explanation": "Einstein's equation E = mc shows mass-energy equivalence."
  },
  {
    "id": "csv-140-1781102139422-167",
    "subject": "Physics",
    "questionText": "Which radiation consists of two protons and two neutrons?",
    "options": [
      "Beta minus",
      "Alpha",
      "Gamma",
      "X-ray"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Alpha particles are helium nuclei emitted from unstable heavy atoms."
  },
  {
    "id": "csv-141-1781102139422-318",
    "subject": "Physics",
    "questionText": "What happens to the atomic number (Z) during beta minus decay?",
    "options": [
      "Decreases by 1",
      "Increases by 1",
      "Decreases by 2",
      "Remains the same"
    ],
    "correctAnswerIndex": 1,
    "explanation": "In beta minus decay, a neutron becomes a proton, increasing Z by 1."
  },
  {
    "id": "csv-142-1781102139422-853",
    "subject": "Physics",
    "questionText": "Which type of radiation has the highest penetrating power?",
    "options": [
      "Alpha",
      "Beta",
      "Gamma",
      "Neutron"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Gamma rays are high-energy photons with very high penetration."
  },
  {
    "id": "csv-143-1781102139422-290",
    "subject": "Physics",
    "questionText": "Which unit describes the biological effect of radiation?",
    "options": [
      "Gray",
      "Becquerel",
      "Rad",
      "Sievert"
    ],
    "correctAnswerIndex": 3,
    "explanation": "The Sievert (Sv) represents the equivalent biological effect of radiation."
  },
  {
    "id": "csv-144-1781102139422-124",
    "subject": "Physics",
    "questionText": "What is the time required for half of a radioactive sample to decay?",
    "options": [
      "Lifetime",
      "Mean life",
      "Half-life",
      "Decay constant"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Half-life is the interval after which half the original nuclei remain."
  },
  {
    "id": "csv-145-1781102139422-35",
    "subject": "Physics",
    "questionText": "What is the SI unit of radioactivity (activity)?",
    "options": [
      "Curie",
      "Sievert",
      "Becquerel",
      "Gray"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The Becquerel (Bq) is defined as one decay per second."
  },
  {
    "id": "csv-146-1781102139422-155",
    "subject": "Physics",
    "questionText": "Which isotope is primarily used for radiocarbon dating?",
    "options": [
      "Carbon-12",
      "Carbon-13",
      "Carbon-14",
      "Uranium-238"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Carbon-14 dating is used to determine the age of biological tissues."
  },
  {
    "id": "csv-147-1781102139422-406",
    "subject": "Physics",
    "questionText": "What is the splitting of a heavy nucleus into smaller fragments called?",
    "options": [
      "Nuclear fission",
      "Radioactive decay",
      "Nuclear fission (duplicate but solid)",
      "Ionization"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Fission is the process of splitting heavy nuclei like U-235."
  },
  {
    "id": "csv-148-1781102139422-909",
    "subject": "Physics",
    "questionText": "What is the primary source of energy in the sun?",
    "options": [
      "Nuclear fission",
      "Chemical combustion",
      "Nuclear fusion",
      "Gravity"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The sun's energy comes from hydrogen nuclei fusing into helium."
  },
  {
    "id": "csv-149-1781102139422-300",
    "subject": "Physics",
    "questionText": "Which type of nuclear reactor is used primarily as a neutron source?",
    "options": [
      "Power reactor",
      "Research reactor",
      "Breeder reactor",
      "Fusion reactor"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Research reactors are non-power reactors used for neutron production."
  },
  {
    "id": "csv-150-1781102139422-280",
    "subject": "Physics",
    "questionText": "What are the three main radiation protection principles?",
    "options": [
      "Heat, light, sound",
      "Time, distance, shielding",
      "Alpha, beta, gamma",
      "Mass, length, time"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Minimizing time, maximizing distance, and using shielding are key safety rules."
  },
  {
    "id": "csv-151-1781102139422-268",
    "subject": "Maths",
    "questionText": "Which of the following is considered a scalar quantity?",
    "options": [
      "Velocity",
      "Force",
      "Time",
      "Displacement"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Scalars are physical quantities expressed by magnitude without any mention of direction. Time is a scalar."
  },
  {
    "id": "csv-152-1781102139422-603",
    "subject": "Maths",
    "questionText": "What is the coordinate form of a vector with initial point P(1, 2) and terminal point Q(6, 7)?",
    "options": [
      "(7, 9)",
      "(5, 5)",
      "(6, 7)",
      "(1, 2)"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The vector PQ is found by subtracting the initial coordinates from the terminal coordinates: $(6-1, 7-2) = (5, 5)$."
  },
  {
    "id": "csv-153-1781102139422-43",
    "subject": "Maths",
    "questionText": "Which property states that for any two vectors u and v, $u + v = v + u$?",
    "options": [
      "Associative",
      "Commutative",
      "Identity",
      "Distributive"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The commutative property of vector addition states that the order of addition does not change the sum."
  },
  {
    "id": "csv-154-1781102139422-576",
    "subject": "Maths",
    "questionText": "What is the norm (magnitude) of the vector $u = (3, -3)$?",
    "options": [
      "6",
      "0",
      "$3\\sqrt{2}$",
      "18"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The norm of $u = (x, y)$ is $\\sqrt{x^2 + y^2}$. Here, $\\sqrt{3^2 + (-3)^2} = \\sqrt{18} = 3\\sqrt{2}$."
  },
  {
    "id": "csv-155-1781102139422-530",
    "subject": "Maths",
    "questionText": "A unit vector is a vector whose magnitude is equal to:",
    "options": [
      "0",
      "1",
      "-1",
      "Any integer"
    ],
    "correctAnswerIndex": 1,
    "explanation": "By definition, any vector that has a magnitude equal to 1 is called a unit vector."
  },
  {
    "id": "csv-156-1781102139422-417",
    "subject": "Maths",
    "questionText": "If $u = (1, 0)$ and $v = (0, 1)$, what are these vectors called?",
    "options": [
      "Zero vectors",
      "Orthogonal unit vectors",
      "Parallel vectors",
      "Equal vectors"
    ],
    "correctAnswerIndex": 1,
    "explanation": "These are the standard unit vectors $i$ and $j$, which are perpendicular (orthogonal) and have magnitude 1."
  },
  {
    "id": "csv-157-1781102139422-52",
    "subject": "Maths",
    "questionText": "What is the dot product of vectors $u = (5, 3)$ and $v = (7, -2)$?",
    "options": [
      "29",
      "41",
      "10",
      "35"
    ],
    "correctAnswerIndex": 0,
    "explanation": "The dot product $u \\cdot v = u_1v_1 + u_2v_2$. Here, $5(7) + 3(-2) = 35 - 6 = 29$."
  },
  {
    "id": "csv-158-1781102139422-627",
    "subject": "Maths",
    "questionText": "If the dot product of two non-zero vectors is zero, the vectors are:",
    "options": [
      "Parallel",
      "Equal",
      "Orthogonal",
      "Collinear"
    ],
    "correctAnswerIndex": 2,
    "explanation": "If the vectors $u$ and $v$ are perpendicular or orthogonal, then $u \\cdot v = 0$ because $\\cos(90^{\\circ}) = 0$."
  },
  {
    "id": "csv-159-1781102139422-873",
    "subject": "Maths",
    "questionText": "What is the result of the cross product $i \\times j$?",
    "options": [
      "$j$",
      "$i$",
      "$k$",
      "$-k$"
    ],
    "correctAnswerIndex": 2,
    "explanation": "According to the standard unit vector cross product rules, $i \\times j = k$."
  },
  {
    "id": "csv-160-1781102139422-846",
    "subject": "Maths",
    "questionText": "The magnitude of the cross product $u \\times v$ represents the area of:",
    "options": [
      "A triangle",
      "A circle",
      "A parallelogram",
      "A trapezoid"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The magnitude of the cross product represents the area of the parallelogram formed by the two vectors."
  },
  {
    "id": "csv-161-1781102139422-588",
    "subject": "Maths",
    "questionText": "What is the vector equation of a line passing through $R_0$ with direction vector $v$?",
    "options": [
      "$r = r_0 + tv$",
      "$r = r_0 - tv$",
      "$r = t(r_0 + v)$",
      "$r = r_0 / v$"
    ],
    "correctAnswerIndex": 0,
    "explanation": "The vector equation of a line L determined by a point $r_0$ and a direction vector $v$ is $r = r_0 + tv$."
  },
  {
    "id": "csv-162-1781102139422-228",
    "subject": "Maths",
    "questionText": "The scalar product is also commonly known as the:",
    "options": [
      "Cross product",
      "Dot product",
      "Vector product",
      "Triple product"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The scalar product of two vectors is also known as the dot product."
  },
  {
    "id": "csv-163-1781102139423-769",
    "subject": "Maths",
    "questionText": "Which formula represents the magnitude of the torque $\\tau$ about a bolt?",
    "options": [
      "\\tau = r F \\sin(\\theta)",
      "\\tau = r F \\cos(\\theta)",
      "\\tau = r F",
      "\\tau = r F / \\sin(\\theta)"
    ],
    "correctAnswerIndex": 0,
    "explanation": "Torque is the rotational equivalent of linear force, calculated as $\\tau = r F \\sin(\\theta)$."
  },
  {
    "id": "csv-164-1781102139423-145",
    "subject": "Maths",
    "questionText": "A transformation that preserves distance between any two points is called:",
    "options": [
      "Translation",
      "Reflection",
      "Rigid motion",
      "Rotation"
    ],
    "correctAnswerIndex": 2,
    "explanation": "A rigid motion is defined as a motion which preserves distance."
  },
  {
    "id": "csv-165-1781102139423-437",
    "subject": "Maths",
    "questionText": "If a translation vector is $T = (2, 3)$, what is the image of the point $A(2, 1)$?",
    "options": [
      "(0, -2)",
      "(4, 4)",
      "(6, 5)",
      "(2, 3)"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The image of $P(x, y)$ under $T(a, b)$ is $P'(x+a, y+b)$. So, $(2+2, 1+3) = (4, 4)$."
  },
  {
    "id": "csv-166-1781102139423-310",
    "subject": "Maths",
    "questionText": "In a reflection over the x-axis, the point $(x, y)$ is mapped to:",
    "options": [
      "$(-x, y)$",
      "$(y, x)$",
      "$(x, -y)$",
      "$(-x, -y)$"
    ],
    "correctAnswerIndex": 2,
    "explanation": "If $(x, y)$ is reflected in the x-axis, its image is the point $(x, -y)$."
  },
  {
    "id": "csv-167-1781102139423-311",
    "subject": "Maths",
    "questionText": "In a reflection over the line $y = x$, the point $(x, y)$ is mapped to:",
    "options": [
      "$(-y, -x)$",
      "$(y, x)$",
      "$(x, y)$",
      "$(-x, -y)$"
    ],
    "correctAnswerIndex": 1,
    "explanation": "If $(x, y)$ is reflected in the line $y = x$, then its image is the point $(y, x)$."
  },
  {
    "id": "csv-168-1781102139423-857",
    "subject": "Maths",
    "questionText": "A reflection is what kind of mapping?",
    "options": [
      "One-to-many",
      "Many-to-one",
      "One-to-one and onto",
      "Not a function"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Reflection is a one-to-one and onto mapping of the plane onto itself."
  },
  {
    "id": "csv-169-1781102139423-593",
    "subject": "Maths",
    "questionText": "A counter-clockwise rotation of $90^{\\circ}$ about the origin maps $(x, y)$ to:",
    "options": [
      "$(y, -x)$",
      "$(-x, -y)$",
      "$(-y, x)$",
      "$(x, y)$"
    ],
    "correctAnswerIndex": 2,
    "explanation": "For a rotation of $90^{\\circ}$ (\\pi/2), the point $(x, y)$ becomes $(-y, x)$."
  },
  {
    "id": "csv-170-1781102139423-509",
    "subject": "Maths",
    "questionText": "A rotation of $180^{\\circ}$ about the origin maps $(x, y)$ to:",
    "options": [
      "$(-y, x)$",
      "$(-x, -y)$",
      "$(y, -x)$",
      "$(x, -y)$"
    ],
    "correctAnswerIndex": 1,
    "explanation": "For a rotation of $180^{\\circ}$ (\\pi), the point $(x, y)$ becomes $(-x, -y)$."
  },
  {
    "id": "csv-171-1781102139423-879",
    "subject": "Maths",
    "questionText": "If a rotation $R_{\\theta}$ is the identity transformation, the angle $\\theta$ could be:",
    "options": [
      "$90^{\\circ}$",
      "$180^{\\circ}$",
      "$360^{\\circ}$",
      "$270^{\\circ}$"
    ],
    "correctAnswerIndex": 2,
    "explanation": "A rotation of $360^{\\circ}$ is the identity transformation where every point is its own image."
  },
  {
    "id": "csv-172-1781102139423-592",
    "subject": "Maths",
    "questionText": "The fixed point around which a figure is turned in a rotation is called:",
    "options": [
      "Axis of reflection",
      "Center of rotation",
      "Translation vector",
      "Invariant point"
    ],
    "correctAnswerIndex": 1,
    "explanation": "In a rotation, the point O is called the center of rotation."
  },
  {
    "id": "csv-173-1781102139423-806",
    "subject": "Maths",
    "questionText": "Which transformation moves every point along the same direction through the same distance?",
    "options": [
      "Rotation",
      "Reflection",
      "Translation",
      "Dilation"
    ],
    "correctAnswerIndex": 2,
    "explanation": "A translation occurs when every point of a figure is moved from one location to another along the same direction and distance."
  },
  {
    "id": "csv-174-1781102139423-594",
    "subject": "Maths",
    "questionText": "To find the image of a circle under a rigid motion, it is sufficient to transform its:",
    "options": [
      "Radius",
      "Circumference",
      "Center",
      "Chord"
    ],
    "correctAnswerIndex": 2,
    "explanation": "As these are rigid motions, you transform the center and keep the same radius for the image."
  },
  {
    "id": "csv-175-1781102139423-31",
    "subject": "Maths",
    "questionText": "If a point $(x, y)$ is reflected over the y-axis, the image is:",
    "options": [
      "$(x, -y)$",
      "$(-x, y)$",
      "$(-x, -y)$",
      "$(y, x)$"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Reflection in the y-axis (x=0) maps $(x, y)$ to $(-x, y)$."
  },
  {
    "id": "csv-176-1781102139423-475",
    "subject": "Maths",
    "questionText": "Data that can be measured in numerical values is called:",
    "options": [
      "Qualitative",
      "Quantitative",
      "Categorical",
      "Attribute"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Quantitative data is data whose value is measured in the form of numbers or counts."
  },
  {
    "id": "csv-177-1781102139423-51",
    "subject": "Maths",
    "questionText": "Which of the following is an example of qualitative data?",
    "options": [
      "Height",
      "Weight",
      "Eye colour",
      "Price"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Qualitative data describes non-numerical attributes or properties. Eye color is qualitative."
  },
  {
    "id": "csv-178-1781102139423-643",
    "subject": "Maths",
    "questionText": "Numerical data that includes only specific, fixed whole numbers is called:",
    "options": [
      "Continuous",
      "Discrete",
      "Qualitative",
      "Fractional"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Discrete data is a numerical type of data that includes whole, concrete numbers determined by counting."
  },
  {
    "id": "csv-179-1781102139423-761",
    "subject": "Maths",
    "questionText": "The difference between the largest and smallest values in an ungrouped data set is the:",
    "options": [
      "Mean",
      "Median",
      "Range",
      "Variance"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The range is the difference between the highest and lowest observed values."
  },
  {
    "id": "csv-180-1781102139423-385",
    "subject": "Maths",
    "questionText": "The average of the lower- and upper-class limits is known as the:",
    "options": [
      "Class width",
      "Class mark",
      "Class frequency",
      "Class boundary"
    ],
    "correctAnswerIndex": 1,
    "explanation": "The class mark (midpoint) is the average of the lower- and upper-class limits."
  },
  {
    "id": "csv-181-1781102139423-215",
    "subject": "Maths",
    "questionText": "Which graph uses lines to join the midpoints of each class interval?",
    "options": [
      "Histogram",
      "Bar chart",
      "Pie chart",
      "Frequency polygon"
    ],
    "correctAnswerIndex": 3,
    "explanation": "A frequency polygon is constructed by using lines to join the midpoints of each interval."
  },
  {
    "id": "csv-182-1781102139423-531",
    "subject": "Maths",
    "questionText": "The sum of all data items divided by the number of items is the:",
    "options": [
      "Mode",
      "Median",
      "Mean",
      "Range"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The mean is equal to the sum of the data items divided by the number of items."
  },
  {
    "id": "csv-183-1781102139423-767",
    "subject": "Maths",
    "questionText": "If a data set has two values that occur with the same greatest frequency, it is:",
    "options": [
      "Unimodal",
      "Bimodal",
      "Multimodal",
      "Non-modal"
    ],
    "correctAnswerIndex": 1,
    "explanation": "A data set with two modes is called bimodal."
  },
  {
    "id": "csv-184-1781102139423-870",
    "subject": "Maths",
    "questionText": "Which measure of position divides a data set into four equal parts?",
    "options": [
      "Deciles",
      "Percentiles",
      "Quartiles",
      "Mean"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Quartiles divide the whole data into four equal parts."
  },
  {
    "id": "csv-185-1781102139423-692",
    "subject": "Maths",
    "questionText": "The $50^{th}$ percentile ($P_{50}$) is equivalent to the:",
    "options": [
      "Mode",
      "$Q_1$",
      "Median",
      "$Q_3$"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The median corresponds to the $50^{th}$ percentile."
  },
  {
    "id": "csv-186-1781102139423-168",
    "subject": "Maths",
    "questionText": "Deciles divide a set of data into how many equal parts?",
    "options": [
      "4",
      "10",
      "100",
      "2"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Deciles divide a set of data into ten equal parts."
  },
  {
    "id": "csv-187-1781102139423-34",
    "subject": "Maths",
    "questionText": "What is the interquartile range (IQR)?",
    "options": [
      "$Q_3 + Q_1$",
      "$Q_3 / Q_1$",
      "$Q_3 - Q_1$",
      "$Q_2 - Q_1$"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The interquartile range is the difference between the upper quartile ($Q_3$) and lower quartile ($Q_1$)."
  },
  {
    "id": "csv-188-1781102139423-781",
    "subject": "Maths",
    "questionText": "The total of a frequency and all preceding frequencies is called:",
    "options": [
      "Relative frequency",
      "Cumulative frequency",
      "Class mark",
      "Modal frequency"
    ],
    "correctAnswerIndex": 1,
    "explanation": "Cumulative frequency is the total of a frequency and all frequencies until a certain class."
  },
  {
    "id": "csv-189-1781102139423-917",
    "subject": "Maths",
    "questionText": "The set of all possible outcomes of a random experiment is the:",
    "options": [
      "Event",
      "Sample space",
      "Trial",
      "Outcome"
    ],
    "correctAnswerIndex": 1,
    "explanation": "A sample space (S) is a set that contains all possible outcomes of an experiment."
  },
  {
    "id": "csv-190-1781102139423-997",
    "subject": "Maths",
    "questionText": "If an event A can occur in $m$ ways and event B in $n$ ways, the sequence occurs in:",
    "options": [
      "$m + n$ ways",
      "$m - n$ ways",
      "$m \\times n$ ways",
      "$m^n$ ways"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The multiplication principle states if events occur in series, the total ways is the product of their individual ways."
  },
  {
    "id": "csv-191-1781102139423-24",
    "subject": "Maths",
    "questionText": "What is the value of $0!$?",
    "options": [
      "0",
      "1",
      "Undefined",
      "$\\infty$"
    ],
    "correctAnswerIndex": 1,
    "explanation": "By definition of factorial, $0! = 1$."
  },
  {
    "id": "csv-192-1781102139423-239",
    "subject": "Maths",
    "questionText": "Arrangements of $n$ objects in a specific order using $r$ objects at a time is:",
    "options": [
      "A combination",
      "A permutation",
      "A sample space",
      "An event"
    ],
    "correctAnswerIndex": 1,
    "explanation": "A permutation is the arrangement of objects in a specific order."
  },
  {
    "id": "csv-193-1781102139423-664",
    "subject": "Maths",
    "questionText": "The number of ways to arrange $n$ objects in a circle is:",
    "options": [
      "$n!$",
      "$(n+1)!$",
      "$(n-1)!$",
      "$n^2$"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The number of permutations of $n$ elements in a circle is $(n-1)!$."
  },
  {
    "id": "csv-194-1781102139423-464",
    "subject": "Maths",
    "questionText": "Selecting $r$ objects from $n$ without considering the order is:",
    "options": [
      "A permutation",
      "A factorial",
      "A combination",
      "A binomial"
    ],
    "correctAnswerIndex": 2,
    "explanation": "A combination is the selection of objects where order does not matter."
  },
  {
    "id": "csv-195-1781102139424-938",
    "subject": "Maths",
    "questionText": "How many terms are in the binomial expansion of $(a + b)^n$?",
    "options": [
      "$n$",
      "$n - 1$",
      "$n + 1$",
      "$2n$"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The total number of terms in a binomial expansion is one more than the index $n$."
  },
  {
    "id": "csv-196-1781102139424-491",
    "subject": "Maths",
    "questionText": "An event that cannot happen is called:",
    "options": [
      "A simple event",
      "sure event",
      "An impossible event",
      "A compound event"
    ],
    "correctAnswerIndex": 2,
    "explanation": "An event that cannot happen is called an impossible event and is denoted by the empty set."
  },
  {
    "id": "csv-197-1781102139424-399",
    "subject": "Maths",
    "questionText": "Two events are independent if the occurrence of one:",
    "options": [
      "Prevents the other",
      "Affects the other",
      "Does not affect the other",
      "Is the same as the other"
    ],
    "correctAnswerIndex": 2,
    "explanation": "Independent events occur when one does not affect the occurrence of the other."
  },
  {
    "id": "csv-198-1781102139424-723",
    "subject": "Maths",
    "questionText": "The probability of a sure event is always:",
    "options": [
      "0",
      "0.5",
      "1",
      "100"
    ],
    "correctAnswerIndex": 2,
    "explanation": "A sure or certain event has a probability of 1."
  },
  {
    "id": "csv-199-1781102139424-540",
    "subject": "Maths",
    "questionText": "If the probability of winning is 0.25, the probability of losing is:",
    "options": [
      "0.25",
      "0.5",
      "0.75",
      "1"
    ],
    "correctAnswerIndex": 2,
    "explanation": "The sum of the probability of an event and its complement is 1. $1 - 0.25 = 0.75$."
  },
  {
    "id": "csv-200-1781102139424-80",
    "subject": "Maths",
    "questionText": "For mutually exclusive events $E_1$ and $E_2$, $P(E_1 \\cup E_2)$ equals:",
    "options": [
      "$P(E_1) \\times P(E_2)$",
      "$P(E_1) + P(E_2)$",
      "$P(E_1) - P(E_2)$",
      "1"
    ],
    "correctAnswerIndex": 1,
    "explanation": "If events are mutually exclusive, the probability of either occurring is the sum of their individual probabilities."
  }
];

/**
 * DSEU Diploma in Chemical Engineering Syllabus (Effective Academic Year 2024–25)
 * Complete structured extraction across Semesters 1–6 and evaluation criteria
 * for circumnet.com.
 */

window.CIRCUMNET_SYLLABUS = {
  meta: {
    university: 'Delhi Skill and Entrepreneurship University (DSEU)',
    program: 'Diploma in Chemical Engineering (FTD)',
    effective: 'Academic Year 2024–25',
    totalSemesters: 6,
    totalCredits: 120,
    sourcePages: 92,
    note: 'Elective slots (DSE, OEC, SEC, AEC, MDC) shown in the semester tables list selectable options; each semester column total reflects the target credit load from the official scheme.'
  },

  evaluation: {
    caWeight: 30,
    eoseWeight: 70,
    components: [
      {
        label: 'Continuous / Comprehensive Assessment (CA)',
        weight: '30%',
        details: 'Assessed out of 100 marks: 50 marks (15% weightage) for attendance, class participation, quiz, homework, Socratic seminar, or other innovative assessments; 50 marks (15% weightage) for case study, presentation, viva, project report, and practical file.'
      },
      {
        label: 'End of Semester Examination (EoSE)',
        weight: '70%',
        details: 'Duration: 3 hours · Total 100 marks · 100% syllabus coverage · Question paper pattern as decided by the Central Examination Team.'
      }
    ]
  },

  semesters: [
    {
      num: 1,
      id: 'sem-1',
      title: 'Semester 1',
      subtitle: 'Foundations of Chemical Engineering, Stoichiometry & Core Unit Operations',
      totalCredits: 20,
      electiveSlots: [
        { type: 'AEC', title: 'Ability Enhancement Course', credits: 2 },
        { type: 'MDC', title: 'Multidisciplinary Course', credits: 4 },
        { type: 'OEC & Others', title: 'Open Elective & University Courses', credits: 4 }
      ],
      courses: [
        {
          code: 'CHE-101',
          title: 'Introduction to Chemical Engineering',
          kind: 'Theory',
          type: 'DCC',
          level: '3.5',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits of level 3.0',
          objectives: [
            'Give foundational knowledge about the chemical engineering discipline.',
            'Introduce basic concepts, principles, and laws of chemical engineering and allied fields.',
            'Outline career prospects and the nature of industrial duties.'
          ],
          units: [
            { num: '1', title: 'History and the role of Chemical Engineering', hours: '8L', topics: ['1.1 Evolution of Chemical Engineering with history', '1.2 Role of Chemical Engineer', '1.3 Functional areas and achievements of Chemical Engineering', '1.4 Employment areas and nature of work in a chemical plant'] },
            { num: '2', title: 'Unit operations and Unit processes', hours: '7L', topics: ['2.1 Components of Chemical Engineering', '2.2 Description of different Unit Processes and Unit Operations', '2.3 Esterification, pyrolysis, mixing, settling and grinding'] },
            { num: '3', title: 'Flowsheets and Flow diagrams with plant layout', hours: '10L', topics: ['3.1 Role of research and development in chemical engineering', '3.2 Professional activities in chemical engineering', '3.3 Plant layout', '3.4 Introduction to flowsheets and flow diagrams', '3.5 Flowsheet and block diagram of process plants (Ostwald process, Haber process)'] },
            { num: '4', title: 'Career paths and allied branches', hours: '10L', topics: ['4.1 Potential career paths', '4.2 Biochemical and bio-molecular engineering, bioprocess diagram', '4.3 World economy of crude oil and grading of crude', '4.4 Use of °API and separation of components in petrol', '4.5 Polymerisation and its types; thermosets and thermoplastics', '4.6 Scale-up and scale-down in chemical industry'] },
            { num: '5', title: 'Responsibilities and use of software in chemical engineering', hours: '10L', topics: ['5.1 Nature of duties of a chemical engineer', '5.2 Work responsibilities and skills involved', '5.3 Basic principles of modelling and simulation', '5.4 Overview of Excel Solver, MATLAB, Design-Expert, Aspen, DWSIM & Scilab', '5.5 Future and challenges for chemical engineering as an allied stream'] }
          ],
          outcomes: [
            'Appreciate unit operations and processes that convert raw materials into value-added products.',
            'Understand flow diagram and process flowsheet representations.',
            'Recognize the significance of chemical engineering in health, energy, environment, and food.'
          ],
          books: [
            'S. K. Ghosal, S. K. Sanyal & S. Datta — Introduction to Chemical Engineering (Tata McGraw Hill)',
            'S. Pushpavanam — Introduction to Chemical Engineering (PHI Learning)',
            'W. L. Badger & J. T. Banchero — Introduction to Chemical Engineering, 6th Ed. (Tata McGraw Hill)',
            'C. E. Dryden — Outlines of Chemical Technology, ed. M. Gopala Rao & M. Sittig, 2nd Ed.'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-102',
          title: 'Chemical Process Calculation - I',
          kind: 'Theory',
          type: 'DCC',
          level: '3.5',
          ltp: '2-0-0',
          credits: 2,
          hours: 30,
          prereq: 'Attained 40 Credits of level 3.0',
          objectives: [
            'Build fundamental knowledge of unit processes, unit operations, and dimensional analysis.',
            'Apply basic chemical and physical laws to process calculations.',
            'Introduce material and energy balance thinking for chemical engineering processes.'
          ],
          units: [
            { num: '1', title: 'Basic Laws and Dimensional analysis with applications', hours: '6L', topics: ['1.1 Laws of conservation of mass, constant, multiple, and reciprocal proportions', '1.2 Mole concept, molar masses, reactant/product calculations', '1.3 Dimensional formulae and dimensional analysis of equations'] },
            { num: '2', title: 'Units Conversion and calculations', hours: '6L', topics: ['2.1 CGS, SI, and FPS unit systems', '2.2 Conversion of P, T, V and physical quantities in chemical engineering', '2.3 Concept of basis in operations and process calculations'] },
            { num: '3', title: 'Concept of Enthalpy in Processes', hours: '5L', topics: ['3.1 PVT relationships using gas laws; enthalpies for reaction types', '3.2 Enthalpy changes for reactions', '3.3 Ideal gas equation, specific heat capacity, latent heat', '3.4 Reversible and irreversible reactions'] },
            { num: '4', title: 'Concentration of solutions and properties', hours: '7L', topics: ['4.1 Law of equipartition of energy in thermal equilibrium', '4.2 Degree of oxidation of an atom in a molecule', '4.3 Qualitative and quantitative analysis of organic compounds during combustion', '4.4 Expressing concentration using normality and molarity', '4.5 Wet-bulb and dry-bulb temperature; psychrometric chart'] },
            { num: '5', title: 'Methods of expressing streams', hours: '6L', topics: ['5.1 Recycling, purging, and bypass with examples', '5.2 Limiting reactant in chemical reactions', '5.3 Combustion with excess supply of air', '5.4 Flue gas analysis for O₂, CO, and CO₂ contents'] }
          ],
          outcomes: [
            'Convert units/dimensions and adapt equations across systems.',
            'Apply physics and chemistry laws to process industry problems.',
            'Formulate mass and energy balance problems with and without chemical reaction.'
          ],
          books: [
            'K. V. Narayanan & B. Lekshmikutty — Stoichiometry and Process Calculations (PHI)',
            'V. Venkataramani, N. Anantharaman & K. M. Meera Sheriffa Begum — Process Calculations (PHI)',
            'B. I. Bhatt — Stoichiometry (Tata McGraw Hill)',
            'C. M. Narayanan & B. C. Bhattacharya — Unit Operations and Processes, Vol-I (CBS)'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-103',
          title: 'Chemical Process Calculation - I (Lab)',
          kind: 'Practical',
          type: 'DCC',
          level: '3.5',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 credits of level 3.0',
          objectives: [
            'Introduce spreadsheet and Python computational tools for chemical calculations.',
            'Verify fundamental gas and solution laws experimentally.',
            'Practice analytical evaluation of process streams.'
          ],
          note: 'Minimum 5 practicals to be performed during the semester.',
          practicals: [
            { num: '1', topic: 'Develop a program to convert single-dimension units using Python/spreadsheet.', hours: '4P' },
            { num: '2', topic: 'Develop a program to convert multi-dimensional units using Python/spreadsheet.', hours: '4P' },
            { num: '3', topic: 'Program to calculate mole fraction, molarity, and normality using Python/spreadsheet.', hours: '4P' },
            { num: '4', topic: 'Verify the ideal gas equation using piston-cylinder arrangement with air.', hours: '4P' },
            { num: '5', topic: 'Measure dry-bulb and wet-bulb temperature of air with a thermometer.', hours: '2P' },
            { num: '6', topic: 'Calculate relative humidity, absolute humidity, and specific volume using a psychrometric chart.', hours: '4P' },
            { num: '7', topic: 'Prepare solutions of HCl and NaOH with specified normality and molarity.', hours: '4P' },
            { num: '8', topic: 'Analyze a flue gas sample using an Orsat apparatus.', hours: '4P' }
          ],
          outcomes: [
            'Apply laws of physics and chemistry in process industry calculations.',
            'Integrate experimental data into mass and energy balance problems.'
          ],
          books: [],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        },
        {
          code: 'CHE-104',
          title: 'Unit Operations',
          kind: 'Theory',
          type: 'DCC',
          level: '3.5',
          ltp: '2-1-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits of level 3.0',
          objectives: [
            'Introduce industrial unit operations and their applications.',
            'Teach fluid mechanics fundamentals, flow regimes, velocity profiles, and boundary layers.',
            'Compare mechanical operations, heat transfer, and mass transfer through analogies.'
          ],
          units: [
            { num: '1', title: 'Introduction to Unit Operations', hours: '3L + 2T', topics: ['1.1 Definition of unit operations', '1.2 Size reduction, mass transfer separation, mechanical operations, fluid mechanics, heat exchange, evaporation, condensation'] },
            { num: '2', title: 'Fluid Flow Operations', hours: '5L + 3T', topics: ['2.1 Introduction', '2.2 Newtonian vs non-Newtonian, laminar/turbulent/transition, compressible/incompressible flows', '2.3 Newton’s law of viscosity', '2.4 Velocity profile', '2.5 Reynolds number', '2.6 Continuity equation'] },
            { num: '3', title: 'Mechanical Operations', hours: '15L + 5T', topics: ['3.1 Size reduction, mixing, screening, filtration, clarification, sedimentation vs mass transfer', '3.2 Solid characterization by size, shape, density', '3.3 Screen analysis and screen efficiency', '3.4 Properties of granular solids: density, angle of repose, packing, cohesiveness', '3.5 Energy/power laws: Rittinger’s, Bond’s, and Kick’s laws'] },
            { num: '4', title: 'Introduction to Heat Transfer', hours: '3L + 3T', topics: ['4.1 Modes of heat transfer: conduction, convection, radiation', '4.2 Introduction to evaporation, condensation, boiling'] },
            { num: '5', title: 'Introduction to Mass Transfer', hours: '4L + 2T', topics: ['5.1 Classification by phase contact (G-G, G-L, G-S, L-L, L-S, S-S)', '5.2 Molecular diffusion, eddy diffusion, free molecular transfer', '5.3 Analogies between mass, heat, and momentum transfer'] }
          ],
          outcomes: [
            'Solve basic mass and momentum balance problems from conservation laws.',
            'Analyze types of fluids and flow regimes.',
            'Select appropriate unit operations for industrial situations.'
          ],
          books: [
            'A. K. Gavhane — Unit Operations-I (Nirali Publishers)',
            'C. M. Narayanan & B. C. Bhattacharya — Unit Operations and Process (CBS Publishers)',
            'W. L. McCabe, J. C. Smith & P. Harriott — Unit Operations of Chemical Engineering, 7th Ed.',
            'R. E. Treybal — Mass Transfer Operations (McGraw Hill)'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-105',
          title: 'Unit Operations (Lab)',
          kind: 'Practical',
          type: 'DCC',
          level: '3.5',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 Credits of level 3.0',
          objectives: [
            'Provide hands-on training in core unit operation equipment.',
            'Support industrial readiness and experimental verification of transport laws.'
          ],
          note: 'Minimum 5 practicals to be performed during the semester.',
          practicals: [
            { num: '1', topic: 'Test compressibility/non-compressibility of a fluid with a specific gravity bottle.', hours: '2P' },
            { num: '2', topic: 'Demonstrate laminar and turbulent flows in Reynolds apparatus and calculate Reynolds number.', hours: '4P' },
            { num: '3', topic: 'Separate two liquids based on density difference with a separating funnel.', hours: '2P' },
            { num: '4', topic: 'Separate solids by screening using sieve analysis equipment and plot screen analysis chart.', hours: '4P' },
            { num: '5', topic: 'Reduce size of a sample with lab-scale Blake Jaw crusher; find crushing efficiency & power.', hours: '4P' },
            { num: '6', topic: 'Verify Fourier’s law of conduction using Searle’s bar apparatus.', hours: '2P' },
            { num: '7', topic: 'Demonstrate convection on heating a liquid.', hours: '4P' },
            { num: '8', topic: 'Calculate rate of diffusion of liquid (acetone) in air.', hours: '4P' },
            { num: '9', topic: 'Calculate rate of diffusion of air through a solid ball by measuring weight change.', hours: '4P' }
          ],
          outcomes: [
            'Apply fluid mechanics concepts and analyze laminar/turbulent flow.',
            'Operate size reduction equipment and interpret basic heat/mass transfer experiments.'
          ],
          books: [
            'W. L. McCabe, J. C. Smith & P. Harriott — Unit Operations of Chemical Engineering (McGraw Hill)',
            'G. Chandrasekhar — Laboratory Experiments in Chemical and Allied Engineering (Penram)'
          ],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        }
      ]
    },

    {
      num: 2,
      id: 'sem-2',
      title: 'Semester 2',
      subtitle: 'Reaction Engineering, Fluid Mechanics, Mechanical Operations & Process Balances',
      totalCredits: 20,
      electiveSlots: [
        { type: 'SEC', title: 'Skill Enhancement Course', credits: 2 },
        { type: 'MDC', title: 'Multidisciplinary Course', credits: 4 },
        { type: 'OEC & Others', title: 'Open Elective & University Courses', credits: 4 }
      ],
      courses: [
        {
          code: 'CHE-201',
          title: 'Reaction Engineering',
          kind: 'Theory',
          type: 'DCC',
          level: '3.5',
          ltp: '2-1-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits of level 3.0',
          objectives: [
            'Introduce homogeneous/heterogeneous kinetics, reaction rate, order, molecularity, and temperature dependence.',
            'Analyze kinetic batch reactor data to obtain rate expressions.',
            'Compare ideal reactor types and sizing for desired conversion and yield.'
          ],
          units: [
            { num: '1', title: 'Kinetics of homogeneous reactions', hours: '4L + 3T', topics: ['1.1 Scope of Chemical Reaction Engineering', '1.2 Variables affecting rate of reaction', '1.3 Rate forms, rate equation, rate constant and units', '1.4 Homogeneous/heterogeneous, single/multiple, elementary/non-elementary, molecularity & order', '1.5 Activation energy and significance'] },
            { num: '2', title: 'Interpretation of batch reactor data', hours: '8L + 4T', topics: ['2.1 Constant-volume batch reactor rate', '2.2 Analysis of total pressure data', '2.3 Fractional conversion Xa', '2.4 Integral, differential, isolation, and initial rate methods', '2.5 Zero-order, first-order, and autocatalytic integrated rate laws', '2.6 Parallel/series reactions; half-life method', '2.7 Variable-volume batch reactor & εA analysis'] },
            { num: '3', title: 'Introduction to reactor design', hours: '8L + 4T', topics: ['3.1 Reactor design factors & material balance equation', '3.2 Batch, semi-batch, CSTR (MFR), and PFR applications', '3.3 Concentration–conversion relations (constant & changing density)', '3.4 Performance equation for ideal batch reactor', '3.5 Space time and space velocity', '3.6 Steady-state MFR & 3.7 Steady-state PFR equations'] },
            { num: '4', title: 'Design for single reactions', hours: '5L + 2T', topics: ['4.1 Size comparison: Batch vs PFR vs MFR', '4.2 Multiple reactors in series and parallel-series combinations', '4.3 Best arrangement for a set of ideal reactors'] },
            { num: '5', title: 'Catalysis', hours: '5L + 2T', topics: ['5.1 Catalytic reactions; specificity, activity, porous structure', '5.2 Promoters, accelerators, and inhibitors', '5.3 Mechanism of solid-catalyzed gas-phase reactions'] }
          ],
          outcomes: [
            'Determine reaction order and rate constants from laboratory kinetic data.',
            'Size ideal batch, MFR, and PFR reactors and compare reactor arrangements.'
          ],
          books: [
            'K. A. Gavhane — Chemical Reaction Engineering-I (Nirali Prakashan)',
            'S. C. Roy & C. Guha — A Text Book of Chemical Reaction Engineering (Dhanpat Rai)',
            'O. Levenspiel — Chemical Reaction Engineering (Wiley)'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-202',
          title: 'Reaction Engineering (Lab)',
          kind: 'Practical',
          type: 'DCC',
          level: '3.5',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 credits of level 3.0',
          objectives: [
            'Measure saponification kinetics experimentally across PFR, MFR, and batch reactors.',
            'Graphically size ideal flow reactors for target conversion.'
          ],
          note: 'Minimum 5 practicals to be performed during the semester.',
          practicals: [
            { num: '1', topic: 'Rate constant for saponification of ethyl acetate with NaOH in a plug flow reactor.', hours: '4P' },
            { num: '2', topic: 'Rate constant for ethyl acetate saponification at different temperatures in a mixed flow reactor.', hours: '4P' },
            { num: '3', topic: 'Graphical estimation of PFR volume from concentration–rate data.', hours: '4P' },
            { num: '4', topic: 'Rate constant for ethyl acetate saponification in a batch reactor.', hours: '4P' },
            { num: '5', topic: 'Graphical estimation of MFR volume from concentration–rate data.', hours: '4P' },
            { num: '6', topic: 'Predict reaction order and rate constant from concentration–time data.', hours: '4P' },
            { num: '7', topic: 'Compare MFR and PFR volumes required for a desired conversion.', hours: '6P' }
          ],
          outcomes: [
            'Relate kinetic rate expressions to reactor sizing equations.',
            'Compare performance across batch, MFR, and PFR setups.'
          ],
          books: [],
          eResources: ['learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        },
        {
          code: 'CHE-203',
          title: 'Food Technology',
          kind: 'Theory',
          type: 'DSE',
          level: '3.5',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits of level 3',
          objectives: [
            'Cover food composition, physico-chemical/microbiological aspects, and processing principles.',
            'Explore preservation, packaging, pathogens, and Indian/global food safety regulations.'
          ],
          units: [
            { num: '1', title: 'Introduction to Food Technology', hours: '8L', topics: ['1.1 Historical background & evolution of food processing', '1.3 Fundamentals of food process engineering', '1.4 Microorganisms in food and growth parameters', '1.5 Food constituents, quality, adulteration, deterioration control'] },
            { num: '2', title: 'Industrial Food Product and Production', hours: '8L', topics: ['2.1 Brewing, primary/secondary fermentation, malting, mashing, beer/wine/spirits', '2.2 Rheology of food production, medical foods, probiotics', '2.3 Nutritional boosts and flavour enhancers', '2.4 Processed meats, seafood, fermented dairy products'] },
            { num: '3', title: 'Food Preservation and Packaging', hours: '9L', topics: ['3.1 Irradiation, bioassay, and microbial destruction', '3.2 High/low temperature preservation and drying', '3.3 Canning technology & heat sterilization', '3.4 Metal, glass, and flexible containers', '3.5 Canning procedures for produce, meat, poultry, marine foods'] },
            { num: '4', title: 'Pathogens and Microorganisms', hours: '10L', topics: ['4.1 Indicator and food-borne pathogens', '4.2 Psychrotrophs, thermophiles, radiation-resistant microbes', '4.3 Growth characteristics & nature of radiation resistance'] },
            { num: '5', title: 'Food Safety and Standards', hours: '10L', topics: ['5.1 Legal status & effects of food irradiation', '5.2 Safe handling across manufacturing, storage, distribution', '5.3 Allergies; FSSAI, BIS, AGMARK', '5.4 Food Safety & Standards Act 2006, HACCP, GMP, GHP, GAP, FAO, Codex', '5.5 USFDA, CFIA, FSANZ, EFSA, FSIS', '5.6 ISO 9000, ISO 22000, FSSC 22000, BRC, GFSI'] }
          ],
          outcomes: [
            'Understand food preservation, packaging, and processing fundamentals.',
            'Interpret food safety laws, standards, and quality management frameworks.'
          ],
          books: [
            'B. Sivasankar — Food Processing and Preservation (PHI Learning)',
            'D. G. Rao — Fundamentals of Food Engineering (PHI Learning)',
            'R. Paul Singh & D. R. Heldman — Introduction to Food Engineering, 4th Ed. (Elsevier)',
            'Da-Wen Sun — Emerging Technologies for Food Processing (Elsevier)'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-204',
          title: 'Renewable Energy',
          kind: 'Theory',
          type: 'DSE',
          level: '3.5',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits of level 3',
          objectives: [
            'Survey conventional vs renewable energy history, economics, and policy context.',
            'Examine solar, wind, geothermal, tidal, biomass, nuclear, and plant energy audits.'
          ],
          units: [
            { num: '1', title: 'Energy Resources and Importance', hours: '7L', topics: ['1.1 Energy conservation', '1.2 Conventional vs non-conventional energy', '1.3 Alternate sources & present/future Indian policy scenario'] },
            { num: '2', title: 'Solar Energy and Storage', hours: '8L', topics: ['2.1 Solar PV systems & principles of photovoltaic cells', '2.2 V–I characteristics and efficiency', '2.3 Solar collectors, solar heating, and refrigeration'] },
            { num: '3', title: 'Wind Energy and Wind Mills', hours: '7L', topics: ['3.1 Wind energy fundamentals', '3.2 Types of windmills and rotors', '3.3 Wind electric power generation'] },
            { num: '4', title: 'Geothermal Energy', hours: '7L', topics: ['4.1 History and geothermal resources', '4.2 Liquid-dominated vs vapor-dominated geothermal power plants'] },
            { num: '5', title: 'Tidal Energy and Biomass', hours: '10L', topics: ['5.1 Tidal energy scenario in India and globally', '5.2 Electric tidal generation techniques', '5.3 Biomass conversion technologies', '5.4 Biodiesel, ethanol blending, and India’s Biofuel Policy'] },
            { num: '6', title: 'Chemical Plants and Energy Audit', hours: '6L', topics: ['6.1 Introduction to ocean and nuclear energy', '6.2 Energy conservation in chemical plants and energy audit'] }
          ],
          outcomes: [
            'Evaluate renewable generation technologies and engineering constraints.',
            'Connect cleaner energy technologies to environmental impact and plant audits.'
          ],
          books: [
            'G. D. Rai — Non-Conventional Energy Sources (Khanna Publishers)',
            'L. P. White & L. G. Plaskett — Biomass as Fuel (Academic Press)',
            'S. P. Sukhatme — Solar Energy: Principles of Thermal Collection and Storage (Tata McGraw Hill)',
            'Maheshwar Dayal — Energy Today and Tomorrow (Publications Division, GOI)'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-205',
          title: 'Chemical Process Calculation - II',
          kind: 'Theory',
          type: 'DSE/OEC',
          level: '3.5',
          ltp: '2-1-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 credits of level 3.0',
          objectives: [
            'Perform steady-state and transient mass/energy balances with and without reaction.',
            'Apply degree-of-freedom analysis and numerical root-finding methods.'
          ],
          units: [
            { num: '1', title: 'Material Balance without Chemical Reaction', hours: '3L + 2T', topics: ['1.1 Mass, molar, volumetric flow rates', '1.2 Batch, continuous, semi-batch processes', '1.3 Differential & integral mass balances', '1.4 Non-ideal gas equations of state'] },
            { num: '2', title: 'Material Balance with Chemical Reaction', hours: '7L + 3T', topics: ['2.1 Stoichiometry, limiting reagent, extent of reaction, conversion', '2.2 Yield, selectivity, equilibrium intro', '2.3 Atomic and molecular species balances', '2.4 Overall vs single-pass conversion; combustion & excess air'] },
            { num: '3', title: 'Energy Balance for Non-Reactive Systems', hours: '3L + 2T', topics: ['3.1 KE, PE, work, mechanical equivalent of heat', '3.2 Open, closed, isolated systems; specific enthalpy/heat/gravity', '3.3 Steady-state open system energy balance & simultaneous balances'] },
            { num: '4', title: 'Energy Balance for Reactive Systems', hours: '7L + 3T', topics: ['4.1 Heat of reaction, Hess’s law, formation & combustion heats', '4.2 Adiabatic reactors & simultaneous reactive balances', '4.3 Solid/liquid/gas fuels, HHV/LHV, adiabatic flame temperature'] },
            { num: '5', title: 'Computer Applications in Process Calculations', hours: '5L + 3T', topics: ['5.1 Degree of freedom analysis (single, multi-unit, flash vaporizer)', '5.2 Bisection, Regula Falsi, Newton–Raphson methods', '5.3 Sequential modular vs equation-based solving approaches'] },
            { num: '6', title: 'Balance on Transient Systems & Case Studies', hours: '5L + 2T', topics: ['6.1 Derivatives & integration refresher', '6.2 Variable-separable ODEs & boundary conditions', '6.3 Transient mass/energy balances on batch and stirred heated tank'] }
          ],
          outcomes: [
            'Solve single/multi-unit reactive and non-reactive balance problems.',
            'Handle basic transient balances and numerical equation-solving workflows.'
          ],
          books: [
            'R. M. Felder & R. W. Rousseau — Elementary Principles of Chemical Processes',
            'D. M. Himmelblau & J. B. Riggs — Basic Principles and Calculations in Chemical Engineering',
            'K. V. Narayanan & B. Lekshmikutty — Stoichiometry and Process Calculations (PHI)',
            'C. M. Narayanan & B. C. Bhattacharya — Unit Operations and Processes, Vol-I (CBS)'
          ],
          eResources: ['nptel.ac.in', 'ocw.mit.edu', 'online.stanford.edu']
        },
        {
          code: 'CHE-206',
          title: 'Chemical Process Calculation - II (Lab)',
          kind: 'Practical',
          type: 'DSE/OEC',
          level: '3.5',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 credits of level 3.0',
          note: 'Minimum 5 practicals to be performed during the semester.',
          objectives: [
            'Verify steady-state and transient mass/energy balances experimentally and via Aspen/Python.'
          ],
          practicals: [
            { num: '1', topic: 'Verify law of conservation of mass at steady state in a water tank system.', hours: '2P' },
            { num: '2', topic: 'Verify steady-state mass balance in a water tank using Aspen Dynamics.', hours: '4P' },
            { num: '3', topic: 'Determine maximum efficiency of a well-mixed water tank heater.', hours: '2P' },
            { num: '4', topic: 'Verify mass balance experimentally using titrations.', hours: '2P' },
            { num: '5', topic: 'Verify energy balance on a heated tank using Aspen Dynamics.', hours: '4P' },
            { num: '6', topic: 'Python program for calorimetric calculations on water at 1 atm.', hours: '4P' },
            { num: '7', topic: 'Steady-state Aspen Plus flowsheet of an A+B→C RSR process (CSTR + distillation).', hours: '4P' },
            { num: '8', topic: 'Implement Newton–Raphson method in Python for RSR mass balance.', hours: '4P' },
            { num: '9', topic: 'Analyze transient mass balance experimentally in a tank with level meter.', hours: '4P' }
          ],
          outcomes: [
            'Combine lab experiments with Python and Aspen simulations for balance verification.'
          ],
          books: [],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        },
        {
          code: 'CHE-207',
          title: 'Mechanical Operation',
          kind: 'Theory',
          type: 'DSE/OEC',
          level: '3.5',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 credits of level 3.0',
          objectives: [
            'Calculate size-reduction power requirements and screen effectiveness.',
            'Explain filtration, sedimentation, solid-solid separation, agitation, and mixing equipment.'
          ],
          units: [
            { num: '1', title: 'Properties of Particulate Solids', hours: '5L', topics: ['Particle/bulk density, sphericity, equivalent diameter, specific surface area, mean diameters, shape factor, particle count'] },
            { num: '2', title: 'Screen Analysis', hours: '7L', topics: ['Ideal vs actual screens, cumulative & differential analysis, capacity & effectiveness derivation, trommel, grizzlies, vibrating screens'] },
            { num: '3', title: 'Size Reduction', hours: '5L', topics: ['Equipment selection, Rittinger/Bond/Kick laws, angle of nip (roll crusher), critical speed of ball mill'] },
            { num: '4', title: 'Sedimentation', hours: '9L', topics: ['Batch sedimentation curves, flocculation, gravity thickener, free/hindered settling, tubular centrifuge, cyclone separator, cut diameter, Stokes & Newton laws'] },
            { num: '5', title: 'Filtration', hours: '7L', topics: ['Filter press, leaf filter, rotary vacuum filter, cartridge filter, filter media & aids, constant rate/pressure filtration, cake resistance, batch centrifuge'] },
            { num: '6', title: 'Separation of Solid Particles', hours: '4L', topics: ['Jigging, elutriation, double cone classifier, electrostatic precipitator, magnetic separator, froth flotation cell, sink-and-float'] },
            { num: '7', title: 'Agitation and Mixing', hours: '8L', topics: ['Impeller types, vortex prevention, baffled/unbaffled tank power consumption, mixing index for pastes & powders'] }
          ],
          outcomes: [
            'Select and analyze size reduction, filtration, sedimentation, and mixing equipment.'
          ],
          books: [
            'W. L. McCabe & J. C. Smith — Unit Operations of Chemical Engineering (McGraw Hill)',
            'J. M. Coulson & J. F. Richardson — Chemical Engineering (Elsevier)',
            'W. L. Badger & J. T. Banchero — Introduction to Chemical Engineering',
            'A. K. Swain, H. Patra & G. K. Roy — Mechanical Operations (McGraw Hill)'
          ],
          eResources: ['nptel.ac.in', 'ocw.mit.edu', 'online.stanford.edu']
        },
        {
          code: 'CHE-208',
          title: 'Mechanical Operation (Lab)',
          kind: 'Practical',
          type: 'DSE/OEC',
          level: '3.5',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 credits of level 3.0',
          note: 'Minimum 5 practicals to be performed during the semester. (PDF detail page typo spells title "Mechanical Oparation".)',
          objectives: [
            'Test crushing/grinding laws, sedimentation, magnetic separation, and filtration experimentally.'
          ],
          practicals: [
            { num: '1', topic: 'Hammer mill size reduction and product particle size range.', hours: '4P' },
            { num: '2', topic: 'Ball mill average particle size vs residence time.', hours: '4P' },
            { num: '3', topic: 'Electromagnetic separation with a magnetic drum separator.', hours: '2P' },
            { num: '4', topic: 'Rate of filtration curve using plate-and-frame filter press.', hours: '4P' },
            { num: '5', topic: 'Terminal settling velocity of CaCO₃ slurry via batch sedimentation test.', hours: '4P' },
            { num: '6', topic: 'Test Kick’s law for crushing in a jaw crusher.', hours: '4P' },
            { num: '7', topic: 'Test Rittinger’s law in a ball mill and measure critical speed.', hours: '4P' },
            { num: '8', topic: 'Measure filtration rate, cake resistance, and media resistance in a basket centrifuge.', hours: '4P' }
          ],
          outcomes: [
            'Operate solid-solid and solid-liquid separation units safely and accurately.'
          ],
          books: [],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        },
        {
          code: 'CHE-209',
          title: 'Fluid Mechanics',
          kind: 'Theory',
          type: 'DCC',
          level: '3.5',
          ltp: '2-0-0',
          credits: 2,
          hours: 30,
          prereq: 'Attained 40 Credits of level 3',
          objectives: [
            'Explain fluid rheology, flow dynamics, drag past solids, fluid machinery, and transport analogies.'
          ],
          units: [
            { num: '1', title: 'Introduction to Fluids', hours: '3L', topics: ['Shear stress/strain, Newtonian vs non-Newtonian fluids, rheological diagrams'] },
            { num: '2', title: 'Classification and Types of Fluid Flow', hours: '5L', topics: ['Reynolds number, laminar/turbulent, average vs instantaneous velocity, continuity equation, Bernoulli’s theorem'] },
            { num: '3', title: 'Flow past Solid Bodies', hours: '7L', topics: ['Stokes settling regime, terminal velocity, drag force/coefficients, friction factors, hindered vs free settling'] },
            { num: '4', title: 'Fluid Flow Machinery', hours: '10L', topics: ['Centrifugal vs positive displacement pumps, NPSH, blowers, compressors, fans & characteristic curves, orifice/venturi/pitot flow meters'] },
            { num: '5', title: 'Analogies and Transport Phenomenon', hours: '5L', topics: ['Reynolds & Colburn analogies, heat/mass/momentum similarities, resistance & driving force, shell balance principle'] }
          ],
          outcomes: [
            'Solve fluid flow, pump selection, flow meter, and transport analogy problems.'
          ],
          books: [
            'W. L. McCabe, J. C. Smith & P. Harriott — Unit Operations of Chemical Engineering, 7th Ed.',
            'F. M. White & H. Xue — Fluid Mechanics, 9th Ed. (McGraw Hill)',
            'R. K. Bansal — Fluid Mechanics (Laxmi Publications)'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-210',
          title: 'Fluid Mechanics (Lab)',
          kind: 'Practical',
          type: 'DCC',
          level: '3.5',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 Credits of level 3.0',
          note: 'Minimum 5 practicals to be performed during the semester.',
          objectives: [
            'Verify viscosity, Bernoulli’s theorem, pump/blower efficiency curves, and flow metering.'
          ],
          practicals: [
            { num: '1', topic: 'Determine oil viscosity using viscometer apparatus.', hours: '4P' },
            { num: '2', topic: 'Determine compression ratio of two-stage air compressor.', hours: '4P' },
            { num: '3', topic: 'Compare efficiency of centrifugal, gear, and reciprocating pumps.', hours: '4P' },
            { num: '4', topic: 'Calculate packed bed porosity using glass marbles/pebbles.', hours: '2P' },
            { num: '5', topic: 'Draw characteristic curves of an air blower.', hours: '4P' },
            { num: '6', topic: 'Verify Bernoulli’s equation using Bernoulli apparatus.', hours: '4P' },
            { num: '7', topic: 'Determine average pipe flow velocity with an orifice meter.', hours: '4P' },
            { num: '8', topic: 'Determine pipe flow rate using a venturimeter.', hours: '4P' }
          ],
          outcomes: [
            'Analyze flow regimes, rheological behavior, and centrifugal pump characteristic curves.'
          ],
          books: [],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        }
      ]
    },

    {
      num: 3,
      id: 'sem-3',
      title: 'Semester 3',
      subtitle: 'Chemical Technology, Thermodynamics, Process Safety, Separations & Computing',
      totalCredits: 20,
      electiveSlots: [
        { type: 'SEC', title: 'Skill Enhancement Course', credits: 2 },
        { type: 'MDC', title: 'Multidisciplinary Course', credits: 4 },
        { type: 'OEC & Others', title: 'Open Elective & University Courses', credits: 4 }
      ],
      courses: [
        {
          code: 'CHE-301',
          title: 'Chemical Technology - I',
          kind: 'Theory',
          type: 'DSE/OEC',
          level: '4',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits of level 3.5',
          objectives: [
            'Teach manufacturing processes and flowsheet diagrams across major organic and inorganic chemical industries.'
          ],
          units: [
            { num: '1', title: 'Pulp and Paper Industry', hours: '6L', topics: ['Sulphate vs sulphite pulping, pulp recovery, paper grades & manufacturing flow diagram'] },
            { num: '2', title: 'Oil and Soap Industry', hours: '7L', topics: ['Oil extraction & hydrogenation, soap vs detergent chemistry, additives, cleaning action'] },
            { num: '3', title: 'Sugar and Fermentation Industry', hours: '6L', topics: ['Sugar production & allied forms, fermentation basics, ethanol production'] },
            { num: '4', title: 'Coal Based Industries', hours: '6L', topics: ['Coke manufacturing flowsheet, coal hydrogenation, coal-to-chemicals overview'] },
            { num: '5', title: 'Petroleum Industry', hours: '8L', topics: ['Crude reserves, desalting, ADU/VDU distillation, thermal/catalytic cracking, reforming, isomerization, polymerization, product testing'] },
            { num: '6', title: 'Sulfur and Sulfuric Acid', hours: '6L', topics: ['Mining (Finnish process), Claus process, Contact process for H₂SO₄'] },
            { num: '7', title: 'Chlor-Alkali Industry', hours: '6L', topics: ['Indian alkali overview, Solvay soda ash process, brine electrolysis for Cl₂ & NaOH, cell types'] }
          ],
          outcomes: [
            'Draw process flowsheets and identify engineering challenges across core process industries.'
          ],
          books: [
            'M. Gopala Rao & M. Sittig — Dryden’s Outlines of Chemical Technology (Affiliated East-West Press)',
            'G. T. Austin — Shreve’s Chemical Process Industries (McGraw Hill)',
            'O. P. Gupta — Chemical Process Technology (Khanna Publishing House)'
          ],
          eResources: ['archive.nptel.ac.in/courses/103/103/103103029/', 'ocw.mit.edu', 'onlinelibrary.wiley.com', 'link.springer.com']
        },
        {
          code: 'CHE-302',
          title: 'Chemical Technology - I (Lab)',
          kind: 'Practical',
          type: 'DSE/OEC',
          level: '4',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 credits of level 3.5',
          note: 'Minimum 5 practicals to be performed during the semester.',
          objectives: [
            'Conduct proximate fuel testing, fermentation, oil testing, and ASTM distillation.'
          ],
          practicals: [
            { num: '1', topic: 'Proximate analysis of coal using a muffle furnace.', hours: '4P' },
            { num: '2', topic: 'Prepare bio-ethanol using fermentation of glucose in a batch still.', hours: '4P' },
            { num: '3', topic: 'Prepare recycled paper and test grammage, color, and tensile strength.', hours: '4P' },
            { num: '4', topic: 'Cloud point and pour point of supplied oil.', hours: '4P' },
            { num: '5', topic: 'Saponification value of oil using titration.', hours: '2P' },
            { num: '6', topic: 'ASTM distillation characteristics of a sample.', hours: '4P' },
            { num: '7', topic: 'Flash point and pour point using open-cup Cleveland apparatus.', hours: '4P' },
            { num: '8', topic: '°API, aniline point, and diesel index of diesel.', hours: '4P' }
          ],
          outcomes: [
            'Correlate lab analysis with industrial quality parameters safely.'
          ],
          books: [],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        },
        {
          code: 'CHE-303',
          title: 'Energy Technology',
          kind: 'Theory',
          type: 'DSE/OEC',
          level: '3.5',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits of level 3.5',
          objectives: [
            'Cover conventional/alternate fuels, industrial furnaces & kilns, pyrometry, and energy auditing.'
          ],
          units: [
            { num: '1', title: 'Energy Resources and Scenario', hours: '7L', topics: ['Units/conversion factors, global & Indian energy scenario, energy crisis & strategies'] },
            { num: '2', title: 'Conventional Fuels & New Technologies', hours: '8L', topics: ['Coal classification, CTL, charcoal, cogeneration, liquid fuels & blending, natural gas/LNG/LPG/water gas/producer gas'] },
            { num: '3', title: 'Alternate Energy Resources', hours: '10L', topics: ['Solar collectors/PV/dryers, wind, tidal, lignocellulosic biomass, gasifiers, biogas, pellets, ethanol & biodiesel'] },
            { num: '4', title: 'Furnaces and Kilns', hours: '10L', topics: ['Regenerators/recuperators, muffle/blast/electric/annealing furnaces, shuttle/pusher/Hoffman kilns, draught, pyrometers & pyroscopes'] },
            { num: '5', title: 'Energy Conservation & Audit', hours: '10L', topics: ['Steam economy, heat exchanger/distillation/boiler savings, Energy Conservation Act, benchmarking, energy manager duties, energy security'] }
          ],
          outcomes: [
            'Understand industrial furnaces, high-temperature measurement, fuel systems, and energy audits.'
          ],
          books: [
            'O. P. Gupta — Elements of Fuels, Furnaces and Refractories (Khanna Publishers)',
            'G. D. Rai — Non-Conventional Energy Sources (Khanna Publishers)',
            'S. P. Sukhatme — Thermal Collection and Storage (Tata McGraw Hill)',
            'Bureau of Energy Efficiency reference booklets'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-304',
          title: 'Energy Technology (Lab)',
          kind: 'Practical',
          type: 'DSE/OEC',
          level: '4',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 credits of level 3.5',
          note: 'Minimum 5 practicals to be performed during the semester.',
          objectives: [
            'Measure fuel properties, transesterification biodiesel yield, and solar collector/PV efficiency.'
          ],
          practicals: [
            { num: '1', topic: 'Proximate analysis of coal using a furnace.', hours: '4P' },
            { num: '2', topic: 'Bio-ethanol preparation via glucose fermentation in a batch still.', hours: '4P' },
            { num: '3', topic: 'Biodiesel from inedible oil via base/acid transesterification; compare yield.', hours: '4P' },
            { num: '4', topic: 'Cloud and pour point of prepared biodiesel.', hours: '4P' },
            { num: '5', topic: 'Estimate flat-plate solar collector efficiency.', hours: '2P' },
            { num: '6', topic: 'Estimate solar photovoltaic cell efficiency.', hours: '4P' },
            { num: '7', topic: 'Flash point and pour point via open-cup Cleveland apparatus.', hours: '4P' },
            { num: '8', topic: '°API, aniline point, and diesel index of diesel sample.', hours: '4P' }
          ],
          outcomes: [
            'Apply chemical testing to evaluate conventional and renewable energy samples.'
          ],
          books: [],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        },
        {
          code: 'CHE-305',
          title: 'Industrial Safety',
          kind: 'Theory',
          type: 'DSE',
          level: '4.0',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 credits of level 3.5',
          objectives: [
            'Develop safety, hazard mitigation, risk matrix, and HAZOP analysis skills for process plants.'
          ],
          units: [
            { num: '1', title: 'Basic Laboratory Safety & PPE', hours: '6L', topics: ['Risk vs hazard, hazard symbols, fire classes & extinguishers, Factories Act/OSHA, Bhopal & Phillips case studies, PPE'] },
            { num: '2', title: 'Toxic Substances & Confined Spaces', hours: '8L', topics: ['Toxicity classes, dose-response & lethal dose, TLV calculations, airborne contaminants, confined space management, respiratory protection'] },
            { num: '3', title: 'Fire and Explosion', hours: '7L', topics: ['Fire triangle, autoignition, BLEVE, VCE, detonation vs deflagration, flammability limits, LOC, flash point, flammability diagram'] },
            { num: '4', title: 'Chemical Process Safety', hours: '8L', topics: ['Runaway reactions, thermal explosion tools, P&ID alarms, active/passive protection, ESD, SIL, inherent safety'] },
            { num: '5', title: 'Hazard Identification & Risk Assessment', hours: '6L', topics: ['Hazard identification case studies, risk matrix, risk control implementation'] },
            { num: '6', title: 'Hazard Evaluation Techniques', hours: '5L', topics: ['Qualitative vs quantitative methods, checklists, Dow Fire & Explosion Index, What-If analysis'] },
            { num: '7', title: 'HAZOP Studies', hours: '5L', topics: ['HAZOP approach, guidewords, process parameters, industrial case study'] }
          ],
          outcomes: [
            'Identify plant hazards, build risk assessments, and conduct structured HAZOP reviews.'
          ],
          books: [
            'D. A. Crowl & J. F. Louvar — Chemical Process Safety: Fundamentals with Applications (Prentice Hall)',
            'S. Banerjee — Industrial Hazard and Plant Safety (Taylor & Francis)',
            'D. L. Goetsch — The Safety and Health Handbook (Prentice Hall)'
          ],
          eResources: ['nptel.ac.in', 'ocw.mit.edu', 'pll.harvard.edu/catalog/free', 'msubbu.academy/local/pages/?id=14']
        },
        {
          code: 'CHE-306',
          title: 'Modern Separation Technique',
          kind: 'Theory',
          type: 'DSE',
          level: '4.5',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 credits of level 3.5',
          objectives: [
            'Introduce membranes, cryogenics, advanced adsorption, novel distillation, and chromatography.'
          ],
          units: [
            { num: '1', title: 'Introduction to Separation Processes', hours: '5L', topics: ['Role in chemical/biochemical industry, mass balance overview, degree of separation'] },
            { num: '2', title: 'Membrane Separation', hours: '8L', topics: ['Membrane classification, dialysis, electrodialysis, RO, gas permeation, normal/tangential flow filtration, transport mechanisms'] },
            { num: '3', title: 'Cryogenic Separation', hours: '7L', topics: ['Gas liquefaction cycles, cryogenic distillation, storage & refrigeration'] },
            { num: '4', title: 'Advanced Adsorption Techniques', hours: '8L', topics: ['Isotherms & kinetics, fixed-bed breakthrough, mass transfer zone, pressure swing adsorption (PSA)'] },
            { num: '5', title: 'Novel Distillation Techniques', hours: '8L', topics: ['Reactive distillation, supercritical fluid extraction, extractive distillation, vacuum distillation'] },
            { num: '6', title: 'Chromatography & Mass Spectroscopy', hours: '9L', topics: ['GC, LC, components, and mass spectroscopy principles'] }
          ],
          outcomes: [
            'Recognize where conventional separations fall short and evaluate modern alternatives.'
          ],
          books: [
            'W. L. McCabe, J. C. Smith & P. Harriott — Unit Operations of Chemical Engineering, 7th Ed.',
            'D. M. Himmelblau & J. B. Riggs — Basic Principles and Calculations in Chemical Engineering',
            'R. E. Treybal — Mass Transfer Operations'
          ],
          eResources: ['nptel.ac.in', 'ocw.mit.edu', 'online.stanford.edu', 'academy.kaust.edu.sa']
        },
        {
          code: 'CHE-307',
          title: 'Chemical Engineering Thermodynamics',
          kind: 'Theory',
          type: 'DCC',
          level: '4.0',
          ltp: '3-1-0',
          credits: 3,
          creditNote: 'Scheme table (p.4) lists 3 credits; detail sheet (p.46) lists 4 credits (60 hrs).',
          hours: 60,
          prereq: 'Attained 40 Credits of level 3.5',
          objectives: [
            'Teach thermodynamic laws, spontaneity, chemical potential, refrigeration, real-fluid properties, and VLE.'
          ],
          units: [
            { num: '1', title: 'Introduction and Basic Terms', hours: '7L + 2T', topics: ['Systems/boundaries, isothermal/adiabatic/cyclic/polytropic processes, U/H/S/W, Cp & Cv relations'] },
            { num: '2', title: 'Laws of Thermodynamics & Spontaneity', hours: '18L + 5T', topics: ['First Law, Carnot cycle & Second Law, entropy, Third & Zeroth laws, Gibbs free energy, chemical potential, Gibbs–Duhem equation'] },
            { num: '3', title: 'Refrigeration and Air Conditioning', hours: '5L + 2T', topics: ['P–H charts, vapor compression/absorption cycles, COP, refrigerants & environmental impact'] },
            { num: '4', title: 'Thermodynamic Properties of Fluids', hours: '7L + 3T', topics: ['Kinetic molecular theory, Joule–Thomson experiment, Dalton/Amagat/van der Waals, fugacity, activity, Clausius–Clapeyron equation'] },
            { num: '5', title: 'Phase Rule and Vapor–Liquid Equilibria', hours: '8L + 3T', topics: ['Raoult’s law, deviations, Antoine equation, bubble/dew point, phase rule, binary VLE, azeotropes'] }
          ],
          outcomes: [
            'Evaluate feasibility, cyclic efficiency, non-ideal fluid behavior, and binary VLE.'
          ],
          books: [
            'J. M. Smith & H. Van Ness — Chemical Engineering Thermodynamics (Tata McGraw Hill)',
            'Y. Cengel & M. Boles — Thermodynamics: An Engineering Approach',
            'Y. V. C. Rao — Chemical Engineering Thermodynamics (Universities Press)',
            'H. B. Callen — Thermodynamics and an Introduction to Thermostatistics',
            'P. K. Nag — Engineering Thermodynamics (McGraw Hill)'
          ],
          eResources: ['nptel.ac.in', 'ocw.mit.edu', 'onlinelibrary.wiley.com', 'edx.org/school/oxfordx']
        },
        {
          code: 'CHE-308',
          title: 'Computer Applications in Chemical Engineering',
          kind: 'Theory',
          type: 'DCC',
          level: '4.0',
          ltp: '2-0-0',
          credits: 2,
          hours: 30,
          prereq: 'Attained 40 credits of level 3.5',
          objectives: [
            'Introduce chemical engineering simulation software, algorithms, Python, MATLAB, AI, and ML.'
          ],
          units: [
            { num: '1', title: 'Introduction to Chemical Engineering Software', hours: '5L', topics: ['Binary/logic basics, Aspen Plus/HYSYS/Dynamics/EDR, MATLAB/Simulink, COMSOL Multiphysics'] },
            { num: '2', title: 'Data Structures, Algorithms & Programming', hours: '3L', topics: ['Data types, arrays, linked lists, stacks, queues, trees, graphs, flowcharts, compilers vs interpreters'] },
            { num: '3', title: 'Python Programming', hours: '8L', topics: ['Variables, loops, functions, collections, OOP (inheritance/polymorphism), math/NumPy/SciPy/pandas/Django, optimization'] },
            { num: '4', title: 'Numerical & Graphical Applications in MATLAB', hours: '4L', topics: ['Plotting/subplots, algebraic equation solving, data science examples, optimization tools'] },
            { num: '5', title: 'Introduction to AI Applications', hours: '5L', topics: ['History, NLP, AI in safety, process optimization, materials discovery, sustainability, predictive maintenance'] },
            { num: '6', title: 'Introduction to ML Applications', hours: '5L', topics: ['Neural networks, supervised/unsupervised/RL, classification, kNN, clustering'] }
          ],
          outcomes: [
            'Understand Aspen, MATLAB, Python, and foundational AI/ML roles in process engineering.'
          ],
          books: [
            'B. M. Finlayson — Computer Applications in Chemical Engineering',
            'A. Smola — Introduction to Machine Learning',
            'Aspen Plus & Aspen HYSYS Manuals',
            'H.-P. Halvorsen — Python Programming'
          ],
          eResources: ['python.org', 'mathworks.com', 'aspentech.com', 'nptel.ac.in', 'ocw.mit.edu']
        },
        {
          code: 'CHE-309',
          title: 'Computer Applications in Chemical Engineering (Lab)',
          kind: 'Practical',
          type: 'DCC',
          level: '4.0',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 credits of 3.5',
          note: 'Minimum 5 practicals to be performed during the semester.',
          objectives: [
            'Implement solvers, steady-state & dynamic simulations, OOP process diagrams, and optimization in Python, MATLAB, and Aspen.'
          ],
          practicals: [
            { num: '1', topic: 'Develop an interactive unit converter using spreadsheet.', hours: '4P' },
            { num: '2', topic: 'Python equation solver (quadratic, linear systems, Newton–Raphson).', hours: '4P' },
            { num: '3', topic: 'Steady-state Aspen Plus simulation of methanol–water separation.', hours: '2P' },
            { num: '4', topic: 'Steady-state Aspen HYSYS simulation of A+B→C reactor-separator process.', hours: '2P' },
            { num: '5', topic: 'Plot plantwide control data (18+ variables) with subplots in MATLAB.', hours: '4P' },
            { num: '6', topic: 'Dynamic simulation & disturbance testing in Aspen Dynamics.', hours: '4P' },
            { num: '7', topic: 'Process equipment classes in Python using OOP.', hours: '4P' },
            { num: '8', topic: 'MATLAB optimization toolbox (GA, NLP, fmincon).', hours: '4P' },
            { num: '9', topic: 'Root-finding and extrema optimization using SciPy.', hours: '2P' }
          ],
          outcomes: [
            'Build steady-state and dynamic process models using standard computational tools.'
          ],
          books: [],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        }
      ]
    },

    {
      num: 4,
      id: 'sem-4',
      title: 'Semester 4',
      subtitle: 'Heat & Mass Transfer I, Fertilizers, Utilities, Chemical Tech II & Refining',
      totalCredits: 20,
      electiveSlots: [
        { type: 'AEC', title: 'Ability Enhancement Course', credits: 2 },
        { type: 'MDC', title: 'Multidisciplinary Course', credits: 4 },
        { type: 'OEC & Others', title: 'Open Elective & University Courses', credits: 4 }
      ],
      courses: [
        {
          code: 'CHE-401',
          title: 'Heat Transfer - I',
          kind: 'Theory',
          type: 'DCC',
          level: '4.0',
          ltp: '2-1-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits of level 3.5',
          objectives: [
            'Apply conduction, convection, and radiation laws to composite geometries and heat exchange calculations.'
          ],
          units: [
            { num: '1', title: 'Basic Laws of Heat Transfer', hours: '6L + 2T', topics: ['Fourier’s, Newton’s, Stefan–Boltzmann laws; thermal resistances in series & parallel'] },
            { num: '2', title: 'Composite Wall, Cylinder & Sphere', hours: '8L + 4T', topics: ['1D derivations, interface temperatures, conductive resistances & numericals'] },
            { num: '3', title: 'Natural and Forced Convection', hours: '7L + 3T', topics: ['Grashof & Reynolds numbers, thermal/hydrodynamic boundary layers, laminar/turbulent plates'] },
            { num: '4', title: 'Radiation Mode', hours: '5L + 3T', topics: ['Kirchhoff’s & Wien’s displacement laws, absorptivity/reflectivity/transmissivity, black & grey bodies'] },
            { num: '5', title: 'Dimensionless Numbers & LMTD', hours: '4L + 3T', topics: ['Prandtl, Stanton, Peclet numbers; Dittus–Boelter & Colburn equations; parallel/counter/cross flow & LMTD'] }
          ],
          outcomes: [
            'Calculate heat loss/gain across geometries and apply dimensionless correlations & LMTD.'
          ],
          books: [
            'D. C. Sikdar — Process Heat Transfer and Chemical Equipment Design (Khanna Publishing)',
            'W. L. McCabe & J. C. Smith — Unit Operations in Chemical Engineering, 7th Ed.',
            'B. K. Dutta — Heat Transfer Principles and Applications (PHI)',
            'C. M. Narayanan & B. C. Bhattacharya — Unit Operations and Processes, Vol-I'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-402',
          title: 'Heat Transfer - I (Lab)',
          kind: 'Practical',
          type: 'DCC',
          level: '4.0',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 credits of level 3.5',
          note: 'Minimum 5 practicals to be performed during the semester.',
          objectives: ['Verify conduction, convection, radiation, emissivity, and double-pipe LMTD experimentally.'],
          practicals: [
            { num: '1', topic: 'Thermal conductivity of a metal rod.', hours: '4P' },
            { num: '2', topic: 'Verify Stefan–Boltzmann law.', hours: '4P' },
            { num: '3', topic: 'Determine Grashof number in natural convection.', hours: '4P' },
            { num: '4', topic: 'Reynolds number for air flow over a horizontal plate.', hours: '4P' },
            { num: '5', topic: 'Emissivity of a test plate vs black body.', hours: '2P' },
            { num: '6', topic: 'Convection coefficient of air in forced convection apparatus.', hours: '4P' },
            { num: '7', topic: 'Temperature profiles of parallel & counter flow in double-pipe heat exchanger.', hours: '4P' },
            { num: '8', topic: 'Compare LMTD for parallel and counter flow arrangements.', hours: '4P' }
          ],
          outcomes: ['Operate heat transfer apparatus safely and analyze experimental data.'],
          books: [],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        },
        {
          code: 'CHE-403',
          title: 'Mass Transfer - I',
          kind: 'Theory',
          type: 'DCC',
          level: '4.0',
          ltp: '2-1-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits of level 3.5',
          objectives: [
            'Develop core knowledge of diffusion, mass transfer coefficients, two-film theory, psychrometry, and drying.'
          ],
          units: [
            { num: '1', title: 'Introduction to Mass Transfer Operations', hours: '3L + 2T', topics: ['Definitions, classification, and modes with industrial examples'] },
            { num: '2', title: 'Diffusion', hours: '6L + 4T', topics: ['Fick’s law, J & N fluxes, diffusivity correlations, gas/liquid/solid diffusion'] },
            { num: '3', title: 'Mass Transfer Coefficient', hours: '3L + 2T', topics: ['Concentration/partial pressure/mole fraction forms; local vs overall coefficients'] },
            { num: '4', title: 'Interface Mass Transfer', hours: '7L + 3T', topics: ['Henry’s law, equilibrium curve, two-film theory, resistances, Re/Sc/Sh/Pe/St & heat analogies'] },
            { num: '5', title: 'Psychrometry', hours: '6L + 2T', topics: ['Humidity properties, humidity chart, DBT/WBT/adiabatic saturation, cooling towers'] },
            { num: '6', title: 'Drying', hours: '5L + 2T', topics: ['Dry/wet basis moisture, free/bound/critical moisture, drying curve, tray/rotary/spray/drum driers'] }
          ],
          outcomes: ['Compute diffusion fluxes, interface resistances, humidification states, and drying rates.'],
          books: [
            'K. V. Narayanan — Mass Transfer (PHI Publishers)',
            'K. A. Gavhane — Mass Transfer-I (Nirali Prakashan)',
            'W. L. McCabe, J. C. Smith & P. Harriott — Unit Operations of Chemical Engineering, 7th Ed.',
            'R. E. Treybal — Mass Transfer Operations'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-404',
          title: 'Mass Transfer - I (Lab)',
          kind: 'Practical',
          type: 'DCC',
          level: '4.0',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 credits of level 3.5',
          note: 'Minimum 5 practicals to be performed during the semester.',
          objectives: ['Measure diffusion coefficients, wetted-wall coefficients, psychrometry, and drying curves.'],
          practicals: [
            { num: '1', topic: 'Demonstrate solid (CuSO₄/sugar/salt) diffusion in water.', hours: '4P' },
            { num: '2', topic: 'Diffusion coefficient of organic vapor (acetone) in air.', hours: '4P' },
            { num: '3', topic: 'Effect of temperature on diffusion coefficient.', hours: '4P' },
            { num: '4', topic: 'Local mass transfer coefficient using a wetted-wall column.', hours: '4P' },
            { num: '5', topic: 'Mass transfer coefficient in humidification/dehumidification column.', hours: '4P' },
            { num: '6', topic: 'DBT, WBT, dew point, and adiabatic saturation temperature.', hours: '2P' },
            { num: '7', topic: 'Dry a soil sample using a lab-scale tray drier.', hours: '4P' },
            { num: '8', topic: 'Dry/wet basis moisture % and drying curve for wet sand.', hours: '4P' }
          ],
          outcomes: ['Apply experimental mass transfer concepts to humidification and drying.'],
          books: [
            'W. L. McCabe, J. C. Smith & P. Harriott — Unit Operations of Chemical Engineering',
            'K. A. Gavhane — Mass Transfer-I (Nirali Prakashan)'
          ],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        },
        {
          code: 'CHE-405',
          title: 'Fertilizer Technology',
          kind: 'Theory',
          type: 'DSE',
          level: '4.0',
          ltp: '2-0-0',
          credits: 2,
          hours: 30,
          prereq: 'Attained 40 Credits of level 3.5',
          objectives: ['Cover manufacturing processes, storage, and handling of N, P, K, NPK, and bio-fertilizers.'],
          units: [
            { num: '1', title: 'Overview of Fertilizers', hours: '4L', topics: ['Macro/micro/secondary nutrients, feedstocks, Indian fertilizer industry growth'] },
            { num: '2', title: 'Nitrogenous Fertilizers', hours: '6L', topics: ['Ammonia synthesis, urea, ammonium chloride, storage & handling'] },
            { num: '3', title: 'Phosphatic Fertilizers', hours: '7L', topics: ['Single superphosphate (SSP), triple superphosphate (TSP), DAP'] },
            { num: '4', title: 'Potassic & NPK Fertilizers', hours: '7L', topics: ['MOP, SOP, mixed NPK fertilizers, storage & handling'] },
            { num: '5', title: 'Bio-Fertilizers', hours: '6L', topics: ['Vermicompost, domestic solid-waste bio-fertilizer, government schemes'] }
          ],
          outcomes: ['Explain unit operations and chemical reactions behind fertilizer manufacturing.'],
          books: [],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-406',
          title: 'Plant Utilities & Waste Management',
          kind: 'Theory',
          type: 'DSE',
          level: '4.0',
          ltp: '2-0-0',
          credits: 2,
          hours: 30,
          prereq: 'Attained 40 Credits of level 3.5',
          objectives: ['Teach industrial water treatment, process air/pollution control, fuels, and waste management.'],
          units: [
            { num: '1', title: 'Industrial Water', hours: '7L', topics: ['Hardness, boiler feed water, scale/sludge/priming/foaming, lime-soda, ion exchange, zeolite softening'] },
            { num: '2', title: 'Industrial Air & Pollution Control', hours: '6L', topics: ['Industrial air applications, cyclones, scrubbers, dust collectors, electrostatic precipitators'] },
            { num: '3', title: 'Fuel and Combustion', hours: '8L', topics: ['Industrial fuels, flash/fire/cloud points, calorific value, fire triangle, waste heat recovery'] },
            { num: '4', title: 'Introduction to Waste Management', hours: '9L', topics: ['Primary/secondary/tertiary wastewater treatment, solid waste disposal, composting, landfilling, autoclaving, recycling'] }
          ],
          outcomes: ['Optimize process utility use alongside safe water, air, and waste practices.'],
          books: [
            'P. L. Ballaney — Thermal Engineering (Khanna Publisher)',
            'R. H. Perry & D. W. Green — Perry’s Chemical Engineers’ Handbook (McGraw Hill)',
            'D. B. Dhone — Plant Utilities (Nirali Prakashan)',
            'P. N. Ananthanarayan — Basic Refrigeration & Air-Conditioning'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-407',
          title: 'Chemical Technology - II',
          kind: 'Theory',
          type: 'DSE/OEC',
          level: '4.0',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits of level 3.5',
          objectives: ['Deepen process flowsheet knowledge across inorganic, gas, pharma, and surface coating industries.'],
          units: [
            { num: '1', title: 'Sulfur and Sulfuric Acid', hours: '6L', topics: ['Finnish mining process, Claus process, Contact process for H₂SO₄'] },
            { num: '2', title: 'Fuel and Industrial Gases', hours: '8L', topics: ['Producer gas, water gas, coke oven gas, synthesis gas manufacturing'] },
            { num: '3', title: 'Nitrogen Industries', hours: '7L', topics: ['Ammonia, nitric acid, and urea flowsheets & engineering challenges'] },
            { num: '4', title: 'Phosphorus Industries', hours: '9L', topics: ['Elemental phosphorus, wet-process & electric-furnace phosphoric acid, calcium phosphates'] },
            { num: '5', title: 'Pharmaceutical Industry', hours: '8L', topics: ['Indian pharma overview, production principles, detailed penicillin manufacturing'] },
            { num: '6', title: 'Paint and Coating Industries', hours: '7L', topics: ['Surface coatings, paint constituents, general paint manufacturing process'] }
          ],
          outcomes: ['Draw flowsheets and evaluate industrial problems in inorganic, gas, pharma, and paint sectors.'],
          books: [
            'M. Gopala Rao & M. Sittig — Dryden’s Outlines of Chemical Technology (Affiliated East-West)',
            'G. T. Austin — Shreve’s Chemical Process Industries (McGraw Hill)',
            'O. P. Gupta — Chemical Process Technology (Khanna Publishing House)'
          ],
          eResources: ['archive.nptel.ac.in/courses/103/103/103103218/', 'archive.nptel.ac.in/courses/103/106/103106109/', 'ocw.mit.edu']
        },
        {
          code: 'CHE-408',
          title: 'Chemical Technology - II (Lab)',
          kind: 'Practical',
          type: 'DSE/OEC',
          level: '4',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 credits of level 3.5',
          note: 'Minimum 5 practicals performed. (PDF detail page 67 has a header typo reading "Semester III", though the scheme places CHE-408 in Semester 4.)',
          objectives: ['Analyze water quality, adsorption, detergents, soaps, and suspended particulate matter.'],
          practicals: [
            { num: '1', topic: 'Determine total hardness of water.', hours: '4P' },
            { num: '2', topic: 'Determine Biological Oxygen Demand (BOD).', hours: '5P' },
            { num: '3', topic: 'Determine Chemical Oxygen Demand (COD).', hours: '5P' },
            { num: '4', topic: 'Effect of activated carbon dosage on methylene blue via spectrophotometer.', hours: '4P' },
            { num: '5', topic: 'Determine cleaning effectiveness of detergent.', hours: '4P' },
            { num: '6', topic: 'Determine filler content in soap.', hours: '4P' },
            { num: '7', topic: 'Estimate suspended particulate matter in air via high-volume sampler.', hours: '4P' }
          ],
          outcomes: ['Interpret environmental and industrial quality tests against process standards.'],
          books: [],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        },
        {
          code: 'CHE-409',
          title: 'Petroleum Refining & Petrochemical Technology',
          kind: 'Theory',
          type: 'DSE/OEC',
          level: '4.0',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits each for level 3.5',
          objectives: ['Cover modern crude refining, petrochemicals, fuel specifications, and refinery simulators.'],
          units: [
            { num: '1', title: 'Introduction & Primary Processing', hours: '9L', topics: ['Crude origin/classification, ADU/VDU, HAZOP, TBP/SimDist/PONA, zeolites, bimetallic catalysts, CCS in refineries'] },
            { num: '2', title: 'Secondary Processing', hours: '9L', topics: ['Hydrocracking, reforming, coking, FCC, hydrotreating, sweetening, isomerization, alkylation, bio-oil co-processing'] },
            { num: '3', title: 'Treatment Techniques', hours: '6L', topics: ['Clay contacting, H₂SO₄/SO₂ treating, visbreaking, solvent deasphalting'] },
            { num: '4', title: 'Petrochemicals', hours: '9L', topics: ['Olefins, aromatics, methanol, syngas, PDH, oxo, MTO, cumene, styrene, phthalic anhydride, polymers/rubbers, Fischer–Tropsch'] },
            { num: '5', title: 'Properties of Petroleum Products', hours: '6L', topics: ['SG, viscosity, flash/fire/cloud/pour/smoke points, octane & cetane, Euro/ASTM/BIS, TAN'] },
            { num: '6', title: 'Simulation Tools', hours: '6L', topics: ['Steady-state vs dynamic modelling; Aspen HYSYS, KBC Petro-SIM, AVEVA PRO-II, Siemens gPROMS'] }
          ],
          outcomes: ['Understand refining flowsheets, petrochemical routes, fuel specs, and simulation platforms.'],
          books: [
            'B. K. Bhaskara Rao — Bulk Chemicals from Petroleum & Modern Petroleum Refining Processes',
            'W. L. Nelson — Petroleum Refinery Engineering (McGraw Hill)',
            'O. P. Gupta — Elements of Petroleum Refinery Engineering (Khanna)',
            'S. Maitra & O. P. Gupta — Elements of Petrochemical Engineering (Khanna)'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-410',
          title: 'Petroleum Refining & Petrochemical Technology (Lab)',
          kind: 'Practical',
          type: 'DSE/OEC',
          level: '4.0',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 Credits each for level 3.5',
          objectives: ['Test crude/oil physical properties and simulate refining units in Aspen HYSYS.'],
          practicals: [
            { num: '1', topic: 'API gravity measurement of crude oil.' },
            { num: '2', topic: 'Determination of pour point of crude oil.' },
            { num: '3', topic: 'Determination of cloud point of crude oil.' },
            { num: '4', topic: 'Viscosity determination of engine oil.' },
            { num: '5', topic: 'Carbon residue analysis of a given sample.' },
            { num: '6', topic: 'Measure refractive index of crude oil.' },
            { num: '7', topic: 'Measure water content in crude oil.' },
            { num: '8', topic: 'Simulate Claus process in SulSim (Aspen HYSYS).' },
            { num: '9', topic: 'Simulate natural gas sweetening in Aspen HYSYS.' },
            { num: '10', topic: 'Dynamic simulation of a flash drum in Aspen HYSYS.' }
          ],
          outcomes: ['Perform core crude characterization and introductory HYSYS refining simulations.'],
          books: ['B. K. Bhaskara Rao, W. L. Nelson, O. P. Gupta & Aspen HYSYS Manual'],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        }
      ]
    },

    {
      num: 5,
      id: 'sem-5',
      title: 'Semester 5',
      subtitle: 'Equipment Design, Heat & Mass Transfer II, Control, Modelling & Project Engineering',
      totalCredits: 24,
      electiveSlots: [
        { type: 'AEC', title: 'Ability Enhancement Course', credits: 2 },
        { type: 'SEC', title: 'Skill Enhancement Course', credits: 4 },
        { type: 'OEC & Others', title: 'Open Elective & University Courses', credits: 8 }
      ],
      courses: [
        {
          code: 'CHE-501',
          title: 'Heat Transfer - II',
          kind: 'Theory',
          type: 'DCC',
          level: '4.5',
          ltp: '2-1-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits of level 4.0',
          objectives: ['Apply heat transfer laws to industrial exchangers, boilers, condensers, and evaporators.'],
          units: [
            { num: '1', title: 'Resistance Network & Overall U', hours: '5L + 3T', topics: ['Pipe resistances, overall U, LMTD derivation, fouling coefficients'] },
            { num: '2', title: 'Heat Exchangers & Fins', hours: '10L + 5T', topics: ['Double-pipe, shell-and-tube, plate-frame, finned tube, baffles, P/R/F correction factors, fin efficiency'] },
            { num: '3', title: 'Boiling & Boilers', hours: '5L + 2T', topics: ['Boiling curve, boiler classification, Cochran, Lamont, Babcock & Wilcox boilers'] },
            { num: '4', title: 'Condensation & Condensers', hours: '5L + 2T', topics: ['Dropwise vs filmwise condensation, direct/indirect condensers'] },
            { num: '5', title: 'Evaporation & Evaporators', hours: '5L + 3T', topics: ['Dühring’s rule, capacity & economy, open pan/long-tube/falling/rising/agitated evaporators, single & triple effect'] }
          ],
          outcomes: ['Select and analyze industrial heat exchangers, boilers, condensers, and multi-effect evaporators.'],
          books: [
            'D. C. Sikdar — Process Heat Transfer and Chemical Equipment Design (Khanna)',
            'W. L. McCabe & J. C. Smith — Unit Operations in Chemical Engineering, 7th Ed.',
            'B. K. Dutta — Heat Transfer Principles and Applications (PHI)'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-502',
          title: 'Heat Transfer - II (Lab)',
          kind: 'Practical',
          type: 'DCC',
          level: '4.5',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 credits of level 4.0',
          note: 'Minimum 5 practicals to be performed during the semester.',
          objectives: ['Evaluate overall U, condensation modes, boiling regimes, and evaporator economy.'],
          practicals: [
            { num: '1', topic: 'Overall U (inside & outside area) in double-pipe heat exchanger.', hours: '4P' },
            { num: '2', topic: 'Overall U in 1–4 shell-and-tube heat exchanger with F correction factor.', hours: '4P' },
            { num: '3', topic: 'Compare filmwise and dropwise condensation heat transfer.', hours: '4P' },
            { num: '4', topic: 'Convection coefficient in a vertical tube condenser.', hours: '4P' },
            { num: '5', topic: 'Study boiling regimes in a water vessel.', hours: '2P' },
            { num: '6', topic: 'Capacity and economy of an open pan evaporator.', hours: '4P' },
            { num: '7', topic: 'Working of a Lamont boiler using a model.', hours: '4P' },
            { num: '8', topic: 'Rate of heat transfer in a finned-tube heat exchanger.', hours: '4P' }
          ],
          outcomes: ['Connect experimental heat equipment data to scale-up and scale-down calculations.'],
          books: [],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        },
        {
          code: 'CHE-503',
          title: 'Mass Transfer - II',
          kind: 'Theory',
          type: 'DCC',
          level: '4.5',
          ltp: '2-0-0',
          credits: 2,
          hours: 30,
          prereq: 'Attained 40 Credits of level 4.0',
          objectives: ['Cover design principles of distillation, gas absorption, extraction, leaching, and crystallization.'],
          units: [
            { num: '1', title: 'Distillation', hours: '10L', topics: ['Flash/steam/fractional/extractive/azeotropic distillation, relative volatility, tray/packed columns, McCabe–Thiele method, reflux ratio, Murphree efficiency'] },
            { num: '2', title: 'Gas Absorption', hours: '6L', topics: ['Packed column balance, NTU, HTU, HETP, packing & porosity, solvent choice'] },
            { num: '3', title: 'Liquid–Liquid Extraction', hours: '4L', topics: ['Extract/raffinate, distribution coefficient, multistage extraction, mixer-settler & tower extractors'] },
            { num: '4', title: 'Leaching', hours: '5L', topics: ['Principles, agitated vessels/thickeners, Bollman & continuous horizontal extractors'] },
            { num: '5', title: 'Crystallization', hours: '5L', topics: ['Magma, yield, supersaturation, nucleation/growth, tank & scraped-surface crystallizers'] }
          ],
          outcomes: ['Apply mass/energy balances to design core separation and purification columns.'],
          books: [
            'K. V. Narayanan — Mass Transfer (PHI Publishers)',
            'K. A. Gavhane — Mass Transfer-II (Nirali Prakashan)',
            'W. L. McCabe, J. C. Smith & P. Harriott — Unit Operations of Chemical Engineering, 7th Ed.',
            'R. E. Treybal — Mass Transfer Operations'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-504',
          title: 'Mass Transfer - II (Lab)',
          kind: 'Practical',
          type: 'DCC',
          level: '4.5',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 Credits of level 4.0',
          note: 'Minimum 5 practicals to be performed during the semester.',
          objectives: ['Operate lab-scale packed distillation, steam distillation, extraction, Soxhlet leaching, and crystallization.'],
          practicals: [
            { num: '1', topic: 'Separate liquid mixture in lab-scale packed column.', hours: '4P' },
            { num: '2', topic: 'Calibrate concentration vs refractive index using Abbe refractometer.', hours: '4P' },
            { num: '3', topic: 'Extract rose water from rose petals via steam distillation.', hours: '4P' },
            { num: '4', topic: 'Calculate vaporizing efficiency of steam distillation apparatus.', hours: '2P' },
            { num: '5', topic: 'Separate a liquid mixture in a mixer-settler.', hours: '4P' },
            { num: '6', topic: 'Multistage liquid extraction with separating funnel.', hours: '4P' },
            { num: '7', topic: 'Extract neem oil from neem leaves using Soxhlet leaching.', hours: '4P' },
            { num: '8', topic: 'Prepare CuSO₄·5H₂O / oxalic acid crystals and compute % yield.', hours: '4P' }
          ],
          outcomes: ['Operate separation units and apply balance calculations to real mixtures.'],
          books: [
            'University Lab Manual',
            'W. L. McCabe, J. C. Smith & P. Harriott — Unit Operations of Chemical Engineering',
            'K. A. Gavhane — Mass Transfer-II (Nirali Prakashan)'
          ],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        },
        {
          code: 'CHE-505',
          title: 'Process Instrumentation & Control',
          kind: 'Theory',
          type: 'DSE/OEC',
          level: '4.5',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits each for level 4.0',
          objectives: ['Cover industrial measurement sensors, feedback/feedforward loops, and pneumatic control valves.'],
          units: [
            { num: '1', title: 'Measurement and Calibration', hours: '8L', topics: ['Direct/indirect methods, static & dynamic characteristics, vapor-pressure thermometer elements'] },
            { num: '2', title: 'Temperature Measurement', hours: '10L', topics: ['Mercury, vapor/gas-filled, bimetallic thermometers, optical & radiation pyrometers'] },
            { num: '3', title: 'Pressure Measurement', hours: '9L', topics: ['Absolute/gauge/vacuum, Bourdon/bellows/diaphragm gauges, manometers, Pirani/ionization/McLeod vacuum gauges'] },
            { num: '4', title: 'Process Control System', hours: '10L', topics: ['Agitated heated tank control, block diagrams, feedback vs feedforward, open/closed loop, servo & regulatory control'] },
            { num: '5', title: 'Control Valve', hours: '8L', topics: ['Pneumatic control valve construction, temperature/level/pressure/reboiler control applications'] }
          ],
          outcomes: ['Select instruments and control loops for temperature, pressure, level, and flow.'],
          books: [
            'G. Stephanopoulos — Chemical Process Control: Theory and Practice (PHI)',
            'D. C. Sikdar — Instrumentation and Process Control (Khanna)',
            'S. Sundaram — Process Dynamics and Control (Cengage)',
            'D. R. Coughanowr & S. E. LeBlanc — Process Systems Analysis and Control (McGraw Hill)'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-506',
          title: 'Process Instrumentation & Control (Lab)',
          kind: 'Practical',
          type: 'DSE/OEC',
          level: '4.5',
          ltp: '0-0-2',
          credits: 1,
          hours: 30,
          prereq: 'Attained 40 Credits each for level 4.0',
          note: 'Minimum 5 practicals to be performed during the semester.',
          objectives: ['Inspect thermometers, pressure gauges, thermocouples, and closed-loop control actions.'],
          practicals: [
            { num: '1', topic: 'Bimetallic thermometer construction and hot-water measurement.', hours: '4P' },
            { num: '2', topic: 'Mercury-in-glass thermometer construction and room temp measurement.', hours: '4P' },
            { num: '3', topic: 'Study different actions of control.', hours: '4P' },
            { num: '4', topic: 'Measure differential pressure with a U-tube manometer.', hours: '4P' },
            { num: '5', topic: 'Heat exchanger temperature control using proportional control.', hours: '4P' },
            { num: '6', topic: 'Bourdon gauge construction and pressure measurement.', hours: '4P' },
            { num: '7', topic: 'Thermocouple temperature measurement.', hours: '4P' },
            { num: '8', topic: 'Automatic temperature control of an agitated heated water tank.', hours: '2P' }
          ],
          outcomes: ['Model basic input/output control loops and assess sensor characteristics.'],
          books: [],
          eResources: ['vlab.co.in', 'learncheme.com/virtual-laboratories', 'chemcollective.org/vlabs']
        },
        {
          code: 'CHE-507',
          title: 'Modelling and Simulation',
          kind: 'Theory',
          type: 'DSE/OEC',
          level: '4.5',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits each for level 4.0',
          objectives: ['Translate real physical, engineering, and biological systems into deterministic, empirical, stochastic, and fuzzy models.'],
          units: [
            { num: '1', title: 'Differential Equations & Linear Algebra', hours: '6L', topics: ['Matrices, linear systems, vector spaces, ODEs, PDEs'] },
            { num: '2', title: 'Deterministic Mathematical Modelling', hours: '9L', topics: ['Static models (reactor mole balance, packed bed ΔP, pump power); dynamic models (batch, CSTR, Fick’s 2nd law)'] },
            { num: '3', title: 'Empirical & Data-Driven Modelling', hours: '9L', topics: ['Linear/logistic/non-linear regression, Buckingham Pi theorem, moving average model'] },
            { num: '4', title: 'Stochastic Modelling', hours: '9L', topics: ['Probability basics, Markov chains, Brownian motion, random walk, Poisson process'] },
            { num: '5', title: 'Fuzzy Modelling', hours: '6L', topics: ['Fuzzy sets, membership functions, fuzzy rules, defuzzification'] },
            { num: '6', title: 'Miscellaneous Examples', hours: '6L', topics: ['Lotka–Volterra predator-prey, SIR/SEIR epidemic models, logistic growth'] }
          ],
          outcomes: ['Select, simplify, validate, and communicate mathematical models for real-world systems.'],
          books: [
            'F. R. Giordano & M. D. Weir — A First Course in Mathematical Modeling',
            'E. A. Bender — An Introduction to Mathematical Modelling',
            'Perry’s Chemical Engineers’ Handbook'
          ],
          eResources: ['nptel.ac.in', 'edx.org', 'sciencedirect.com', 'ocw.mit.edu']
        },
        {
          code: 'CHE-508',
          title: 'Modelling and Simulation (Lab)',
          kind: 'Practical',
          type: 'DSE/OEC',
          level: '4.5',
          ltp: '0-0-2',
          credits: 1,
          creditNote: 'Scheme table (p.6) lists 1 credit; detail sheet (p.85) lists 3 credits (30 hrs + project).',
          hours: 30,
          prereq: 'Attained 40 Credits each for level 3.5',
          note: 'Includes a project in Mathematical Modelling and Simulation.',
          objectives: ['Practice Python scientific stack, MATLAB/Simulink, and Aspen Plus unit simulations.'],
          practicals: [
            { num: '1', topic: 'Basic functions of pandas in Python.', hours: '2P' },
            { num: '2', topic: 'Visualization using seaborn, matplotlib, and MATLAB.', hours: '2P' },
            { num: '3', topic: 'Solve linear equation systems using NumPy and MATLAB.', hours: '2P' },
            { num: '4', topic: 'Solve ODEs using SciPy and MATLAB ode45.', hours: '2P' },
            { num: '5', topic: 'Fuzzy logic heater controller using scikit-fuzzy and Simulink.', hours: '2P' },
            { num: '6', topic: 'Simulate random walk and Brownian motion in Python & MATLAB.', hours: '2P' },
            { num: '7', topic: 'Batch reactor with multiple reactions in Python & MATLAB.', hours: '2P' },
            { num: '8', topic: 'Steady-state CSTR simulation in Aspen Plus.', hours: '2P' },
            { num: '9', topic: 'Steady-state PFR simulation in Aspen Plus.', hours: '2P' },
            { num: '10', topic: 'Binary distillation column (RadFrac) in Aspen Plus.', hours: '2P' },
            { num: '11', topic: 'RadFrac design-spec-vary, convergence, and column sizing.', hours: '2P' },
            { num: '12', topic: 'Batch reactor simulation in Aspen Plus.', hours: '2P' },
            { num: '13', topic: 'Pumps, valves, mixers, splitters, and decanters in Aspen Plus.', hours: '2P' },
            { num: '14', topic: 'Heat exchanger simulation in Aspen Plus.', hours: '2P' },
            { num: '15', topic: 'Sensitivity analysis in Aspen Plus.', hours: '2P' }
          ],
          outcomes: [
            'Implement numerical and flowsheet simulations across Python, MATLAB, and Aspen Plus.'
          ],
          books: [
            'J. M. Kinder — A Student’s Guide to Python for Physical Modeling',
            'W. J. Palm III — Introduction to MATLAB for Engineers',
            'Aspen Plus User Manual'
          ],
          eResources: ['python.org', 'in.mathworks.com', 'aspentech.com', 'nptel.ac.in', 'swayam.org']
        },
        {
          code: 'CHE-509',
          title: 'Process Equipment Design',
          kind: 'Theory',
          type: 'DSE',
          level: '4.5',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits each for level 3.5 & 4.0',
          objectives: ['Develop design fundamentals for vessels, heads, supports, storage/reaction tanks, and contact columns.'],
          units: [
            { num: '1', title: 'Design of Pressure Vessels', hours: '6L', topics: ['Cylindrical, spherical, and conical pressure vessels'] },
            { num: '2', title: 'Heads & Supports', hours: '10L', topics: ['Flat & flanged heads; skirt, ring, and saddle supports'] },
            { num: '3', title: 'Agitated, Storage & Reaction Vessels', hours: '8L', topics: ['Storage tank design, agitated vessels, and reaction vessels'] },
            { num: '4', title: 'Phase Separation Equipment', hours: '10L', topics: ['Gas-phase continuous and liquid-phase continuous separators'] },
            { num: '5', title: 'Heat Exchangers & Gas–Liquid Contact', hours: '11L', topics: ['Heat transfer equipment, distillation columns, absorption columns'] }
          ],
          outcomes: ['Select and size core chemical process vessels and separation equipment.'],
          books: [
            'R. H. Perry — Chemical Engineers’ Handbook, 7th Ed.',
            'R. K. Sinnott — Coulson & Richardson’s Chemical Engineering Design, Vol. 6',
            'L. E. Brownell & E. H. Young — Process Equipment Design: Vessel Design',
            'B. C. Bhattacharyya — Introduction to Chemical Equipment Design (CBS)',
            'D. Q. Kern — Process Heat Transfer',
            'V. V. Mahajani & S. B. Umarji — Joshi’s Process Equipment Design, 4th Ed.'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        },
        {
          code: 'CHE-510',
          title: 'Project Engineering',
          kind: 'Theory',
          type: 'DSE',
          level: '4.5',
          ltp: '3-0-0',
          credits: 3,
          hours: 45,
          prereq: 'Attained 40 Credits each for level 3.5 & 4.0',
          objectives: ['Cover plant siting, regulatory clearances, piping layout, economics, cash flow, and profitability analysis.'],
          units: [
            { num: '1', title: 'Process Design and Development', hours: '11L', topics: ['Plant location, site selection, CCOE & MoEF clearances, steam distribution, pumps & compressors'] },
            { num: '2', title: 'Plant Design', hours: '8L', topics: ['Piping design, equipment tie-ins, plant layout, insulation support'] },
            { num: '3', title: 'Process Economics', hours: '8L', topics: ['Time value of money, depreciation (SL, DB, DDB, SYD methods)'] },
            { num: '4', title: 'Cash Flow', hours: '9L', topics: ['Balance sheets, fixed vs variable costs, break-even analysis charts'] },
            { num: '5', title: 'Profitability Analysis', hours: '9L', topics: ['Rate of return, payout time, overall cost analysis, economic tradeoffs'] }
          ],
          outcomes: ['Prepare technical, financial, and economic feasibility evaluations for process projects.'],
          books: [
            'J. M. Coulson, J. F. Richardson & R. K. Sinnott — Chemical Engineering Vol. 6',
            'M. S. Peters & K. D. Timmerhaus — Plant Design and Economics for Chemical Engineers, 5th Ed.',
            'V. Ganapathy — Industrial Boilers and Heat Recovery Steam Generators',
            'V. Sivasubramanian — Process Economics and Industrial Management (Galgotia)'
          ],
          eResources: ['onlinelibrary.wiley.com', 'ocw.mit.edu', 'cheme.stanford.edu', 'link.springer.com']
        }
      ]
    },

    {
      num: 6,
      id: 'sem-6',
      title: 'Semester 6',
      subtitle: 'Industry / On-the-Job Training (IOJ) — Full-Semester Capstone Field Immersion',
      totalCredits: 16,
      electiveSlots: [],
      courses: [
        {
          code: 'IOJ',
          title: 'Industry / On-the-Job Training (IOJ)',
          kind: 'Internship',
          type: 'DCC',
          level: '4.5',
          ltp: '- - -',
          credits: 16,
          hours: null,
          prereq: 'Completion of coursework through Semester 5 (subject to DSEU rules)',
          objectives: [
            'Bridge classroom unit operations, safety, and design theory with live industrial operations.',
            'Document real plant workflows, process parameters, and project findings professionally.'
          ],
          units: [
            {
              num: '1',
              title: 'Semester-Long Industrial Placement',
              hours: '16 Credits',
              topics: [
                'Full-term practical exposure listed in the official Semester 6 scheme (p.6) as IOJ (DCC, 16 credits).',
                'No separate subject code or unit table is printed inside the 2024–25 syllabus PDF — follow your department’s latest IOJ handbook and supervisor guidelines.'
              ]
            }
          ],
          outcomes: [
            'Demonstrate workplace safety discipline, real plant observation skills, and structured engineering reporting.'
          ],
          books: [],
          eResources: ['nptel.ac.in', 'vlab.co.in']
        }
      ]
    }
  ]
};

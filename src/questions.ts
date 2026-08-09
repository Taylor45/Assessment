import { Question, Dimension } from './types';

export const dimensions: Dimension[] = [
  {
    id: 1,
    name: "Planning & Design",
    subtitle: "Foundational Equity",
    purpose: "This section assesses the extent to which equity is embedded in the conceptualisation and design of M&E practices. It considers how historical and structural inequities are acknowledged, how diverse perspectives are incorporated, how local contexts and cultures are reflected in M&E practices, and whether the evidence generated supports equity-oriented decision-making.",
    questionIds: [1, 2, 3, 4, 5, 6, 7, 8, 9],
    feedback: {
      L1: "Your current approach largely reflects conventional M&E practices. While functional, it may reinforce existing power structures and miss opportunities to centre equity.",
      L2: "Your approach shows movement toward equity. There are intentional efforts to include participation and equity considerations, but deeper integration is needed.",
      L3: "Your approach reflects a transformative, equity-centred M&E system. It actively challenges systemic inequities and centres community knowledge and participation.",
      tie: "Your Planning & Design profile is mixed, with some elements of conventional practice alongside growing equity considerations. Clarifying your core philosophical alignment could help unify your approach."
    }
  },
  {
    id: 2,
    name: "Implementation",
    subtitle: "Power and Participation",
    purpose: "This section assesses who is involved and how decisions are made.",
    questionIds: [10, 11, 12, 13, 14, 15],
    feedback: {
      L1: "Your current approach largely reflects conventional M&E practices. While functional, it may reinforce existing power structures and miss opportunities to centre equity.",
      L2: "Your approach shows movement toward equity. There are intentional efforts to include participation and equity considerations, but deeper integration is needed.",
      L3: "Your approach reflects a transformative, equity-centred M&E system. It actively challenges systemic inequities and centres community knowledge and participation.",
      tie: "Your M&E implementation shows a balanced or shifting model of participation. While some stages consult community members, other key decisions or resource structures remain donor-led."
    }
  },
  {
    id: 3,
    name: "Data Analysis & Interpretation",
    subtitle: "Cultural Competence",
    purpose: "This section explores how data are interpreted, validated, and contextualised to ensure findings are credible, culturally appropriate, and meaningful to the communities they represent.",
    questionIds: [16, 17, 18, 19, 20, 21, 22, 23],
    feedback: {
      L1: "Your current approach largely reflects conventional M&E practices. While functional, it may reinforce existing power structures and miss opportunities to centre equity.",
      L2: "Your approach shows movement toward equity. There are intentional efforts to include participation and equity considerations, but deeper integration is needed.",
      L3: "Your approach reflects a transformative, equity-centred M&E system. It actively challenges systemic inequities and centres community knowledge and participation.",
      tie: "You have mixed practices in data analysis. While you recognize the importance of local context, systematic protocols for shared interpretation, validation, and data ownership are not yet fully established."
    }
  },
  {
    id: 4,
    name: "Use of Findings & Accountability",
    subtitle: "Systemic Change",
    purpose: "Focuses on the commitment to systemic change",
    questionIds: [24, 25, 26, 27, 28, 29, 30],
    feedback: {
      L1: "Your current approach largely reflects conventional M&E practices. While functional, it may reinforce existing power structures and miss opportunities to centre equity.",
      L2: "Your approach shows movement toward equity. There are intentional efforts to include participation and equity considerations, but deeper integration is needed.",
      L3: "Your approach reflects a transformative, equity-centred M&E system. It actively challenges systemic inequities and centres community knowledge and participation.",
      tie: "Your use of findings reflects a transitional stage of accountability. You demonstrate transparency in sharing findings but face limitations in translating those insights into broader systemic action or policy reform."
    }
  }
];

export const questions: Question[] = [
  // --- DIMENSION 1: PLANNING & DESIGN ---
  {
    id: 1,
    dimensionId: 1,
    section: "Philosophical Alignment and Equity Orientation",
    text: "Which of the following best describes how equity is embedded within your M&E practices?",
    options: [
      {
        text: "Equity is partially integrated",
        level: "L2",
        description: "M&E practices incorporate some equity-related principles; such as disaggregated data, inclusive participation, intersectionality, and attention to marginalised groups, but these are applied inconsistently and are not yet systematically embedded across the M&E cycle.",
        feedback: "Developing Equity:\nYour M&E practices demonstrate growing attention to equity through approaches such as inclusive participation, cultural responsiveness, intersectionality, and critical inquiry. Strengthen these practices by applying them consistently across all stages of the M&E process."
      },
      {
        text: "Equity is embedded throughout M&E practices",
        level: "L3",
        description: "Equity is a foundational principle that shapes the M&E practice and issues such as power, context, inclusion, culture, and diverse perspectives are considered.",
        feedback: "Highly Equitable / Transformative:\nEquity is embedded throughout your M&E practices. Evidence is generated and used in ways that recognise multiple ways of knowing, value community perspectives, and address systemic inequities to promote more just and inclusive development outcomes."
      },
      {
        text: "Equity is not explicitly considered",
        level: "L1",
        description: "M&E practices primarily focus on accountability, performance, and results, with little or no consideration of equity, inclusion, culture, diversity, historical or structural inequities, or power dynamics.",
        feedback: "Conventional/needs improvement:\nYour M&E practices are primarily accountability- and performance-oriented and do not yet explicitly integrate equity into their design or implementation. Consider embedding equity principles throughout planning, data collection, analysis, reporting, and evidence use to better understand who benefits, who is excluded, and why."
      }
    ]
  },
  {
    id: 2,
    dimensionId: 1,
    section: "Philosophical Alignment and Equity Orientation",
    text: "To what extent are your M&E practices grounded in local and Indigenous knowledge systems?",
    options: [
      {
        text: "Fully integrated",
        level: "L3",
        description: "Local and Indigenous knowledge systems are recognised as legitimate sources of evidence and are intentionally embedded throughout the M&E process. M&E practices value multiple ways of knowing and use local knowledge alongside other forms of evidence to support contextually relevant, culturally responsive, and equitable decision-making.",
        feedback: "Highly Equitable / Transformative: Your M&E practices intentionally integrate local and Indigenous knowledge throughout planning, implementation, analysis, reporting, and learning. By valuing multiple ways of knowing, your approach generates evidence that is more relevant, culturally responsive, and equitable."
      },
      {
        text: "Not at all",
        level: "L1",
        description: "Local and Indigenous knowledge systems are not explicitly recognised or integrated into M&E practices. M&E primarily relies on conventional approaches and externally defined sources of evidence.",
        feedback: "Conventional/needs improvement:\nYour M&E practices primarily rely on conventional approaches, with limited recognition of local and Indigenous knowledge systems as legitimate sources of evidence. Consider engaging communities more intentionally and incorporating local knowledge throughout the M&E process."
      },
      {
        text: "Limited integration",
        level: "L2",
        description: "Local and Indigenous knowledge systems are recognised in some aspects of M&E (e.g., stakeholder consultations or contextual analysis), but they are applied inconsistently and are not systematically integrated across planning, data collection, analysis, reporting, and learning.",
        feedback: "Developing Equity:\nYour M&E practices acknowledge local and Indigenous knowledge in some areas, but these knowledge systems are not yet consistently embedded across the M&E cycle. Strengthen your approach by integrating local knowledge more intentionally throughout M&E design and implementation."
      }
    ]
  },
  {
    id: 3,
    dimensionId: 1,
    section: "Philosophical Alignment and Equity Orientation",
    text: "Do your M&E practices critically examine and challenge traditional dominant monitoring and evaluation paradigms to ensure contextually relevant and equitable evaluation practice?",
    options: [
      {
        text: "Partially",
        level: "L2",
        description: "Questions traditional approaches to some extent and considers the context and culture in which programmes operate.",
        feedback: "Developing Equity:\nM&E practices have begun to adopt principles like Cultural Competency, critical inquiry, decoloniality and indigenisation but lack a foundational shift."
      },
      {
        text: "Yes",
        level: "L3",
        description: "Explicitly challenges traditional approach to M&E and dominant paradigms. Prioritises information needs of the communities affected, has meaningful participation. uses decolonial, Afrocentric and transformative approaches.",
        feedback: "Highly Equitable/Transformative:\nThe M&E practice is explicitly rooted in African ways of knowing, understanding and interpreting the world, uses a decolonised logic model or theory of change, and aims to address systemic inequities in development outcomes."
      },
      {
        text: "No",
        level: "L1",
        description: "Primarily relies on traditional evaluation models and methodologies without critically examining whose information needs are prioritised, whose knowledge is prioritised or how power and context influence evaluation.",
        feedback: "Conventional/needs improvement:\nM&E Practices are based on traditional dominant models and do not explicitly cite or challenge power structures, and do not consider culture or context."
      }
    ]
  },
  {
    id: 4,
    dimensionId: 1,
    section: "Equity Focus",
    text: "To what extent are equity considerations embedded in your M&E indicators, data collection, analysis, and reporting?",
    options: [
      {
        text: "Strong focus on equity",
        level: "L3",
        description: "Equity considerations are intentionally embedded throughout M&E indicators, data collection, analysis, and reporting. Evidence is routinely disaggregated and analysed to understand disparities, inform equitable decision-making, and address systemic inequities.",
        feedback: "Highly Equitable / Transformative:\nEquity is embedded throughout your M&E practices. Evidence is intentionally generated and used to identify disparities, understand their underlying causes, and support more equitable programme and policy decisions."
      },
      {
        text: "Moderate focus on equity",
        level: "L2",
        description: "M&E practices include some equity-focused indicators and disaggregated data (e.g., gender, age, disability, or location), but these are applied inconsistently across data collection, analysis, and reporting.",
        feedback: "Developing Equity:\nYour M&E practices demonstrate growing attention to equity, but implementation is inconsistent. Strengthen the systematic use of equity-focused indicators and analyses throughout the M&E cycle."
      },
      {
        text: "Minimal focus on equity",
        level: "L1",
        description: "M&E practices focus primarily on overall programme performance and results, with little or no attention to equity in indicators, data collection, analysis, or reporting.",
        feedback: "Conventional/needs improvement:\nYour M&E practices primarily assess overall programme performance without explicitly examining equity. Consider incorporating equity-focused indicators and analysing how different groups experience programme outcomes."
      }
    ]
  },
  {
    id: 5,
    dimensionId: 1,
    section: "Equity Focus",
    text: "To what extent do your M&E practices apply an intersectional approach to understand how different characteristics and contexts shape people's experiences and programme outcomes?",
    options: [
      {
        text: "Not at all",
        level: "L1",
        description: "M&E practices do not apply an intersectional approach. Characteristics such as gender, age, disability, socio-economic status, and location are considered separately, if at all, with little attention to how they interact to shape people's experiences and outcomes.",
        feedback: "Conventional/needs improvement:\nYour M&E practices do not yet apply an intersectional approach. As a result, important differences in how people experience programmes may be overlooked. Consider examining how multiple characteristics and contextual factors interact to influence experiences and outcomes."
      },
      {
        text: "Fully integrated",
        level: "L3",
        description: "M&E practices consistently apply an intersectional approach by considering how multiple characteristics and contextual factors interact to shape people's experiences and programme outcomes. These insights routinely inform M&E design, data collection, analysis, reporting, learning, and decision-making.",
        feedback: "Highly Equitable / Transformative:\nYour M&E practices consistently apply an intersectional approach to understand and address intersecting forms of disadvantage. This enables more nuanced analysis and supports equitable programme design, implementation, learning, and decision-making."
      },
      {
        text: "To a limited extent",
        level: "L2",
        description: "M&E practices consider some demographic characteristics and include limited disaggregation. An intersectional approach is applied in some areas, but inconsistently, and does not routinely inform data collection, analysis, reporting, or decision-making.",
        feedback: "Developing Equity:\nYour M&E practices demonstrate some application of an intersectional approach, but this is not yet consistent across the M&E cycle. Strengthen the systematic use of intersectional analysis to better understand how multiple characteristics and contexts influence programme outcomes."
      }
    ]
  },
  {
    id: 6,
    dimensionId: 1,
    section: "Equity Focus",
    text: "To what extent does your M&E system routinely collect and use disaggregated demographic and equity-related variables (e.g., gender, age, disability, socio-economic status, and location) to support equity analysis?",
    options: [
      {
        text: "Basic variables",
        level: "L2",
        description: "The M&E system routinely collects basic demographic information (e.g., gender and age) and applies limited data disaggregation. While this supports some equity analysis, important dimensions of inequality (e.g., disability, socio-economic status, or location) are not consistently captured or analysed.",
        feedback: "Developing Equity:\nYour M&E system has some capacity for equity analysis through basic demographic data and disaggregation. Strengthen your approach by routinely collecting and analysing a broader range of equity-related variables relevant to your context."
      },
      {
        text: "Limited variables",
        level: "L1",
        description: "The M&E system primarily collects programme performance data, with little or no demographic or equity-related information. Data are rarely disaggregated, limiting the ability to identify differences in outcomes across population groups.",
        feedback: "Conventional/needs improvement:\nYour M&E system has limited capacity for equity analysis because demographic and equity-related data are not routinely collected or disaggregated. Consider collecting and analysing relevant variables to better understand who benefits, who is excluded, and where disparities exist."
      },
      {
        text: "Comprehensive variables",
        level: "L3",
        description: "The M&E system routinely collects and analyses a comprehensive range of demographic and equity-related variables (e.g., gender, age, disability, socio-economic status, geographic location, and other contextually relevant characteristics). These data are systematically used to identify disparities, monitor equity outcomes, and inform programme improvement and decision-making",
        feedback: "Highly Equitable / Transformative:\nYour M&E system generates robust, disaggregated evidence that enables comprehensive equity analysis. This supports the identification of disparities, informed decision-making, and actions to promote more equitable programme outcomes."
      }
    ]
  },
  {
    id: 7,
    dimensionId: 1,
    section: "Equity Focus",
    text: "To what extent do your M&E practices explicitly examine and address power imbalances and structural inequalities?",
    options: [
      {
        text: "Yes",
        level: "L3",
        description: "Explicitly addresses power relations, exclusion, and systemic inequities.",
        feedback: "Highly Equitable / Transformative:\nThe M&E practice employs a non-negotiable, centred gender and intersectional lens to identify, track, and address systemic and historical inequities."
      },
      {
        text: "No",
        level: "L1",
        description: "Does not explicitly address power imbalances or structural inequalities.",
        feedback: "Conventional/needs improvement:\nThe M&E practice focuses on general program outcomes without explicit attention to disaggregated data or impact on marginalised groups."
      },
      {
        text: "Partially",
        level: "L2",
        description: "Recognises some inequalities and includes limited equity-focused approaches.",
        feedback: "Developing Equity:\nThe M&E practice tracks outcomes based on basic demographic categories (e.g., gender, age) but lacks an intersectional lens."
      }
    ]
  },
  {
    id: 8,
    dimensionId: 1,
    section: "Evaluation Questions",
    text: "To what extent are your evaluation questions framed with an explicit focus on equity?",
    options: [
      {
        text: "Somewhat equity-focused",
        level: "L2",
        description: "Evaluation questions explore differences across population groups and include some equity-related considerations, but these are applied inconsistently and do not routinely examine the underlying causes of inequities.",
        feedback: "Developing Equity:\nYour evaluation questions recognise differences across groups but place limited emphasis on understanding the drivers of inequity. Strengthen your approach by asking why disparities exist and how programme design, context, or power dynamics influence outcomes."
      },
      {
        text: "Clearly equity-focused",
        level: "L3",
        description: "Evaluation questions explicitly examine who benefits, who is left behind, and how power, context, and structural inequalities influence programme outcomes. These questions guide evidence generation and support equitable decision-making.",
        feedback: "Highly Equitable / Transformative:\nYour evaluation questions are intentionally framed through an equity lens, using critical inquiry to understand and address the underlying causes of inequitable outcomes. This supports more inclusive learning and equitable programme and policy decisions."
      },
      {
        text: "Narrowly framed",
        level: "L1",
        description: "Evaluation questions focus primarily on programme performance, effectiveness, and efficiency, with little or no explicit attention to equity or the experiences of different population groups.",
        feedback: "Conventional/needs improvement:\nYour evaluation questions focus mainly on whether the programme achieved its intended results. Consider incorporating questions that examine who benefits, who is excluded, and whether outcomes differ across population groups."
      }
    ]
  },
  {
    id: 9,
    dimensionId: 1,
    section: "Evaluation Questions",
    text: "Which best describes the focus of your evaluation questions?",
    options: [
      {
        text: "Explicitly examines power, exclusion, and systemic inequities",
        level: "L3",
        description: "Evaluation questions intentionally explore how power relations, exclusion, institutional practices, and structural inequities influence programme processes and outcomes. Findings are used to inform more equitable policies and practices.",
        feedback: "Highly Equitable / Transformative:\nYour evaluation questions move beyond describing differences to critically examining the root causes of inequities. This supports evidence-informed action to address systemic barriers and promote more equitable development outcomes."
      },
      {
        text: "Includes some analysis of differences across groups",
        level: "L2",
        description: "Evaluation questions examine differences in access, participation, and outcomes across population groups to identify who benefits and who is left behind, but they provide limited insight into the underlying causes of inequities.",
        feedback: "Developing Equity:\nYour evaluation questions recognise differences across groups, but they do not consistently examine why these disparities exist. Strengthen your evaluations by exploring the contextual and structural factors that shape programme outcomes."
      },
      {
        text: "Focused on efficiency and outputs",
        level: "L1",
        description: "Evaluation questions focus primarily on programme efficiency, outputs, and overall performance, with little attention to equity or differences in outcomes across population groups.",
        feedback: "Conventional/needs improvement:\nYour evaluation questions primarily assess programme performance. Consider expanding their focus to understand how different groups experience programme processes and outcomes."
      }
    ]
  },

  // --- DIMENSION 2: IMPLEMENTATION ---
  {
    id: 10,
    dimensionId: 2,
    section: "Stakeholder Participation",
    text: "To what extent are stakeholders and communities meaningfully engaged throughout the M&E process?",
    options: [
      {
        text: "Consulted stakeholders",
        level: "L2",
        description: "The M&E practice involves communities at selected stages of the M&E process, primarily to provide feedback and validate findings.",
        feedback: "Developing Equity:\nCommunities are consulted at specific points (e.g., tool testing) and provide feedback on preliminary findings, but they do not share decision-making responsibilities."
      },
      {
        text: "Co-creators",
        level: "L3",
        description: "The M&E practice engages communities as active partners in designing, implementing, and interpreting M&E processes as well as using these findings for decision-making",
        feedback: "Highly Equitable / Transformative:\nCommunities are recognised as equal partners throughout the M&E process. They actively contribute to the design, implementation, interpretation, and use of findings, and their knowledge and lived experiences meaningfully shape decision-making and learning."
      },
      {
        text: "Passive participants (data sources)",
        level: "L1",
        description: "Stakeholders and communities primarily participate as respondents or data sources. Their involvement is generally limited to providing information, with little influence over evaluation decisions or processes",
        feedback: "Conventional/needs improvement:\nCommunities and rightsholders are primarily treated as passive subjects of data collection or as 'informants.'"
      }
    ]
  },
  {
    id: 11,
    dimensionId: 2,
    section: "Stakeholder Participation",
    text: "At which stages are communities involved in the M&E process?",
    options: [
      {
        text: "Involvement across the M&E cycle",
        level: "L3",
        description: "Communities participate throughout the M&E cycle, including planning, design, data collection, interpretation of findings, validation, and use of results",
        feedback: "Highly Equitable / Transformative:\nM&E processes are driven by the transformative principle of participation. The community and rightholders are recognised as true experts of their own lives and actively co-create M&E questions, tools, and timelines, potentially using Empowerment Evaluation."
      },
      {
        text: "Not involved",
        level: "L1",
        description: "The M&E practice does not involve communities in any stage of the process.",
        feedback: "Conventional/needs improvement:\nCommunities are only involved in the M&E process as people from whom data is collected."
      },
      {
        text: "Involvement at selected stages",
        level: "L2",
        description: "The M&E practice involves communities in selected stages such as data collection or reporting.",
        feedback: "Developing Equity:\nCommunities are consulted at specific points (e.g., tool testing) and provide feedback on preliminary findings."
      }
    ]
  },
  {
    id: 12,
    dimensionId: 2,
    section: "Stakeholder Participation",
    text: "To what extent does your organisation recognise and appropriately support community members for their contributions to M&E processes?",
    options: [
      {
        text: "Sometimes",
        level: "L2",
        description: "Community members receive some recognition or support (e.g., transport reimbursement, refreshments, certificates, or honoraria where appropriate), but practices are inconsistent across M&E activities.",
        feedback: "Developing Equity:\nYour organisation recognises and supports community participation in some M&E activities, but practices are inconsistent. Develop clear and equitable approaches to recognising community contributions across the M&E process."
      },
      {
        text: "Yes, consistently",
        level: "L3",
        description: "The organisation has a fair, transparent, and context-appropriate approach to recognising and supporting community members for their contributions to M&E. Recognition and support are applied consistently and help reduce barriers to meaningful participation.",
        feedback: "Highly Equitable / Transformative: Your organisation consistently values community members as essential contributors to M&E. Fair and contextually appropriate recognition and support help foster trust, strengthen participation, and promote equitable partnerships throughout the M&E process."
      },
      {
        text: "No",
        level: "L1",
        description: "Community members receive little or no recognition or support for their contributions to M&E activities. Participation is expected without appropriate acknowledgement or support.",
        feedback: "Conventional / Needs Improvement: Your organisation provides little or no formal recognition or support for community members' contributions to M&E. Consider adopting fair, transparent, and context-appropriate approaches to recognising participation and reducing barriers to engagement."
      }
    ]
  },
  {
    id: 13,
    dimensionId: 2,
    section: "Methodological Choice",
    text: "To what extent are M&E methods selected and adapted to reflect programme context, stakeholder perspectives, and equity objectives?",
    options: [
      {
        text: "Completely aligned",
        level: "L3",
        description: "M&E methods are intentionally selected and adapted to reflect programme context, stakeholder perspectives, and equity objectives. They are culturally responsive, participatory, and contextually appropriate, valuing multiple ways of knowing to generate relevant and equitable evidence.",
        feedback: "Highly Equitable / Transformative:\nYour M&E methods are intentionally designed to promote equity by valuing local knowledge, lived experience, and diverse ways of knowing. This helps generate evidence that is culturally relevant, contextually appropriate, and useful for equitable decision-making."
      },
      {
        text: "Limited alignment",
        level: "L1",
        description: "M&E methods are selected primarily for organisational convenience, donor requirements, or efficiency, with little consideration of programme context, stakeholder perspectives, or equity objectives.",
        feedback: "Conventional / Needs Improvement:\nMethods are selected primarily for efficiency and standardisation, with limited adaptation to local context or stakeholder perspectives. Consider selecting methods that are more responsive to the programme context and the diverse experiences of participants."
      },
      {
        text: "Partially aligned",
        level: "L2",
        description: "M&E methods are selected with some consideration of programme context and include a mix of quantitative and qualitative approaches. However, adaptations to local contexts, stakeholder perspectives, and equity objectives are inconsistent.",
        feedback: "Developing Equity:\nYour M&E methods demonstrate some adaptation to context and stakeholder needs, but these practices are not yet applied consistently. Strengthen your approach by systematically considering equity objectives when selecting and adapting methods."
      }
    ]
  },
  {
    id: 14,
    dimensionId: 2,
    section: "Methodological Choice",
    text: "Are culturally and contextually appropriate methods routinely used in your evaluations?",
    options: [
      {
        text: "Limited",
        level: "L2",
        description: "Some M&E methods are adapted to the local context or include participatory and qualitative approaches, but cultural responsiveness is applied inconsistently across the evaluation process.",
        feedback: "Developing Equity:\nYour M&E practices demonstrate some adaptation to local contexts, but culturally responsive methods are not yet applied consistently. Strengthen your approach by systematically integrating culturally appropriate methods throughout the M&E process."
      },
      {
        text: "Extensive",
        level: "L3",
        description: "M&E practices consistently use culturally responsive and contextually appropriate methods that reflect local knowledge, languages, values, and lived experiences. Methods are adapted to the local context and support meaningful participation and equitable evidence generation.",
        feedback: "Highly Equitable / Transformative:\nYour M&E practices consistently use culturally responsive and locally grounded methods that value diverse ways of knowing and lived experiences. This strengthens the relevance, credibility, and equity of the evidence generated."
      },
      {
        text: "Not at all",
        level: "L1",
        description: "M&E practices rely primarily on standardised methods with little or no adaptation to local cultures, contexts, languages, or community realities.",
        feedback: "Conventional / Needs Improvement:\nYour M&E practices rely mainly on standardised methods with limited attention to cultural and contextual relevance. Consider adapting methods to better reflect local realities, values, and ways of knowing."
      }
    ]
  },
  {
    id: 15,
    dimensionId: 2,
    section: "Resource Control",
    text: "To what extent do stakeholders influence decisions about the allocation and use of M&E resources, while recognising organisational and legal responsibilities for budget oversight?",
    options: [
      {
        text: "Collaboratively influenced",
        level: "L3",
        description: "Stakeholders meaningfully influence decisions about M&E resource priorities and use, including resources for participation, accessibility, and capacity strengthening, while organisational management retains legal and fiduciary responsibility for budget oversight.",
        feedback: "Highly Equitable / Transformative:\nResource decisions are made collaboratively, ensuring M&E investments reflect stakeholder priorities while meeting organisational governance requirements."
      },
      {
        text: "Organisation-led",
        level: "L1",
        description: "Decisions about M&E resources are made primarily by donors or organisational management, with little or no stakeholder input..",
        feedback: "Conventional/needs improvement:\nResource allocation is largely determined by organisational or donor priorities, with limited stakeholder influence."
      },
      {
        text: "Partially shared",
        level: "L2",
        description: "Stakeholders are consulted on some decisions about M&E resources and resource use, but final decisions remain largely with the organisation.",
        feedback: "Developing Equity:\nStakeholders have some influence over resource priorities, but participation in decision-making is inconsistent."
      }
    ]
  },

  // --- DIMENSION 3: DATA ANALYSIS & INTERPRETATION ---
  {
    id: 16,
    dimensionId: 3,
    section: "Cultural Competence in Analysis",
    text: "To what extent do your M&E practices ensure that data are interpreted in ways that are valid, culturally appropriate, and relevant to the local context?",
    options: [
      {
        text: "Inconsistently considered",
        level: "L2",
        description: "Data interpretation considers contextual and cultural factors in some cases, but these are not applied consistently or through structured processes. Stakeholder perspectives may inform interpretation, but only to a limited extent.",
        feedback: "Developing Equity:\nContext and stakeholder perspectives are recognised during data interpretation, but they do not consistently shape how findings are understood or used. More systematic validation processes would strengthen the credibility and relevance of results."
      },
      {
        text: "Consistently addressed",
        level: "L3",
        description: "Data interpretation is guided by structured validation processes that incorporate contextual knowledge, cultural understanding, and meaningful stakeholder participation. Communities help interpret findings where appropriate, ensuring conclusions are locally relevant, culturally appropriate, and valid.",
        feedback: "Highly Equitable / Transformative:\nData interpretation is grounded in epistemic humility, recognising communities as experts in their own lived experiences. Findings are interpreted collaboratively to ensure they accurately reflect local realities and support equitable decision-making."
      },
      {
        text: "Rarely considered",
        level: "L1",
        description: "Data are interpreted primarily using standard analytical approaches or pre-defined success measures, with little consideration of local context, cultural appropriateness, or stakeholder perspectives.",
        feedback: "Conventional / Needs Improvement: Data interpretation relies mainly on standard methods and predefined indicators. Greater attention is needed to local context, culture, and stakeholder perspectives to improve the relevance and validity of findings."
      }
    ]
  },
  {
    id: 17,
    dimensionId: 3,
    section: "Cultural Competence in Analysis",
    text: "Who is involved in interpreting the data?",
    options: [
      {
        text: "Internal with limited external input",
        level: "L2",
        description: "Internal teams lead data interpretation but seek input from stakeholders or community members at selected stages (e.g., validating preliminary findings). Their involvement is limited and does not consistently influence conclusions.",
        feedback: "Developing Equity:\nStakeholders contribute to data interpretation in some instances, but their involvement is not yet systematic or influential. Create more opportunities for meaningful participation in interpreting findings and validating conclusions."
      },
      {
        text: "Collaborative interpretation",
        level: "L3",
        description: "Internal teams, stakeholders, and community members work together to interpret findings and make sense of the data. Diverse perspectives are intentionally incorporated to ensure findings are contextually relevant, culturally appropriate, and useful for decision-making.",
        feedback: "Highly Equitable / Transformative:\nData interpretation is grounded in epistemic humility, recognising stakeholders and communities as experts in their own lived experiences. Collaborative interpretation strengthens the validity, cultural relevance, credibility, and usefulness of evaluation findings."
      },
      {
        text: "Internal only",
        level: "L1",
        description: "Data interpretation is conducted solely by internal M&E staff or consultants, with little or no involvement from stakeholders or community members.",
        feedback: "Conventional / Needs Improvement:\nData interpretation is conducted internally, limiting opportunities for stakeholders and communities to contribute their knowledge and perspectives. Consider involving those affected by the programme to strengthen the relevance, credibility, and contextual accuracy of findings."
      }
    ]
  },
  {
    id: 18,
    dimensionId: 3,
    section: "Cultural Competence in Analysis",
    text: "To what extent are stakeholders' and communities' feedback incorporated into the validation and final interpretation of M&E findings?",
    options: [
      {
        text: "Yes",
        level: "L3",
        description: "The M&E practice systematically validates findings with communities before finalisation and meaningfully uses their feedback to inform final interpretation.",
        feedback: "Highly Equitable / Transformative:\nData analysis is grounded in the principle of epistemic humility, where the community is involved in making meaning of the data to ensure interpretations are locally valid and culturally congruent."
      },
      {
        text: "No",
        level: "L1",
        description: "The M&E practice does not involve communities in validating findings.",
        feedback: "Conventional/needs improvement:\nData is interpreted against universal, pre-defined Western success metrics, potentially leading to cultural misinterpretation."
      },
      {
        text: "Sometimes",
        level: "L2",
        description: "The M&E practice occasionally validates findings with communities before finalisation.",
        feedback: "Developing Equity:\nContextual factors are mentioned as limitations or background, but do not significantly shape the interpretation of findings."
      }
    ]
  },
  {
    id: 19,
    dimensionId: 3,
    section: "Cultural Competence in Analysis",
    text: "To what extent does the local context influence the interpretation of M&E findings?",
    options: [
      {
        text: "Moderately",
        level: "L2",
        description: "The M&E practice considers local context but mainly as background information.",
        feedback: "Developing Equity:\nContextual factors are mentioned as limitations or background, but do not significantly shape the interpretation of findings."
      },
      {
        text: "Strongly",
        level: "L3",
        description: "The M&E practice places strong emphasis on local context in interpreting findings",
        feedback: "Highly Equitable / Transformative:\nData analysis is grounded in the principle of epistemic humility, where the community is involved in making meaning of the data to ensure interpretations are locally valid and culturally congruent."
      },
      {
        text: "Not at all",
        level: "L1",
        description: "The M&E practice does not integrate local context in interpreting findings.",
        feedback: "Conventional/needs improvement:\nData is interpreted against universal, pre-defined Western success metrics, potentially leading to cultural misinterpretation."
      }
    ]
  },
  {
    id: 20,
    dimensionId: 3,
    section: "Data Ownership",
    text: "What are the protocols for data ownership?",
    options: [
      {
        text: "Clearly defined",
        level: "L3",
        description: "The M&E practice establishes clear and consistent data ownership protocols from the outset.",
        feedback: "Highly Equitable / Transformative:\nData ownership and access protocols are established before M&E begins, ensuring communities have the right to access, utilise, and even veto the sharing of their own data."
      },
      {
        text: "Not clearly defined",
        level: "L1",
        description: "The M&E practice has unclear or absent data ownership protocols.",
        feedback: "Conventional/needs improvement:\nAll raw data is owned by the NGO/CBO or donor, and the community has no automatic right to access or use the data."
      },
      {
        text: "Partially defined",
        level: "L2",
        description: "The M&E practice has some data ownership guidelines, but they are inconsistently applied.",
        feedback: "Developing Equity:\nThe NGO/CBO shares a final report with the community."
      }
    ]
  },
  {
    id: 21,
    dimensionId: 3,
    section: "Data Ownership",
    text: "To what extent are stakeholders and communities involved in decisions about the access, use, sharing, and governance of M&E data?",
    options: [
      {
        text: "Organisation-led",
        level: "L1",
        description: "Decisions about access, use, and sharing of M&E data are made primarily by the organisation or donor, with little or no stakeholder involvement.",
        feedback: "Conventional / Needs Improvement:\nData governance is largely controlled by the organisation or donor, with limited stakeholder influence."
      },
      {
        text: "Partially shared",
        level: "L2",
        description: "Stakeholders and communities are informed or consulted about some decisions relating to data access and use, but their influence is limited or inconsistent.",
        feedback: "Developing Equity:\nStakeholders have some input into data governance, but participation is not yet systematic."
      },
      {
        text: "Collaboratively governed",
        level: "L3",
        description: "Stakeholders and communities meaningfully influence decisions about how M&E data are accessed, used, shared, and protected through clear, transparent, and context-appropriate governance arrangements.",
        feedback: "Highly Equitable / Transformative:\nData governance is collaborative and respects community rights, ensuring decisions about data use and sharing are transparent, equitable, and locally appropriate."
      }
    ]
  },
  {
    id: 22,
    dimensionId: 3,
    section: "Language and Accessibility",
    text: "In what language(s) and formats are M&E findings shared?",
    options: [
      {
        text: "Local languages",
        level: "L2",
        description: "The M&E practice translates key findings into local languages.",
        feedback: "Developing Equity:\nKey findings summaries are translated into local languages."
      },
      {
        text: "Multiple formats (oral, visual, written)",
        level: "L3",
        description: "The M&E practice shares findings using multiple languages and accessible formats (e.g., oral, visual, written).",
        feedback: "Highly Equitable / Transformative:\nAll critical M&E documents and feedback loops are proactively produced in locally appropriate languages and formats, recognising diverse literacy levels."
      },
      {
        text: "English",
        level: "L1",
        description: "The M&E practice shares findings mainly in the dominant organisational or donor language",
        feedback: "Conventional/needs improvement:\nM&E reporting is conducted exclusively in the dominant language of the donor/NGO, without investment in local-language translation."
      }
    ]
  },
  {
    id: 23,
    dimensionId: 3,
    section: "Language and Accessibility",
    text: "To what extent are M&E findings communicated in ways that are accessible and culturally appropriate for diverse audiences (e.g., through appropriate languages, formats, and literacy levels)?",
    options: [
      {
        text: "Extensive",
        level: "L3",
        description: "The M&E practice uses diverse and accessible formats tailored to different audiences and literacy levels.",
        feedback: "Highly Equitable / Transformative:\nAll critical M&E documents and feedback loops are proactively produced in locally appropriate languages and formats, recognising diverse literacy levels."
      },
      {
        text: "Not at all",
        level: "L1",
        description: "The M&E practice provides findings in limited formats with little consideration for accessibility.",
        feedback: "Conventional/needs improvement:\nM&E reporting is conducted exclusively in the dominant language of the donor/NGO, without investment in local-language translation."
      },
      {
        text: "Limited",
        level: "L2",
        description: "The M&E practice provides some translated or simplified summaries for selected audiences.",
        feedback: "Developing Equity:\nKey findings summaries are translated into local languages."
      }
    ]
  },

  // --- DIMENSION 4: USE OF FINDINGS & ACCOUNTABILITY ---
  {
    id: 24,
    dimensionId: 4,
    section: "Reporting and Transparency",
    text: "How does your organisation handle reporting and transparency?",
    options: [
      {
        text: "Reporting with inconsistent transparency",
        level: "L2",
        description: "The M&E practice shares findings, but transparency and accountability are not always consistent.",
        feedback: "Developing Equity:\nFindings are shared with beneficiaries in an accessible format, but the response to uncomfortable truths is reactive."
      },
      {
        text: "Limited or unclear reporting",
        level: "L3",
        description: "The M&E practice limits reporting and provides little transparency around findings or decisions.",
        feedback: "Highly Equitable / Transformative:\nThe organisation demonstrates courage to challenge donor requirements and report uncomfortable truths. A new tool for accountability is used to clearly link findings on inequity to organisational and policy action"
      },
      {
        text: "Clear, consistent, and transparent",
        level: "L1",
        description: "The M&E practice promotes transparent reporting and openly shares findings, including challenges and how these findings inform decisions",
        feedback: "Conventional/needs improvement:\nThe M&E report is circulated primarily to donors and management. Negative findings are often suppressed or softened."
      }
    ]
  },
  {
    id: 25,
    dimensionId: 4,
    section: "Reporting and Transparency",
    text: "To what extent are M&E findings shared and discussed with intended users?",
    options: [
      {
        text: "Limited sharing",
        level: "L1",
        description: "M&E findings are shared primarily with internal teams, donors, or funders. Communities and other intended users have limited or no access to the findings, and opportunities for discussion are rare.",
        feedback: "Conventional / Needs Improvement:\nM&E findings are shared with a limited audience, reducing opportunities for learning, accountability, and transparency. Consider sharing findings more broadly and creating opportunities for dialogue with those who are affected by the programme."
      },
      {
        text: "Selected groups",
        level: "L2",
        description: "M&E findings are shared with selected stakeholders, including some community representatives or partners. However, dissemination and discussion are not applied consistently across all intended users.",
        feedback: "Developing Equity:\nFindings are shared beyond internal audiences, but engagement with intended users is inconsistent. Strengthen your approach by ensuring findings are routinely discussed with all relevant stakeholders and communities."
      },
      {
        text: "Wide range of audiences",
        level: "L3",
        description: "M&E findings are routinely shared with internal teams, communities, implementing partners, policymakers, donors, and other intended users using appropriate communication approaches. Opportunities are intentionally created for dialogue, reflection, and feedback to support learning and action.",
        feedback: "Highly Equitable / Transformative:\nM&E findings are openly shared and discussed with intended users through inclusive and accessible processes. Dialogue and feedback are actively encouraged, strengthening accountability, shared learning, and evidence-informed decision-making."
      }
    ]
  },
  {
    id: 26,
    dimensionId: 4,
    section: "Reporting and Transparency",
    text: "How does your organisation respond to negative or uncomfortable findings?",
    options: [
      {
        text: "Findings drive meaningful change",
        level: "L3",
        description: "The M&E practice uses challenging findings to improve programmes, policies, and accountability.",
        feedback: "Highly Equitable / Transformative:\nThe organisation demonstrates courage to challenge donor requirements and report uncomfortable truths. A new tool for accountability is used to clearly link findings on inequity to organisational and policy action"
      },
      {
        text: "Findings are acknowledged with limited action",
        level: "L2",
        description: "The M&E practice recognises challenges but response actions are inconsistent or limited.",
        feedback: "Developing Equity:\nFindings are shared with beneficiaries in an accessible format, but the response to uncomfortable truths is reactive."
      },
      {
        text: "Findings are minimised or not shared",
        level: "L1",
        description: "The M&E practice avoids or downplays uncomfortable findings.",
        feedback: "Conventional/needs improvement:\nThe M&E report is circulated primarily to donors and management. Negative findings are often suppressed or softened."
      }
    ]
  },
  {
    id: 27,
    dimensionId: 4,
    section: "Action and Systemic Change",
    text: "What is the ultimate goal of the action taken from the findings?",
    options: [
      {
        text: "Some improvements and decision-making",
        level: "L2",
        description: "The M&E practice informs programme changes but rarely influences institutional or policy reform.",
        feedback: "Developing Equity:\nFindings lead to significant program adjustments but stop short of challenging the NGO/CBO’s own institutional practices or donor policies."
      },
      {
        text: "Meaningful change and decision-making",
        level: "L3",
        description: "The M&E practice uses findings to challenge systemic inequities and influence policy or institutional change.",
        feedback: "Highly Equitable / Transformative:\nFindings are used to actively challenge the root causes of inequity (structural, systemic, and policy barriers) and advocate for change at institutional, policy, and funding levels."
      },
      {
        text: "No clear goal guiding action",
        level: "L1",
        description: "The M&E practice leads mainly to small operational adjustments.",
        feedback: "Conventional/needs improvement:\nFindings lead only to minor operational adjustments within the existing program design."
      }
    ]
  },
  {
    id: 28,
    dimensionId: 4,
    section: "Action and Systemic Change",
    text: "To what extent do M&E findings inform organisational and policy-level decision-making?",
    options: [
      {
        text: "Significantly",
        level: "L3",
        description: "The M&E practice strongly shapes organisational practices and policy decisions.",
        feedback: "Highly Equitable / Transformative:\nFindings are used to actively challenge the root causes of inequity (structural, systemic, and policy barriers) and advocate for change at institutional, policy, and funding levels."
      },
      {
        text: "Not at all",
        level: "L1",
        description: "The M&E practice has little influence on organisational or policy decisions.",
        feedback: "Conventional/needs improvement:\nFindings lead only to minor operational adjustments within the existing program design."
      },
      {
        text: "Moderately",
        level: "L2",
        description: "The M&E practice informs some organisational decisions and programme improvements.",
        feedback: "Developing Equity:\nFindings lead to significant program adjustments but stop short of challenging the NGO/CBO’s own institutional practices or donor policies."
      }
    ]
  },
  {
    id: 29,
    dimensionId: 4,
    section: "Action and Systemic Change",
    text: "Does your organisation use M&E findings to address systemic inequities (e.g., policy advocacy, institutional reform)?",
    options: [
      {
        text: "Occasionally",
        level: "L2",
        description: "M&E findings are sometimes used to support advocacy, organisational learning, or institutional improvements. However, their use to address systemic inequities is inconsistent and depends on the context or opportunity.",
        feedback: "Developing Equity:\nYour organisation uses M&E findings to support some advocacy and institutional improvements, but these efforts are not yet systematic. Strengthen mechanisms for using evidence to influence broader policy and institutional change."
      },
      {
        text: "Yes, consistently",
        level: "L3",
        description: "M&E findings are consistently used to inform advocacy, influence policy, strengthen institutional practices, and address the structural and systemic drivers of inequity. Evidence is intentionally used to promote equitable decision-making and long-term change.",
        feedback: "Highly Equitable / Transformative:\nYour organisation consistently uses M&E evidence to address the root causes of inequity by influencing institutional practice, public policy, and broader systems. Evidence is used not only to improve programmes but also to drive sustainable and equitable change."
      },
      {
        text: "No",
        level: "L1",
        description: "M&E findings are not intentionally used to address systemic inequities, influence policy, or drive institutional change.",
        feedback: "Conventional / Needs Improvement:\nYour organisation primarily uses M&E findings for programme improvement. Consider using evidence to identify and address the broader structural, institutional, and policy factors that contribute to inequitable outcomes."
      }
    ]
  },
  {
    id: 30,
    dimensionId: 4,
    section: "Continuous Learning",
    text: "How is continuous learning institutionalised within your organisation?",
    options: [
      {
        text: "Embedded and ongoing",
        level: "L3",
        description: "Continuous learning is embedded in organisational culture and decision-making. M&E findings routinely inform reflection, adaptation, innovation, and strategic decisions, with learning shared across teams and, where appropriate, with stakeholders and communities.",
        feedback: "Highly Equitable / Transformative: Your organisation has institutionalised a culture of continuous learning that values reflection, adaptation, and diverse perspectives. M&E findings are routinely used to improve programmes, strengthen accountability, and advance more equitable and responsive decision-making."
      },
      {
        text: "Not formalised",
        level: "L1",
        description: "Learning is treated mainly as a compliance requirement. M&E findings are used primarily to meet reporting obligations, with limited reflection or organisational learning.",
        feedback: "Conventional / Needs Improvement:\nLearning is largely compliance-driven and is not embedded in organisational processes. Consider creating regular opportunities to reflect on M&E findings and use them to inform programme improvement and decision-making."
      },
      {
        text: "Occasional or partially structured",
        level: "L2",
        description: "The organisation supports some internal learning and reflection processes. M&E findings are discussed and used to inform improvements, but learning is not applied consistently across teams or decision-making processes.",
        feedback: "Developing Equity:\nYour organisation demonstrates a commitment to learning, but practices are not yet systematic. Strengthen mechanisms for sharing learning across teams and routinely using M&E findings to inform decisions and programme adaptation."
      }
    ]
  }
];

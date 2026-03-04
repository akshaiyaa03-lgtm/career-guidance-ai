/* ---------------- OPEN SECTIONS ---------------- */
function openSection(id){
  document.getElementById("after10").classList.add("hidden");
  document.getElementById("after12").classList.add("hidden");
  document.getElementById("afterDegree").classList.add("hidden");
  document.getElementById(id).classList.remove("hidden");

  if(id==='after10'){ loadAfter10Quiz(); }
  if(id==='after12'){ document.getElementById("courses12").classList.add("hidden"); }
  if(id==='afterDegree'){ document.getElementById("degreeQuiz").innerHTML=""; }
}

/* ---------------- AFTER 10TH QUIZ ---------------- */

let questions10 = [
    
{
q:"In your school exhibition, which project would you prefer to work on?",
options:[
{text:"Building a simple website or small coding-based game.",career:"Computer Science"},
{text:"Creating a model showing how the human heart works.",career:"Biology"},
{text:"Designing a working volcano model showing chemical reactions.",career:"Pure Science"},
{text:"Preparing a mini business plan to sell handmade products.",career:"Commerce"}
]
},

{
q:"If your friend feels sick suddenly, what interests you most?",
options:[
{text:"Understanding what disease it could be and how the body reacts.",career:"Biology"},
{text:"Searching symptoms online and using health apps for help.",career:"Computer Science"},
{text:"Understanding the chemical reason behind the medicine given.",career:"Pure Science"},
{text:"Calculating medical expenses and insurance coverage.",career:"Commerce"}
]
},

{
q:"During free time, what do you enjoy more?",
options:[
{text:"Watching Shark Tank or business-related shows.",career:"Commerce"},
{text:"Watching videos about animals, human body, or medical facts.",career:"Biology"},
{text:"Learning how apps and games are developed.",career:"Computer Science"},
{text:"Solving maths puzzles or science experiments.",career:"Pure Science"}
]
},

{
q:"If your school wants to improve something, what would you like to handle?",
options:[
{text:"Creating a school website or attendance software.",career:"Computer Science"},
{text:"Organizing a health awareness camp.",career:"Biology"},
{text:"Managing event budgeting and expenses.",career:"Commerce"},
{text:"Setting up a science lab experiment demonstration.",career:"Pure Science"}
]
},

{
q:"Which subject makes you most curious to ask “why”?",
options:[
{text:"Why do some businesses become successful while others fail?",career:"Commerce"},
{text:"How does Instagram or YouTube algorithm work?",career:"Computer Science"},
{text:"How does the human brain control our body?",career:"Biology"},
{text:"Why does gravity pull objects down?",career:"Pure Science"}
]
},

{
q:"If you had to choose a summer workshop, what would you pick?",
options:[
{text:"Coding and app development basics.",career:"Computer Science"},
{text:"First-aid and basic medical training.",career:"Biology"},
{text:"Robotics and physics experiment workshop.",career:"Pure Science"},
{text:"Entrepreneurship and money management workshop.",career:"Commerce"}
]
},

{
q:"When solving problems, what feels most exciting?",
options:[
{text:"Planning how to earn profit from an idea.",career:"Commerce"},
{text:"Fixing technical issues in computers or mobiles.",career:"Computer Science"},
{text:"Helping people physically feel better.",career:"Biology"},
{text:"Finding logical answers through formulas and experiments.",career:"Pure Science"}
]
},

{
q:"In group projects, what role do you naturally take?",
options:[
{text:"Handling technical setup and presentations.",career:"Computer Science"},
{text:"Managing funds and planning expenses.",career:"Commerce"},
{text:"Taking care of team members’ well-being.",career:"Biology"},
{text:"Explaining scientific concepts clearly.",career:"Pure Science"}
]
},

{
q:"What type of future job sounds more interesting?",
options:[
{text:"Working in IT companies building apps and software.",career:"Computer Science"},
{text:"Working in hospitals or research labs.",career:"Biology"},
{text:"Running a business or working in banks.",career:"Commerce"},
{text:"Working in laboratories, research centers, or engineering fields.",career:"Pure Science"}
]
},

{
q:"If you could solve one real-world problem, what would you choose?",
options:[
{text:"Creating a smart app that helps people daily.",career:"Computer Science"},
{text:"Finding treatment for diseases.",career:"Biology"},
{text:"Helping small businesses grow financially.",career:"Commerce"},
{text:"Discovering new scientific solutions for energy or environment.",career:"Pure Science"}
]
}

];
function loadAfter10Quiz(){
  displayQuiz("quiz10", questions10, [
    "Biology",
    "Computer Science",
    "Commerce",
    "Pure Science"
  ]);
}


/* ---------------- AFTER 12TH QUIZ ---------------- */
function select12Group(group){
  document.getElementById("courses12").classList.remove("hidden");
  if(group==="bio") load12Quiz('bio');
  else if(group==="cs") load12Quiz('cs');
  else if(group==="commerce") load12Quiz('commerce');
  else if(group==="arts") load12Quiz('arts');
}

function load12Quiz(type){
  let questions=[], careers=[];
  if(type==='bio'){
    questions=[
      {q:"During sports day, one student gets injured and starts bleeding. What would you naturally do?", options:["Try to check the injury and stop the bleeding","Comfort the student and stay with them","Ask what medicine should be given"," Inform teachers to control the crowd"]},
      {q:"If your friend complains about severe tooth pain during class, what would you be curious about?", options:["What is happening inside the tooth"," How to comfort them until treatment","Which painkiller works best"," How to prevent dental problems in school"]},
      {q:"In biology class, when the teacher explains diseases, what interests you most?", options:[" How doctors diagnose and treat them","How patients recover after treatment","How medicines are prepared","How diseases spread in society"]},
      {q:"During a health camp in your school, what role would you prefer?", options:[" Helping in checking students health","Assisting and guiding students patiently","Managing medicines and supplies","Organizing students in proper order"]},
      {q:"When someone at home has fever, you usually:", options:[" Try to understand the symptoms"," Stay near and care for them","Check the correct dosage of medicine","  Advise others to be careful and stay safe"]},
      {q:"In practical activities that need careful hand work, you enjoy:", options:[" Doing precise and small detailed work"," Helping others complete their workt"," Reading instructions carefully"," Planning and managing the activity"]},
      {q:"If there is a flu spreading in your school, what would you focus on??", options:["How to treat infected students","  Taking care of sick classmates","WhKnowing which medicine is effective","  Stopping the spread among all students"]},
      {q:"When watching a medical-based TV show, what excites you most?", options:["Surgery scenes and diagnosis","  Patient care and emotional support"," Patient care and emotional supportt","  Patient care and emotional support"]},
      {q:"If you are given a group project about health awareness, what would you prefer to do?", options:["Research medical facts deeplyh","  Explain and support people personally"," Study medicines used for diseases","  Create awareness posters and campaigns"]},
      {q:"When someone thanks you for helping them feel better, you feel happiest when:", options:["You identified the exact problemh"," You comforted and supported them"," You gave the correct medicine advicet","  You prevented the issue from spreadingl"]},
    ]
    careers=["Doctor","Scientist","Pharmacist","Nurse"];
  } 

  else if(type==='cs'){

questions=[

{
q:"A hospital wants to build a fully automated patient monitoring system. Which part would you most likely lead?",
options:[
{text:"Designing embedded hardware that collects ECG and vital signals accurately.",career:"ECE"},
{text:"Designing mechanical casing and cooling system for the devices.",career:"MECH"},
{text:"Designing the backend architecture that connects all monitoring devices to a central server.",career:"CSE"},
{text:"Ensuring uninterrupted and safe electrical supply for all medical equipment.",career:"EEE"},
{text:"Evaluating the business feasibility and ROI of automation.",career:"CSBS"},
{text:"Managing secure cloud storage and hospital network infrastructure.",career:"IT"},
{text:"Planning hospital building modifications to install the system safely.",career:"CIVIL"},
{text:"Creating an AI model that predicts health deterioration using patient data.",career:"AIDS"}
]
},

{
q:"A coastal city plans flood-resistant infrastructure. What interests you most?",
options:[
{text:"Designing water pumps and mechanical drainage systems.",career:"MECH"},
{text:"Building a simulation software to model flood impact.",career:"CSE"},
{text:"Designing elevated roads, drainage networks, and structural safety.",career:"CIVIL"},
{text:"Using predictive data models to forecast rainfall patterns.",career:"AIDS"},
{text:"Setting up IT systems for disaster communication.",career:"IT"},
{text:"Designing backup power systems for emergency response.",career:"EEE"},
{text:"Planning project funding and infrastructure-business models.",career:"CSBS"},
{text:"Designing sensor-based flood warning systems.",career:"ECE"}
]
},

{
q:"A company wants to build a humanoid robot. What would excite you most?",
options:[
{text:"Designing structural stability and load-bearing framework.",career:"CIVIL"},
{text:"Writing intelligent motion control algorithms.",career:"CSE"},
{text:"Designing joints, gears, and mechanical movement.",career:"MECH"},
{text:"Implementing machine learning for facial recognition and learning behavior.",career:"AIDS"},
{text:"Managing motor drives and power systems.",career:"EEE"},
{text:"Integrating software systems with secure communication protocols.",career:"IT"},
{text:"Creating a commercialization strategy for the robot.",career:"CSBS"},
{text:"Designing microcontroller circuits and sensors.",career:"ECE"}
]
},

{
q:"A renewable energy startup wants to scale nationwide. Where do you see yourself contributing most?",
options:[
{text:"Designing turbine mechanics for wind systems.",career:"MECH"},
{text:"Improving electrical grid integration.",career:"EEE"},
{text:"Developing monitoring software for solar performance tracking.",career:"CSE"},
{text:"Planning structural installation for large solar farms.",career:"CIVIL"},
{text:"Managing cloud-based data dashboards.",career:"IT"},
{text:"Building predictive AI models for energy demand forecasting.",career:"AIDS"},
{text:"Designing scalable tech-driven business strategy.",career:"CSBS"},
{text:"Designing inverter communication systems.",career:"ECE"}
]
},

{
q:"A tech company faces frequent cybersecurity attacks. What interests you most?",
options:[
{text:"Designing secure server cooling systems.",career:"MECH"},
{text:"Using AI to detect abnormal attack patterns.",career:"AIDS"},
{text:"Strengthening network security and firewall systems.",career:"IT"},
{text:"Redesigning system architecture to eliminate vulnerabilities.",career:"CSE"},
{text:"Securing hardware-level communication channels.",career:"ECE"},
{text:"Protecting physical electrical systems from sabotage.",career:"EEE"},
{text:"Assessing financial loss risk and compliance strategy.",career:"CSBS"},
{text:"Designing secure infrastructure layout for data centers.",career:"CIVIL"}
]
},

{
q:"During a technical competition, you are given a real-world problem: optimize metro train efficiency. What would you focus on?",
options:[
{text:"Improving train communication systems.",career:"ECE"},
{text:"Enhancing engine and braking mechanics.",career:"MECH"},
{text:"Writing optimized scheduling software.",career:"CSE"},
{text:"Analyzing passenger flow data for route prediction.",career:"AIDS"},
{text:"Maintaining IT systems for ticketing and control rooms.",career:"IT"},
{text:"Optimizing traction motors and power supply.",career:"EEE"},
{text:"Strengthening rail structure and load distribution.",career:"CIVIL"},
{text:"Improving operational profitability models.",career:"CSBS"}
]
},

{
q:"When solving a complex technical problem, what naturally excites you?",
options:[
{text:"Linking technology decisions with business growth.",career:"CSBS"},
{text:"Designing moving mechanical systems.",career:"MECH"},
{text:"Designing efficient algorithms.",career:"CSE"},
{text:"Extracting hidden patterns from large datasets.",career:"AIDS"},
{text:"Working hands-on with electronic circuits.",career:"ECE"},
{text:"Understanding power flow and electrical safety.",career:"EEE"},
{text:"Securing and managing large IT ecosystems.",career:"IT"},
{text:"Ensuring physical structures withstand stress and time.",career:"CIVIL"}
]
},

{
q:"A space agency invites you for an internship. What area would you prefer?",
options:[
{text:"Communication modules between satellite and ground station.",career:"ECE"},
{text:"Rocket propulsion mechanical systems.",career:"MECH"},
{text:"Flight software development.",career:"CSE"},
{text:"AI-based satellite data analysis.",career:"AIDS"},
{text:"Satellite power management systems.",career:"EEE"},
{text:"Data storage and IT security systems.",career:"IT"},
{text:"Commercial satellite application strategy.",career:"CSBS"},
{text:"Launchpad structural engineering.",career:"CIVIL"}
]
},

{
q:"If you were to build a smart city from scratch, what would you prioritize?",
options:[
{text:"Smart transport mechanical systems.",career:"MECH"},
{text:"City-wide integrated digital platform.",career:"CSE"},
{text:"AI-driven traffic and pollution prediction.",career:"AIDS"},
{text:"IoT-based sensor communication networks.",career:"ECE"},
{text:"Efficient and sustainable power distribution.",career:"EEE"},
{text:"Secure IT infrastructure and cloud systems.",career:"IT"},
{text:"Sustainable business ecosystem planning.",career:"CSBS"},
{text:"Structural planning, roads, bridges, and buildings.",career:"CIVIL"}
]
},

{
q:"When you imagine your impact as an engineer, what feels most fulfilling?",
options:[
{text:"Protecting digital infrastructure worldwide.",career:"IT"},
{text:"Designing machines that transform industries.",career:"MECH"},
{text:"Creating powerful software systems used globally.",career:"CSE"},
{text:"Building intelligent AI systems that learn and adapt.",career:"AIDS"},
{text:"Designing advanced communication technologies.",career:"ECE"},
{text:"Innovating in energy and electrical systems.",career:"EEE"},
{text:"Leading tech-driven enterprises and strategy.",career:"CSBS"},
{text:"Building infrastructure that lasts generations.",career:"CIVIL"}
]
},

];


careers=["CSE","AIDS","ECE","EEE","IT","CSBS","MECH","CIVIL"];

}
   
  else if(type==='commerce'){
    questions=[
      {
q:"A company is facing financial loss. What role interests you most?",
options:[
{text:"Studying economic factors affecting the company.",career:"Economics"},
{text:"Analyzing financial statements to find accounting errors.",career:"B.Com Accounting & Finance"},
{text:"Ensuring company follows corporate laws and regulations.",career:"CS"},
{text:"Designing loan or insurance products to improve revenue.",career:"Banking & Insurance"},
{text:"Planning strategies to improve overall business performance.",career:"BBA"},
{text:"Auditing accounts to ensure legal compliance.",career:"CA"},
{text:"Calculating production cost and cost control methods.",career:"CMA"},
{text:"Managing customer accounts and daily transactions.",career:"B.Com General"}
]
},

{
q:"During an internship, which task would you prefer?",
options:[
{text:"Handling marketing and team management tasks.",career:"BBA"},
{text:"Preparing balance sheets and profit-loss accounts.",career:"B.Com Accounting & Finance"},
{text:"Processing loan applications and risk analysis.",career:"Banking & Insurance"},
{text:"Researching inflation and GDP trends.",career:"Economics"},
{text:"Drafting legal compliance reports for the company.",career:"CS"},
{text:"Assisting in tax filing and auditing process.",career:"CA"},
{text:"Managing office accounts and documentation.",career:"B.Com General"},
{text:"Analyzing cost sheets for production efficiency.",career:"CMA"}
]
},

{
q:"A startup wants funding. What excites you most?",
options:[
{text:"Structuring financial products like venture loans.",career:"Banking & Insurance"},
{text:"Creating business growth strategies.",career:"BBA"},
{text:"Preparing financial reports for investors.",career:"B.Com Accounting & Finance"},
{text:"Ensuring legal documentation is properly structured.",career:"CS"},
{text:"Analyzing market demand using economic data.",career:"Economics"},
{text:"Calculating cost projections and break-even point.",career:"CMA"},
{text:"Checking tax and financial compliance before investment.",career:"CA"},
{text:"Managing operational accounts and transactions.",career:"B.Com General"}
]
},

{
q:"When reading business news, what interests you most?",
options:[
{text:"Interest rates and banking policies.",career:"Banking & Insurance"},
{text:"Corporate financial results and profit margins.",career:"B.Com Accounting & Finance"},
{text:"Economic policies and monetary decisions.",career:"Economics"},
{text:"Cost reduction techniques in industries.",career:"CMA"},
{text:"Leadership and management strategies.",career:"BBA"},
{text:"Tax reforms and audit regulations.",career:"CA"},
{text:"Trade and commerce activities.",career:"B.Com General"},
{text:"Changes in corporate governance laws.",career:"CS"}
]
},

{
q:"A company wants to expand internationally. What role would you choose?",
options:[
{text:"Managing export-import documentation.",career:"B.Com General"},
{text:"Planning global market entry strategies.",career:"BBA"},
{text:"Handling international tax compliance.",career:"CA"},
{text:"Structuring international banking transactions.",career:"Banking & Insurance"},
{text:"Studying global economic trends.",career:"Economics"},
{text:"Managing international financial reporting.",career:"B.Com Accounting & Finance"},
{text:"Calculating production and logistics costs.",career:"CMA"},
{text:"Managing legal documentation across countries.",career:"CS"}
]
},

{
q:"If you start your own business, what would you focus on?",
options:[
{text:"Creating financial service products.",career:"Banking & Insurance"},
{text:"Leading teams and business operations.",career:"BBA"},
{text:"Maintaining accurate financial records.",career:"B.Com Accounting & Finance"},
{text:"Controlling operational costs.",career:"CMA"},
{text:"Ensuring tax efficiency and compliance.",career:"CA"},
{text:"Understanding market demand and economic shifts.",career:"Economics"},
{text:"Managing daily trading activities.",career:"B.Com General"},
{text:"Handling corporate legal procedures.",career:"CS"}
]
},

{
q:"In a group project, what role do you naturally take?",
options:[
{text:"Researching economic impact.",career:"Economics"},
{text:"Preparing financial statements.",career:"B.Com Accounting & Finance"},
{text:"Handling financial risk analysis.",career:"Banking & Insurance"},
{text:"Coordinating team members.",career:"BBA"},
{text:"Verifying legal and tax compliance.",career:"CA"},
{text:"Managing documentation work.",career:"B.Com General"},
{text:"Calculating cost-benefit analysis.",career:"CMA"},
{text:"Reviewing company policy structure.",career:"CS"}
]
},

{
q:"When solving a business problem, what approach excites you?",
options:[
{text:"Reducing production cost strategically.",career:"CMA"},
{text:"Checking accounting accuracy.",career:"B.Com Accounting & Finance"},
{text:"Analyzing financial risk and returns.",career:"Banking & Insurance"},
{text:"Improving management efficiency.",career:"BBA"},
{text:"Ensuring regulatory compliance.",career:"CA"},
{text:"Evaluating economic indicators.",career:"Economics"},
{text:"Managing business transactions smoothly.",career:"B.Com General"},
{text:"Studying corporate law implications.",career:"CS"}
]
},

{
q:"Which subject do you enjoy most?",
options:[
{text:"Macroeconomics and Microeconomics.",career:"Economics"},
{text:"Financial Accounting.",career:"B.Com Accounting & Finance"},
{text:"Company Law.",career:"CS"},
{text:"Business Management.",career:"BBA"},
{text:"Taxation and Auditing.",career:"CA"},
{text:"Commerce and Trade Basics.",career:"B.Com General"},
{text:"Cost Accounting.",career:"CMA"},
{text:"Banking Systems and Insurance.",career:"Banking & Insurance"}
]
},

{
q:"In your long-term future, what role fits you best?",
options:[
{text:"Cost and management accountant.",career:"CMA"},
{text:"Business manager or entrepreneur.",career:"BBA"},
{text:"Economist or policy analyst.",career:"Economics"},
{text:"Financial analyst or accountant.",career:"B.Com Accounting & Finance"},
{text:"Chartered Accountant handling audits and taxation.",career:"CA"},
{text:"Banking or insurance sector specialist.",career:"Banking & Insurance"},
{text:"Corporate legal advisor or Company Secretary.",career:"CS"},
{text:"Commerce professional in trading sector.",career:"B.Com General"}
]
}
];
    careers=[
"B.Com Accounting & Finance",
"BBA",
"CA",
"CS",
"CMA",
"Economics",
"B.Com General",
"Banking & Insurance"
];
  } 
  else if(type==='arts'){
    questions=[
      

{
q:"A new government policy affects rural communities. What interests you most?",
options:[
{text:"Analyzing political motives and power dynamics behind it.",career:"Political Science"},
{text:"Understanding its historical background and evolution.",career:"BA History"},
{text:"Working directly with affected communities.",career:"Social Work"},
{text:"Evaluating administrative execution of the policy.",career:"Public Administration"},
{text:"Studying its impact on different social groups.",career:"Sociology"},
{text:"Writing an analytical article about it.",career:"English / Literature"},
{text:"Understanding psychological impact on individuals.",career:"Psychology"},
{text:"Reporting ground reality through media coverage.",career:"Journalism & Mass Communication"}
]
},

{
q:"During a social crisis (e.g., protests), what role do you naturally take?",
options:[
{text:"Helping affected families directly.",career:"Social Work"},
{text:"Researching similar historical events.",career:"BA History"},
{text:"Debating constitutional and political aspects.",career:"Political Science"},
{text:"Studying administrative response effectiveness.",career:"Public Administration"},
{text:"Observing social structure and group behavior.",career:"Sociology"},
{text:"Covering events as a reporter.",career:"Journalism & Mass Communication"},
{text:"Understanding emotional triggers of the crowd.",career:"Psychology"},
{text:"Writing opinion essays or speeches.",career:"English / Literature"}
]
},

{
q:"Which type of problem excites you most?",
options:[
{text:"Studying mental health and behavior patterns.",career:"Psychology"},
{text:"Interpreting past civilizations and patterns.",career:"BA History"},
{text:"Analyzing governance systems and global politics.",career:"Political Science"},
{text:"Designing intervention programs for communities.",career:"Social Work"},
{text:"Understanding how society shapes human behavior.",career:"Sociology"},
{text:"Analyzing literature and language expression.",career:"English / Literature"},
{text:"Investigating and presenting factual stories.",career:"Journalism & Mass Communication"},
{text:"Improving government systems and bureaucracy.",career:"Public Administration"}
]
},

{
q:"A documentary on social inequality is released. What interests you most?",
options:[
{text:"Cultural and societal factors behind it.",career:"Sociology"},
{text:"How inequality evolved historically.",career:"BA History"},
{text:"Political systems that sustain inequality.",career:"Political Science"},
{text:"Grassroots activism solutions.",career:"Social Work"},
{text:"Psychological effects on affected individuals.",career:"Psychology"},
{text:"Investigative journalism behind the documentary.",career:"Journalism & Mass Communication"},
{text:"Policy-level reforms required.",career:"Public Administration"},
{text:"Narrative structure and storytelling style.",career:"English / Literature"}
]
},

{
q:"If you prepare for competitive exams, what motivates you most?",
options:[
{text:"Becoming part of administrative leadership.",career:"Public Administration"},
{text:"Studying historical events in depth.",career:"BA History"},
{text:"Understanding constitutional law and politics.",career:"Political Science"},
{text:"Serving society through field work.",career:"Social Work"},
{text:"Studying Indian society and social change.",career:"Sociology"},
{text:"Mastering language and communication skills.",career:"English / Literature"},
{text:"Understanding human behavior scientifically.",career:"Psychology"},
{text:"Analyzing current affairs critically.",career:"Journalism & Mass Communication"}
]
},

{
q:"A community faces rising mental health issues. What would you focus on?",
options:[
{text:"Psychological counseling methods.",career:"Psychology"},
{text:"Historical stigma surrounding mental health.",career:"BA History"},
{text:"Policy gaps in mental health systems.",career:"Political Science"},
{text:"Direct counseling and rehabilitation support.",career:"Social Work"},
{text:"Social pressure factors.",career:"Sociology"},
{text:"Media advocacy for mental health reforms.",career:"Journalism & Mass Communication"},
{text:"Administrative healthcare reforms.",career:"Public Administration"},
{text:"Awareness campaigns through writing.",career:"English / Literature"}
]
},

{
q:"Which environment do you see yourself working in?",
options:[
{text:"Policy think tanks or political institutions.",career:"Political Science"},
{text:"Archives, research libraries, museums.",career:"BA History"},
{text:"NGOs and field-based organizations.",career:"Social Work"},
{text:"Government administrative offices.",career:"Public Administration"},
{text:"Social research organizations.",career:"Sociology"},
{text:"Counseling centers or clinical setups.",career:"Psychology"},
{text:"Publishing houses or academic institutions.",career:"English / Literature"},
{text:"Newsrooms or digital media platforms.",career:"Journalism & Mass Communication"}
]
},

{
q:"During a debate, what argument style do you prefer?",
options:[
{text:"Explaining psychological reasoning.",career:"Psychology"},
{text:"Supporting with historical examples.",career:"BA History"},
{text:"Referencing constitutional or political theory.",career:"Political Science"},
{text:"Bringing real-life community cases.",career:"Social Work"},
{text:"Highlighting social structure evidence.",career:"Sociology"},
{text:"Using powerful language and rhetoric.",career:"English / Literature"},
{text:"Presenting verified facts and media reports.",career:"Journalism & Mass Communication"},
{text:"Focusing on governance practicality.",career:"Public Administration"}
]
},

{
q:"What kind of research interests you most?",
options:[
{text:"Behavioral experiments and assessments.",career:"Psychology"},
{text:"Historical document analysis.",career:"BA History"},
{text:"Electoral and governance studies.",career:"Political Science"},
{text:"Community development studies.",career:"Social Work"},
{text:"Social behavior field surveys.",career:"Sociology"},
{text:"Literary criticism and textual analysis.",career:"English / Literature"},
{text:"Media impact studies.",career:"Journalism & Mass Communication"},
{text:"Public policy effectiveness research.",career:"Public Administration"}
]
},

{
q:"In the long term, what impact do you want to create?",
options:[
{text:"Influence political systems and governance.",career:"Political Science"},
{text:"Preserve and interpret history accurately.",career:"BA History"},
{text:"Uplift vulnerable communities directly.",career:"Social Work"},
{text:"Lead and reform administrative systems.",career:"Public Administration"},
{text:"Improve societal structures and equality.",career:"Sociology"},
{text:"Influence thought through writing and literature.",career:"English / Literature"},
{text:"Improve individual mental well-being.",career:"Psychology"},
{text:"Shape public opinion through responsible journalism.",career:"Journalism & Mass Communication"}
]
}

];

careers=[
"BA History",
"Political Science",
"Sociology",
"Psychology",
"English / Literature",
"Journalism & Mass Communication",
"Social Work",
"Public Administration"
];
  }
  else if(type==='pure-science'){
    questions=[
    

{
q:"A new planet is discovered outside our solar system. What excites you most?",
options:[
{text:"Studying its possible chemical composition.",career:"BSc Chemistry"},
{text:"Calculating its orbital mechanics and gravitational forces.",career:"BSc Physics"},
{text:"Exploring possibility of microbial life forms.",career:"BSc Microbiology"},
{text:"Studying environmental sustainability of such planets.",career:"Environmental Science"},
{text:"Modeling its trajectory using mathematical equations.",career:"BSc Mathematics"},
{text:"Analyzing atmospheric samples for biological markers.",career:"BSc Biotechnology"}
]
},

{
q:"A mysterious reaction fails repeatedly in a lab. What would you do first?",
options:[
{text:"Analyze reaction mechanisms and molecular interactions.",career:"Chemistry"},
{text:"Re-examine energy transfer and physical variables.",career:"Physics"},
{text:"Check microbial contamination.",career:"Microbiology"},
{text:"Assess environmental factors like temperature and pressure variation.",career:"Environmental Science"},
{text:"Rebuild the reaction model mathematically.",career:"Mathematics"},
{text:"Examine genetic or enzyme-level interference.",career:"Biotechnology"}
]
},

{
q:"You are given a large unexplained dataset from an experiment. What interests you most?",
options:[
{text:"Identifying chemical trends and compound behavior.",career:"Chemistry"},
{text:"Understanding physical laws behind patterns.",career:"Physics"},
{text:"Checking if biological variables caused variation.",career:"Microbiology"},
{text:"Evaluating environmental correlations.",career:"Environmental Science"},
{text:"Deriving equations that describe the pattern.",career:"Mathematics"},
{text:"Studying gene-expression patterns within data.",career:"Biotechnology"}
]
},

{
q:"A virus mutates rapidly across regions. What aspect attracts you most?",
options:[
{text:"Analyzing its molecular chemical structure.",career:"Chemistry"},
{text:"Studying transmission dynamics mathematically.",career:"Mathematics"},
{text:"Investigating its biological replication mechanism.",career:"Microbiology"},
{text:"Understanding environmental triggers for mutation.",career:"Environmental Science"},
{text:"Modeling spread using physics-based diffusion systems.",career:"Physics"},
{text:"Studying genetic mutations and sequencing.",career:"Biotechnology"}
]
},

{
q:"A scientific theory contradicts existing models. What would you prefer?",
options:[
{text:"Testing it using physical experiments.",career:"Physics"},
{text:"Checking chemical validity through lab trials.",career:"Chemistry"},
{text:"Verifying biological feasibility.",career:"Microbiology"},
{text:"Studying ecological implications.",career:"Environmental Science"},
{text:"Proving or disproving it mathematically.",career:"Mathematics"},
{text:"Examining genetic-level mechanisms.",career:"Biotechnology"}
]
},

{
q:"You are asked to solve a global water crisis. What would you focus on?",
options:[
{text:"Designing chemical purification processes.",career:"Chemistry"},
{text:"Studying fluid mechanics and pressure systems.",career:"Physics"},
{text:"Testing microbial contamination levels.",career:"Microbiology"},
{text:"Studying long-term environmental sustainability.",career:"Environmental Science"},
{text:"Creating mathematical optimization models for distribution.",career:"Mathematics"},
{text:"Developing bio-filtration using engineered organisms.",career:"Biotechnology"}
]
},

{
q:"During a research internship, which task excites you most?",
options:[
{text:"Synthesizing new compounds in lab.",career:"Chemistry"},
{text:"Building theoretical models to explain natural laws.",career:"Physics"},
{text:"Culturing microorganisms and observing behavior.",career:"Microbiology"},
{text:"Conducting field research on climate change.",career:"Environmental Science"},
{text:"Solving complex abstract mathematical proofs.",career:"Mathematics"},
{text:"Editing genes using advanced techniques.",career:"Biotechnology"}
]
},

{
q:"When reading a scientific paper, what do you analyze most deeply?",
options:[
{text:"The reaction pathways and compounds involved.",career:"Chemistry"},
{text:"The physical assumptions and constants used.",career:"Physics"},
{text:"Experimental biological setup.",career:"Microbiology"},
{text:"Ecological variables and impact.",career:"Environmental Science"},
{text:"The mathematical derivations.",career:"Mathematics"},
{text:"Genetic sequences and molecular tools.",career:"Biotechnology"}
]
},

{
q:"A climate change model gives uncertain predictions. What interests you?",
options:[
{text:"Atmospheric chemical composition changes.",career:"Chemistry"},
{text:"Physical energy balance equations.",career:"Physics"},
{text:"Studying microbial ecosystem shifts.",career:"Microbiology"},
{text:"Studying long-term ecological effects.",career:"Environmental Science"},
{text:"Refining predictive mathematical models.",career:"Mathematics"},
{text:"Investigating bio-engineered climate solutions.",career:"Biotechnology"}
]
},

{
q:"In the long term, what kind of scientific contribution would satisfy you most?",
options:[
{text:"Creating new materials or compounds.",career:"Chemistry"},
{text:"Discovering fundamental physical laws.",career:"Physics"},
{text:"Discovering new microorganisms.",career:"Microbiology"},
{text:"Solving environmental sustainability issues.",career:"Environmental Science"},
{text:"Developing groundbreaking mathematical theories.",career:"Mathematics"},
{text:"Advancing genetic engineering innovations.",career:"Biotechnology"}
]
}
    ];
    
careers=[
"BSc Physics",
"BSc Chemistry",
"BSc Mathematics",
"BSc Microbiology",
"BSc Biotechnology",
"Environmental Science"
];


}

  displayQuiz("quiz12", questions, careers);

}
/* ---------------- AFTER DEGREE QUIZ ---------------- */

/* Select a degree */
  /* Select a degree */
function selectDegree(degree){
    document.getElementById("degreeQuiz").innerHTML = ""; // Clear any previous quiz

    if(degree === 'btech'){
        document.getElementById("btechBranches").style.display = "block"; // show only branch buttons
        // NOTE: Do NOT load quiz yet, wait until branch is selected
    } else {
        document.getElementById("btechBranches").style.display = "none"; // hide BTech branches
        loadDegreeQuiz(degree); // load quiz for other degrees (BBA/BSc/BA/BCom)
    }
}


/* Load quiz for BTech branch */
function loadBtechBranch(branch){
    document.getElementById("degreeQuiz").classList.remove("hidden");

    let questions = [], careers = [];

    if(branch === 'aid'){
        questions = [
          {
q:"A retail company wants to predict which customers may stop using their service. What role excites you most?",
options:[
{text:"Analyzing historical customer data to identify behavioral trends.",career:"Data Science & Analytics"},
{text:"Designing a predictive churn model using advanced algorithms.",career:"AI Research & Core ML"},
{text:"Deploying the model into the company’s live system and monitoring performance.",career:"AI Systems & MLOps"},
{text:"Building and training the model with optimized pipelines.",career:"Machine Learning Engineering"}
]
},

{
q:"A hospital wants to use AI to detect diseases from medical scans. What attracts you most?",
options:[
{text:"Training and fine-tuning CNN models using large datasets.",career:"Machine Learning Engineering"},
{text:"Developing a novel deep learning architecture for image classification.",career:"AI Research & Core ML"},
{text:"Integrating the AI system with hospital databases and ensuring uptime.",career:"AI Systems & MLOps"},
{text:"Studying dataset imbalance and improving statistical reliability.",career:"Data Science & Analytics"}
]
},

{
q:"A deployed AI model’s accuracy decreases over time. What would you focus on first?",
options:[
{text:"Performing statistical analysis to detect data shift patterns.",career:"Data Science & Analytics"},
{text:"Studying mathematical causes like concept drift.",career:"AI Research & Core ML"},
{text:"Setting up automated monitoring and alert systems.",career:"AI Systems & MLOps"},
{text:"Retraining the model with updated datasets.",career:"Machine Learning Engineering"}
]
},

{
q:"During a hackathon, your team gets messy real-world data. What do you naturally start doing?",
options:[
{text:"Performing exploratory data analysis to find hidden insights.",career:"Data Science & Analytics"},
{text:"Designing a suitable ML algorithm for the problem.",career:"AI Research & Core ML"},
{text:"Creating APIs and integrating the solution into a demo system.",career:"AI Systems & MLOps"},
{text:"Cleaning data and preparing training pipelines.",career:"Machine Learning Engineering"}
]
},

{
q:"A startup wants to build a voice assistant. What excites you most?",
options:[
{text:"Analyzing user interaction data to improve accuracy.",career:"Data Science & Analytics"},
{text:"Improving speech recognition models using transformer architectures.",career:"AI Research & Core ML"},
{text:"Deploying the assistant on cloud servers for millions of users.",career:"AI Systems & MLOps"},
{text:"Optimizing training performance and reducing latency.",career:"Machine Learning Engineering"}
]
},

{
q:"You are given a dataset with millions of records. What interests you most?",
options:[
{text:"Identifying trends, correlations, and anomalies.",career:"Data Science & Analytics"},
{text:"Designing a new ML model to handle high-dimensional data.",career:"AI Research & Core ML"},
{text:"Managing distributed systems for large-scale processing.",career:"AI Systems & MLOps"},
{text:"Engineering scalable training solutions.",career:"Machine Learning Engineering"}
]
},

{
q:"An AI model shows bias in predictions. What would you do?",
options:[
{text:"Measure bias statistically and interpret disparities.",career:"Data Science & Analytics"},
{text:"Redesign fairness-aware learning algorithms.",career:"AI Research & Core ML"},
{text:"Implement monitoring frameworks for bias detection in production.",career:"AI Systems & MLOps"},
{text:"Rebalance and preprocess the dataset properly.",career:"Machine Learning Engineering"}
]
},

{
q:"A company wants real-time fraud detection. What role suits you most?",
options:[
{text:"Analyzing transaction patterns and customer behavior.",career:"Data Science & Analytics"},
{text:"Designing anomaly detection algorithms.",career:"AI Research & Core ML"},
{text:"Deploying low-latency systems to detect fraud instantly.",career:"AI Systems & MLOps"},
{text:"Training and tuning fraud detection models.",career:"Machine Learning Engineering"}
]
},

{
q:"You read a new AI research paper. What excites you most?",
options:[
{text:"Evaluating results through statistical validation.",career:"Data Science & Analytics"},
{text:"Understanding the mathematical proof behind the algorithm.",career:"AI Research & Core ML"},
{text:"Thinking about how to scale it for real-world systems.",career:"AI Systems & MLOps"},
{text:"Reproducing the model and improving performance.",career:"Machine Learning Engineering"}
]
},

{
q:"Long-term, what impact do you want to create?",
options:[
{text:"Drive business decisions through data-driven insights.",career:"Data Science & Analytics"},
{text:"Contribute to next-generation AI algorithms.",career:"AI Research & Core ML"},
{text:"Architect large-scale AI platforms serving millions.",career:"AI Systems & MLOps"},
{text:"Build reliable AI applications used in industry.",career:"Machine Learning Engineering"}
]
},

{
q:"A model achieves 98% accuracy in training but 72% in real-world deployment. What is your instinctive deep response?",
options:[
{text:"Examine distribution mismatch through statistical comparison tests.",career:"Data Science & Analytics"},
{text:"Analyze generalization bounds and overfitting mathematically.",career:"AI Research & Core ML"},
{text:"Investigate deployment environment and data ingestion pipelines.",career:"AI Systems & MLOps"},
{text:"Redesign training pipeline and improve regularization techniques.",career:"Machine Learning Engineering"}
]
},

{
q:"A startup wants AI to handle 10 million predictions per minute. What excites you most?",
options:[
{text:"Studying user behavior data to reduce unnecessary predictions.",career:"Data Science & Analytics"},
{text:"Designing a more efficient model architecture to reduce complexity.",career:"AI Research & Core ML"},
{text:"Designing distributed infrastructure for scalable serving.",career:"AI Systems & MLOps"},
{text:"Optimizing model compression and inference speed.",career:"Machine Learning Engineering"}
]
},

{
q:"You are given a partially labeled dataset. What approach attracts you most?",
options:[
{text:"Performing exploratory statistical clustering.",career:"Data Science & Analytics"},
{text:"Designing semi-supervised or self-supervised learning frameworks.",career:"AI Research & Core ML"},
{text:"Automating data pipelines for continuous labeling updates.",career:"AI Systems & MLOps"},
{text:"Engineering data augmentation strategies to improve performance.",career:"Machine Learning Engineering"}
]
},

{
q:"A deep learning model behaves unpredictably in edge cases. What interests you most?",
options:[
{text:"Analyzing anomaly distributions in prediction outputs.",career:"Data Science & Analytics"},
{text:"Studying model interpretability and theoretical uncertainty bounds.",career:"AI Research & Core ML"},
{text:"Implementing monitoring systems for edge-case detection in production.",career:"AI Systems & MLOps"},
{text:"Performing targeted retraining using edge-case datasets.",career:"Machine Learning Engineering"}
]
},

{
q:"When facing a completely new AI problem, your first step is:",
options:[
{text:"Understanding business objectives and available data.",career:"Data Science & Analytics"},
{text:"Formulating the problem mathematically.",career:"AI Research & Core ML"},
{text:"Evaluating infrastructure and system constraints.",career:"AI Systems & MLOps"},
{text:"Designing an end-to-end training workflow.",career:"Machine Learning Engineering"}
]
},

{
q:"A company wants explainable AI for regulatory compliance. What do you focus on?",
options:[
{text:"Analyzing statistical significance of features.",career:"Data Science & Analytics"},
{text:"Developing interpretable model architectures.",career:"AI Research & Core ML"},
{text:"Creating automated compliance monitoring dashboards.",career:"AI Systems & MLOps"},
{text:"Implementing SHAP/LIME and feature importance tools.",career:"Machine Learning Engineering"}
]
},

{
q:"Your model performs differently across demographic groups. What excites you intellectually?",
options:[
{text:"Quantifying disparity using statistical metrics.",career:"Data Science & Analytics"},
{text:"Studying fairness-aware optimization techniques.",career:"AI Research & Core ML"},
{text:"Implementing bias monitoring pipelines in production.",career:"AI Systems & MLOps"},
{text:"Adjusting sampling and retraining strategies.",career:"Machine Learning Engineering"}
]
},

{
q:"A real-time AI system crashes due to unexpected input patterns. What attracts your attention most?",
options:[
{text:"Analyzing anomaly frequency trends statistically.",career:"Data Science & Analytics"},
{text:"Understanding theoretical robustness limitations of the model.",career:"AI Research & Core ML"},
{text:"Designing fault-tolerant distributed systems.",career:"AI Systems & MLOps"},
{text:"Strengthening preprocessing and validation mechanisms.",career:"Machine Learning Engineering"}
]
},

{
q:"You are asked to reduce model latency by 60% without major accuracy loss. What excites you most?",
options:[
{text:"Evaluating trade-offs statistically between speed and performance.",career:"Data Science & Analytics"},
{text:"Researching lightweight model architectures.",career:"AI Research & Core ML"},
{text:"Optimizing cloud deployment and hardware utilization.",career:"AI Systems & MLOps"},
{text:"Applying pruning, quantization, and optimization techniques.",career:"Machine Learning Engineering"}
]
},

{
q:"In the long term, which intellectual challenge energizes you most?",
options:[
{text:"Turning complex data into strategic business intelligence.",career:"Data Science & Analytics"},
{text:"Pushing boundaries of artificial general intelligence.",career:"AI Research & Core ML"},
{text:"Architecting resilient AI ecosystems at global scale.",career:"AI Systems & MLOps"},
{text:"Building reliable AI products used in industry daily.",career:"Machine Learning Engineering"}
]
}

];
careers=[
"AI Research & Core ML",
"Machine Learning Engineering",
"Data Science & Analytics",
"AI Systems & MLOps"
];

}

 
    else if(branch === 'cse'){
        questions = [
          

{
q:"A fintech startup is building a scalable digital payment system. What excites you most?",
options:[
{text:"Designing distributed data pipelines for transaction processing.",career:"Data Engineering"},
{text:"Designing backend architecture and efficient APIs.",career:"Software Development"},
{text:"Managing cloud deployment and auto-scaling infrastructure.",career:"Cloud & DevOps"},
{text:"Implementing secure authentication and encryption protocols.",career:"Cybersecurity"}
]
},

{
q:"A company faces frequent data breaches. What attracts you most?",
options:[
{text:"Securing enterprise networks and monitoring threats.",career:"Cybersecurity"},
{text:"Identifying vulnerabilities in application source code.",career:"Software Development"},
{text:"Strengthening database access control and encryption mechanisms.",career:"Database Engineering"},
{text:"Configuring secure cloud environments and access policies.",career:"Cloud & DevOps"}
]
},

{
q:"A large e-commerce platform struggles with slow performance. What excites you more?",
options:[
{text:"Redesigning database indexing and query optimization.",career:"Database Engineering"},
{text:"Optimizing backend algorithms and improving code efficiency.",career:"Software Development"},
{text:"Improving distributed server scaling and container orchestration.",career:"Cloud & DevOps"},
{text:"Analyzing system-level performance and memory management.",career:"Systems Programming"}
]
},

{
q:"A company wants real-time analytics for millions of users. What interests you most?",
options:[
{text:"Designing streaming data pipelines using distributed frameworks.",career:"Data Engineering"},
{text:"Building responsive dashboards and full-stack interfaces.",career:"Full Stack Development"},
{text:"Managing infrastructure reliability and uptime.",career:"Cloud & DevOps"},
{text:"Ensuring secure data transfer between systems.",career:"Cybersecurity"}
]
},

{
q:"A multinational firm plans to migrate to microservices architecture. What excites you most?",
options:[
{text:"Designing modular backend services and APIs.",career:"Software Development"},
{text:"Orchestrating containers and CI/CD pipelines.",career:"Cloud & DevOps"},
{text:"Designing scalable data storage architecture.",career:"Data Engineering"},
{text:"Designing inter-service communication security.",career:"Cybersecurity"}
]
},

{
q:"A large enterprise network faces latency issues. What attracts you most?",
options:[
{text:"Optimizing routing protocols and network infrastructure.",career:"Network Engineering"},
{text:"Debugging low-level system calls and kernel interactions.",career:"Systems Programming"},
{text:"Deploying better cloud edge services.",career:"Cloud & DevOps"},
{text:"Improving backend request handling efficiency.",career:"Software Development"}
]
},

{
q:"A startup wants to build an enterprise SaaS product. What role excites you most?",
options:[
{text:"Designing user-friendly front-end and backend systems.",career:"Full Stack Development"},
{text:"Designing scalable database schema and storage systems.",career:"Database Engineering"},
{text:"Managing infrastructure deployment and monitoring.",career:"Cloud & DevOps"},
{text:"Designing product architecture with long-term scalability vision.",career:"Product Engineering"}
]
},

{
q:"A company handles petabytes of data daily. What interests you most?",
options:[
{text:"Designing distributed file systems and big data processing systems.",career:"Data Engineering"},
{text:"Building optimized algorithms for fast computation.",career:"Software Development"},
{text:"Managing high-availability server clusters.",career:"Cloud & DevOps"},
{text:"Securing large-scale data pipelines.",career:"Cybersecurity"}
]
},

{
q:"An operating system needs optimization for better memory efficiency. What excites you most?",
options:[
{text:"Designing memory allocation algorithms and kernel improvements.",career:"Systems Programming"},
{text:"Improving database caching mechanisms.",career:"Database Engineering"},
{text:"Improving container performance in cloud environments.",career:"Cloud & DevOps"},
{text:"Securing OS-level vulnerabilities.",career:"Cybersecurity"}
]
},

{
q:"Long-term, which professional identity resonates most with you?",
options:[
{text:"A software architect building scalable digital systems.",career:"Software Development / Product Engineering"},
{text:"A data infrastructure specialist handling massive data ecosystems.",career:"Data Engineering"},
{text:"A cloud architect ensuring scalable, resilient infrastructure.",career:"Cloud & DevOps"},
{text:"A cybersecurity expert protecting digital ecosystems.",career:"Cybersecurity"}
]
}

];
careers=[
"Software Development",
"Data Engineering",
"Cybersecurity",
"Cloud & DevOps",
"Database Engineering",
"Systems Programming",
"Full Stack Development",
"Network Engineering",
"Product Engineering"
];

}
    else if(branch === 'mech'){
        questions = [
            

{
q:"A company is developing a high-performance electric vehicle. What excites you most?",
options:[
{text:"Optimizing battery cooling and thermal management systems.",career:"Thermal Engineering"},
{text:"Designing mechanical components using CAD and stress analysis.",career:"Design Engineering"},
{text:"Improving drivetrain and vehicle performance dynamics.",career:"Automotive Engineering"},
{text:"Designing robotic assembly lines for production.",career:"Manufacturing Engineering"}
]
},

{
q:"A factory wants to reduce production cost and improve efficiency. What attracts you most?",
options:[
{text:"Streamlining workflow and optimizing supply chain operations.",career:"Industrial Engineering"},
{text:"Redesigning components for lighter weight and durability.",career:"Design Engineering"},
{text:"Implementing robotic automation systems.",career:"Robotics & Automation"},
{text:"Improving heat transfer processes in production systems.",career:"Thermal Engineering"}
]
},

{
q:"A drone startup is scaling operations. What excites you most?",
options:[
{text:"Designing aerodynamic structures and structural integrity.",career:"Aerospace Engineering"},
{text:"Designing compact mechanical linkages and actuators.",career:"Design Engineering"},
{text:"Optimizing propulsion and thermal efficiency.",career:"Thermal Engineering"},
{text:"Integrating sensors, actuators, and control systems.",career:"Mechatronics"}
]
},

{
q:"A power plant aims to improve energy efficiency. What interests you most?",
options:[
{text:"Improving thermodynamic cycle efficiency.",career:"Thermal Engineering"},
{text:"Optimizing turbine blade design and mechanical systems.",career:"Design Engineering"},
{text:"Managing plant operations for maximum output efficiency.",career:"Industrial Engineering"},
{text:"Designing automated monitoring systems.",career:"Robotics & Automation"}
]
},

{
q:"Long-term, which professional identity resonates most with you?",
options:[
{text:"A thermal systems expert optimizing energy transfer.",career:"Thermal Engineering"},
{text:"A product design engineer building innovative mechanical systems.",career:"Design Engineering"},
{text:"An industrial systems strategist optimizing production ecosystems.",career:"Industrial Engineering"},
{text:"An automation specialist designing intelligent machines.",career:"Robotics & Automation / Mechatronics"}
]
},

{
q:"A city is constructing a high-rise earthquake-resistant building. What excites you most?",
options:[
{text:"Studying soil behavior and foundation stability.",career:"Geotechnical Engineering"},
{text:"Designing load-bearing structures and seismic reinforcement.",career:"Structural Engineering"},
{text:"Managing project timeline and resource allocation.",career:"Construction Management"},
{text:"Planning traffic flow around the construction zone.",career:"Transportation Engineering"}
]
},

{
q:"A flood-prone region needs long-term solutions. What attracts you most?",
options:[
{text:"Designing drainage systems and watershed management.",career:"Water Resources Engineering"},
{text:"Designing flood-resistant structures and levees.",career:"Structural Engineering"},
{text:"Planning sustainable urban development strategies.",career:"Urban Planning"},
{text:"Conducting environmental impact assessments.",career:"Environmental Engineering"}
]
},

{
q:"A metro rail project is under development. What interests you most?",
options:[
{text:"Planning station layout and passenger flow systems.",career:"Transportation Engineering"},
{text:"Designing tunnel structures and support systems.",career:"Structural Engineering"},
{text:"Managing large-scale construction logistics.",career:"Construction Management"},
{text:"Assessing environmental sustainability impact.",career:"Environmental Engineering"}
]
},

{
q:"A smart city initiative is launched. What excites you most?",
options:[
{text:"Planning land use and zoning regulations.",career:"Urban Planning"},
{text:"Designing integrated infrastructure systems.",career:"Infrastructure Engineering"},
{text:"Managing large-scale project coordination and budgeting.",career:"Construction Management"},
{text:"Designing eco-friendly waste and water management systems.",career:"Environmental Engineering"}
]
},

{
q:"Long-term, which professional identity aligns with you most?",
options:[
{text:"A structural expert shaping skylines and mega infrastructure.",career:"Structural Engineering"},
{text:"A sustainability-focused environmental engineer.",career:"Environmental Engineering"},
{text:"A construction leader managing mega projects.",career:"Construction Management"},
{text:"A transportation systems planner improving mobility.",career:"Transportation Engineering"}
]
}

];
careers=[
"Design Engineering",
"Thermal Engineering",
"Manufacturing Engineering",
"Automotive Engineering",
"Industrial Engineering",
"Robotics & Automation",
"Mechatronics",
"Aerospace Engineering",
"Structural Engineering",
"Geotechnical Engineering",
"Transportation Engineering",
"Construction Management",
"Water Resources Engineering",
"Environmental Engineering",
"Urban Planning",
"Infrastructure Engineering"
];
    }
    else if(branch === 'eee'){
      questions = [

        

{
q:"A company is developing a next-generation 5nm processor. What excites you most?",
options:[
{text:"Writing low-level firmware for hardware initialization and control.",career:"Embedded Systems"},
{text:"Designing transistor-level CMOS circuits and minimizing power leakage.",career:"VLSI Design"},
{text:"Designing high-speed data transfer architecture between devices.",career:"Communication Systems"},
{text:"Modeling and analyzing signal integrity across frequency bands.",career:"Signal Processing"}
]
},

{
q:"A satellite communication link shows intermittent distortion. What attracts you most?",
options:[
{text:"Improving modulation and coding schemes for reliable transmission.",career:"Communication Systems"},
{text:"Designing RF front-end amplifiers and impedance matching circuits.",career:"RF & Microwave Engineering"},
{text:"Applying advanced filtering and noise reduction algorithms.",career:"Signal Processing"},
{text:"Optimizing embedded control modules onboard the satellite.",career:"Embedded Systems"}
]
},

{
q:"An industrial automation system requires ultra-low latency response. What excites you more?",
options:[
{text:"Developing real-time operating system (RTOS) firmware.",career:"Embedded Systems"},
{text:"Designing custom ASICs for real-time processing.",career:"VLSI Design"},
{text:"Processing high-speed sensor signals efficiently.",career:"Signal Processing"},
{text:"Optimizing wired/wireless communication protocols.",career:"Communication Systems"}
]
},

{
q:"A semiconductor company faces issues in chip fabrication yield. What interests you most?",
options:[
{text:"Analyzing semiconductor material properties and device physics.",career:"Semiconductor Device Engineering"},
{text:"Testing and validating hardware-software integration.",career:"Embedded Systems"},
{text:"Performing waveform analysis and signal diagnostics.",career:"Signal Processing"},
{text:"Designing test communication interfaces for chip validation.",career:"Network & Telecom Engineering"}
]
},

{
q:"A smart agriculture system needs real-time monitoring. What role excites you most?",
options:[
{text:"Programming microcontrollers for environmental sensing.",career:"Embedded Systems"},
{text:"Designing ultra-low-power sensor ICs.",career:"VLSI Design"},
{text:"Processing environmental sensor signals for pattern detection.",career:"Signal Processing"},
{text:"Designing IoT communication architecture for remote monitoring.",career:"IoT Systems"}
]
},

{
q:"A telecom provider plans to deploy next-gen wireless towers. What attracts you most?",
options:[
{text:"Designing network protocols and optimizing bandwidth allocation.",career:"Network & Telecom Engineering"},
{text:"Designing high-frequency RF circuits and antennas.",career:"RF & Microwave Engineering"},
{text:"Analyzing signal propagation and interference patterns.",career:"Communication Systems"},
{text:"Integrating embedded systems for tower control units.",career:"Embedded Systems"}
]
},

{
q:"A wearable healthcare device needs highly accurate signal monitoring. What excites you most?",
options:[
{text:"Developing firmware for continuous monitoring.",career:"Embedded Systems"},
{text:"Designing custom biomedical signal processing hardware.",career:"VLSI Design"},
{text:"Applying advanced ECG/EEG signal analysis techniques.",career:"Signal Processing"},
{text:"Designing secure data transmission channels.",career:"Communication Systems"}
]
},

{
q:"A defense system requires secure communication in extreme conditions. What interests you most?",
options:[
{text:"Designing encrypted communication protocols.",career:"Communication Systems"},
{text:"Designing radiation-hardened integrated circuits.",career:"Semiconductor Device Engineering"},
{text:"Modeling signal behavior in noisy environments.",career:"Signal Processing"},
{text:"Developing robust embedded control firmware.",career:"Embedded Systems"}
]
},

{
q:"A chip startup wants to reduce power consumption drastically. What excites you most?",
options:[
{text:"Optimizing firmware efficiency for minimal processing load.",career:"Embedded Systems"},
{text:"Redesigning circuit architecture for low-power optimization.",career:"VLSI Design"},
{text:"Analyzing frequency-domain characteristics to reduce signal loss.",career:"Signal Processing"},
{text:"Reducing communication overhead in connected devices.",career:"IoT Systems"}
]
},

{
q:"Long-term, which professional identity resonates with you most?",
options:[
{text:"A hardware-software integration specialist building intelligent devices.",career:"Embedded Systems"},
{text:"A chip architect working at silicon-level innovation.",career:"VLSI Design"},
{text:"A signal analysis expert working on advanced mathematical modeling.",career:"Signal Processing"},
{text:"A wireless communication engineer shaping global connectivity.",career:"Communication Systems / Network & Telecom"}
]
}
];
  careers=[
"VLSI Design",
"Embedded Systems",
"Communication Systems",
"Signal Processing",
"RF & Microwave Engineering",
"Semiconductor Device Engineering",
"Network & Telecom Engineering",
"IoT Systems"
];
    }

    displayQuiz("degreeQuiz", questions, careers);
}



/* Load quiz for other degrees (BBA, BSc, BA, BCom) */
function loadDegreeQuiz(type){
    // Hide BTech branches if not BTech
    if(type !== 'btech'){
        document.getElementById("btechBranches").style.display = "none";
    }

    let questions = [], careers = [];

    if(type==='ba'){
        questions = [
          
{
q:"A government wants to improve mental health support systems. What excites you most?",
options:[
{text:"Designing public welfare policies and administrative reforms.",career:"Public Administration"},
{text:"Studying human behavior patterns and therapy techniques.",career:"Psychology"},
{text:"Creating awareness campaigns through media storytelling.",career:"Journalism & Mass Communication"},
{text:"Researching neurological and biological factors affecting mental health.",career:"Biotechnology / Life Sciences"}
]
},

{
q:"A rural area faces social inequality challenges. What attracts you most?",
options:[
{text:"Conducting field research on societal behavior and cultural impact.",career:"Sociology"},
{text:"Working directly with communities for upliftment programs.",career:"Social Work"},
{text:"Designing policy frameworks for inclusive governance.",career:"Political Science"},
{text:"Analyzing environmental and resource distribution factors.",career:"Environmental Science"}
]
},

{
q:"A scientific organization is launching a space research initiative. What excites you most?",
options:[
{text:"Studying astrophysics and theoretical models.",career:"Physics"},
{text:"Building mathematical simulation models.",career:"Mathematics"},
{text:"Designing advanced chemical propulsion systems.",career:"Chemistry"},
{text:"Writing analytical reports to explain discoveries to the public.",career:"Journalism / Science Communication"}
]
},

{
q:"A crime investigation team needs expert support. What interests you most?",
options:[
{text:"Profiling behavioral patterns of suspects.",career:"Psychology"},
{text:"Using biological evidence for DNA analysis.",career:"Microbiology / Biotechnology"},
{text:"Conducting laboratory-based forensic chemical analysis.",career:"Forensic Science / Chemistry"},
{text:"Analyzing legal and administrative frameworks.",career:"Public Administration"}
]
},

{
q:"A multinational organization wants to study climate change impact. What excites you most?",
options:[
{text:"Conducting environmental data research and ecosystem analysis.",career:"Environmental Science"},
{text:"Modeling climate patterns using mathematical tools.",career:"Mathematics"},
{text:"Designing international climate policy frameworks.",career:"Political Science"},
{text:"Studying chemical reactions affecting atmospheric changes.",career:"Chemistry"}
]
},

{
q:"A media house is launching a global news platform. What attracts you most?",
options:[
{text:"Investigative reporting and public storytelling.",career:"Journalism & Mass Communication"},
{text:"Analyzing political events and governance systems.",career:"Political Science"},
{text:"Conducting statistical analysis of public opinion data.",career:"Mathematics / Research"},
{text:"Studying human perception and media psychology.",career:"Psychology"}
]
},

{
q:"A university research center is offering interdisciplinary research roles. What excites you most?",
options:[
{text:"Conducting experimental research in physics laboratories.",career:"Physics"},
{text:"Developing theoretical mathematical proofs.",career:"Mathematics"},
{text:"Developing new bio-engineered solutions for healthcare.",career:"Biotechnology"},
{text:"Publishing academic papers in social science research.",career:"Sociology / Political Science"}
]
},

{
q:"Long-term, which professional identity resonates most with you?",
options:[
{text:"A researcher exploring scientific discoveries.",career:"Research & Academia (Science)"},
{text:"A communicator influencing society through media and literature.",career:"Journalism / English Literature"},
{text:"A policy strategist shaping governance systems.",career:"Political Science / Public Administration"},
{text:"A psychologist helping individuals and communities.",career:"Psychology / Social Work"}
]
},

{
q:"A national think tank is studying the long-term impact of artificial intelligence on society. What excites you most?",
options:[
{text:"Studying policy frameworks and governance regulations for emerging technologies.",career:"Political Science / Public Administration"},
{text:"Analyzing how AI may influence human behavior and mental health.",career:"Psychology"},
{text:"Writing analytical articles explaining AI’s societal implications to the public.",career:"Journalism & Mass Communication"},
{text:"Conducting statistical modeling to predict socio-economic impact.",career:"Mathematics / Research"}
]
},

{
q:"A global health organization is investigating a new infectious disease outbreak. What interests you most?",
options:[
{text:"Studying microbial behavior and laboratory analysis of samples.",career:"Microbiology"},
{text:"Analyzing environmental factors contributing to disease spread.",career:"Environmental Science"},
{text:"Researching biochemical interactions within the human body.",career:"Biotechnology / Life Sciences"},
{text:"Designing public awareness and communication campaigns for prevention.",career:"Journalism / Social Work"}
]
}

];

careers=[
"Psychology",
"Public Administration",
"Biotechnology / Life Sciences",
"Journalism & Mass Communication",
"Sociology",
"Political Science",
"Social Work",
"Environmental Science",
"Physics",
"Chemistry",
"Mathematics",
"Forensic Science",
"Microbiology",
"Research & Academia"
];
    } 
    else if(type==='bcom'){
        questions = [
          


{
q:"A company’s profits are decreasing even though sales are high. What would you prefer to investigate first?",
options:[
{text:"Which production processes are increasing operational costs.",career:"CMA (Cost & Management Accounting)"},
{text:"Whether financial records and tax filings are accurate.",career:"Chartered Accountancy (CA)"},
{text:"Market trends affecting long-term profitability.",career:"Financial Analysis"},
{text:"Whether company policies and board decisions follow legal regulations.",career:"Company Secretary (CS)"}
]
},

{
q:"A startup wants to attract investors. What task would interest you most?",
options:[
{text:"Building valuation models to show future growth.",career:"Investment Banking"},
{text:"Preparing audited financial statements for credibility.",career:"CA"},
{text:"Designing a business expansion strategy.",career:"Entrepreneurship"},
{text:"Drafting shareholder agreements and compliance documents.",career:"Corporate Law / CS"}
]
},

{
q:"A retail company wants to improve profits without increasing prices. What would you focus on?",
options:[
{text:"Reducing operational costs through budgeting and cost analysis.",career:"CMA"},
{text:"Checking financial records for inefficiencies.",career:"CA"},
{text:"Studying data patterns to guide decision-making.",career:"Business Analytics"},
{text:"Improving employee productivity and motivation.",career:"Human Resource Management"}
]
},

{
q:"A bank is evaluating a customer’s loan application. What would interest you most?",
options:[
{text:"Calculating risk and repayment probability using data models.",career:"Financial Analysis"},
{text:"Assessing financial statements and tax returns.",career:"Banking & Finance"},
{text:"Designing marketing strategies to attract new clients.",career:"Digital Marketing"},
{text:"Ensuring legal compliance of loan agreements.",career:"Corporate Law"}
]
},

{
q:"A multinational company plans to enter a new country. What role would excite you most?",
options:[
{text:"Evaluating investment opportunities and financial feasibility.",career:"Investment Banking"},
{text:"Studying international accounting standards.",career:"CA"},
{text:"Building brand awareness in the new market.",career:"Marketing"},
{text:"Managing international legal and regulatory compliance.",career:"Corporate Law / CS"}
]
},

{
q:"A company wants to predict its future financial performance. What would you enjoy doing?",
options:[
{text:"Creating financial forecasts and valuation models.",career:"Financial Analysis"},
{text:"Reviewing financial statements and tax structures.",career:"CA"},
{text:"Using data dashboards and business intelligence tools.",career:"Business Analytics"},
{text:"Planning cost control strategies for better efficiency.",career:"CMA"}
]
},

{
q:"A business faces a major financial fraud risk. What role interests you most?",
options:[
{text:"Identifying suspicious patterns using financial data.",career:"Financial Analysis"},
{text:"Conducting forensic audits and verifying transactions.",career:"CA"},
{text:"Designing internal management controls.",career:"CMA"},
{text:"Strengthening corporate governance and compliance policies.",career:"Company Secretary"}
]
},

{
q:"A fast-growing company needs strong leadership. What role do you see yourself in?",
options:[
{text:"Strategic cost planner improving profitability.",career:"CMA"},
{text:"Financial advisor ensuring regulatory compliance.",career:"CA"},
{text:"Entrepreneur building and scaling the business.",career:"Entrepreneurship"},
{text:"Corporate governance expert guiding board decisions.",career:"Company Secretary"}
]
},

{
q:"A company wants to understand customer behavior. What would you prefer to do?",
options:[
{text:"Study data trends and patterns in customer purchases.",career:"Business Analytics"},
{text:"Analyze financial impact on company revenue.",career:"Financial Analysis"},
{text:"Evaluate cost efficiency of marketing strategies.",career:"CMA"},
{text:"Design digital marketing campaigns to attract customers.",career:"Digital Marketing"}
]
},

{
q:"Which activity sounds most interesting to you in the long run?",
options:[
{text:"Optimizing costs and improving operational efficiency.",career:"CMA"},
{text:"Auditing financial records and ensuring transparency.",career:"CA"},
{text:"Creating and growing new business ventures.",career:"Entrepreneurship"},
{text:"Managing corporate legal and governance matters.",career:"Company Secretary"}
]
}

];

careers=[
"Chartered Accountancy (CA)",
"CMA (Cost & Management Accounting)",
"Company Secretary (CS)",
"Financial Analysis",
"Investment Banking",
"Entrepreneurship",
"Business Analytics",
"Human Resource Management",
"Banking & Finance",
"Corporate Law",
"Digital Marketing",
"Marketing"
];
}
    displayQuiz("degreeQuiz", questions, careers);
}

/* ---------------- DISPLAY QUIZ ---------------- */
function displayQuiz(containerId, questions, careers){
    let container = document.getElementById(containerId);
    container.innerHTML = "";

    questions.forEach((item, index)=>{
        let html = `
        <div class="question">
            <p><b>${index+1}. ${item.q}</b></p>
            ${item.options.map((opt,i)=>`
                <label>
                    <input type="radio" name="${containerId}_q${index}" value="${i}">
                    ${typeof opt === "object" ? opt.text : opt}
                </label>
            `).join("")}
        </div>`;
        container.innerHTML += html;
    });

    container.innerHTML += `
        <button onclick="calculateResult('${containerId}')">Submit</button>
        <div id="${containerId}_result"></div>
    `;

    window.currentCareers = careers;

}
function nextQuestion(containerId){
    let selected = document.querySelector(`#${containerId} input[type='radio']:checked`);
    if(!selected){ alert("Please select an option!"); return; }
    window.userAnswers[window.currentQuestion] = parseInt(selected.value);
    window.currentQuestion++;
    showQuestion(containerId);
}

function prevQuestion(containerId){
    if(window.currentQuestion>0){
        window.currentQuestion--;
        showQuestion(containerId);
    }
}
/* ---------------- CALCULATE RESULT ---------------- */
function calculateResult(containerId){
    let selected = document.querySelectorAll(`#${containerId} input[type='radio']:checked`);
    if(selected.length < 2){ alert("Please answer all questions!"); return; }

    let scores = new Array(window.currentCareers.length).fill(0);

    selected.forEach(ans => {
        scores[ans.value]++;
    });

    let maxIndex = scores.indexOf(Math.max(...scores));

    document.getElementById(containerId+"_result").innerHTML = `
        <div class="result-card">
            <h3>Your Suggested Career</h3>
            <p class="highlight">${window.currentCareers[maxIndex]}</p>
        </div>
    `;
}

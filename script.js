// Сонирхол, чадвар, ажлын хэв маягийг хамарсан өөрийгөө таних асуултууд.
const questions = [
  {group:"СОНИРХОЛ",q:"Чөлөөт цагаараа аль ажлыг өөрийн хүсэлтээр эхлүүлэх вэ?",a:[
    {text:"Апп, тоглоом эсвэл дижитал зүйл туршиж хийх",direction:"tech",signal:"Асуудал шийдэх"},
    {text:"Зураг, бичлэг, хөгжим зэрэг бүтээл хийх",direction:"creative",signal:"Бүтээлч сэтгэлгээ"},
    {text:"Хэн нэгэнд хичээл заах, туслах",direction:"social",signal:"Бусдыг дэмжих"},
    {text:"Байгаль эсвэл амьд биетийг ажиглаж судлах",direction:"science",signal:"Судлах сонирхол"}
  ]},
  {group:"СОНИРХОЛ",q:"Аль сэдвээр удаан ярьсан ч уйдахгүй вэ?",a:[
    {text:"Технологи, программ, хиймэл оюун ухаан",direction:"tech",signal:"Технологийн сонирхол"},
    {text:"Дизайн, кино, хөгжим, контент",direction:"creative",signal:"Дүрслэн сэтгэх"},
    {text:"Хүмүүс, сэтгэл зүй, боловсрол",direction:"social",signal:"Хүнийг ойлгох"},
    {text:"Шинжлэх ухаан, эрүүл мэнд, байгаль",direction:"science",signal:"Судлах сонирхол"}
  ]},
  {group:"СОНИРХОЛ",q:"Ямар төсөлд оролцох боломж гарвал хамгийн түрүүнд сонгох вэ?",a:[
    {text:"Вэбсайт эсвэл аппын ажиллагааг шийдэх",direction:"tech",signal:"Дижитал сэтгэлгээ"},
    {text:"Брэндийн өнгө төрх, постер зохиох",direction:"creative",signal:"Бүтээлч сэтгэлгээ"},
    {text:"Сурагчдад зориулсан туслах хөтөлбөр зохион байгуулах",direction:"social",signal:"Бусдад нөлөөлөх"},
    {text:"Туршилт хийж, үр дүнг нь тайлбарлах",direction:"science",signal:"Нягт нямбай байдал"}
  ]},
  {group:"ЧАДВАР",q:"Бусад хүмүүс чамаас ихэвчлэн юунд тусламж хүсдэг вэ?",a:[
    {text:"Алдаа олох, учрыг нь тайлбарлах",direction:"tech",signal:"Асуудал шийдэх"},
    {text:"Санааг гоё, ойлгомжтой хэлбэрт оруулах",direction:"creative",signal:"Харилцааны дизайн"},
    {text:"Сонсож ойлгох, эвлэрүүлж зохицуулах",direction:"social",signal:"Эмпати"},
    {text:"Баримт цуглуулж, дүгнэлт хийх",direction:"science",signal:"Шинжилгээ хийх"}
  ]},
  {group:"ЧАДВАР",q:"Багаар ажиллахад чи ямар үүрэгт хамгийн тухтай вэ?",a:[
    {text:"Төлөвлөгөө гаргаж, ажлыг системчлэх",direction:"tech",signal:"Системтэй сэтгэлгээ"},
    {text:"Шинэ санаа гаргаж, хувилбар бүтээх",direction:"creative",signal:"Санаачилгатай байх"},
    {text:"Багийнхныг сонсож, хамтын ажиллагааг дэмжих",direction:"social",signal:"Хамтран ажиллах"},
    {text:"Мэдээллийг нягталж, чанарыг шалгах",direction:"science",signal:"Нягт нямбай байдал"}
  ]},
  {group:"ЧАДВАР",q:"Шинэ, төвөгтэй даалгавартай тулгарахад эхлээд яадаг вэ?",a:[
    {text:"Хэсэг болгон задалж, логик дараалал олдог",direction:"tech",signal:"Аналитик сэтгэлгээ"},
    {text:"Өөр өөр санаа, боломжит шийдлийг зурдаг",direction:"creative",signal:"Бүтээлч сэтгэлгээ"},
    {text:"Холбогдох хүмүүсээс асууж, хамт шийддэг",direction:"social",signal:"Харилцааны чадвар"},
    {text:"Эх сурвалж уншиж, баримтаар шалгадаг",direction:"science",signal:"Судалгааны чадвар"}
  ]},
  {group:"ЧАДВАР",q:"Чи ямар төрлийн ахиц гаргасандаа илүү бахархдаг вэ?",a:[
    {text:"Өмнө нь ажилладаггүй байсан зүйл ажиллах",direction:"engineering",signal:"Тууштай байдал"},
    {text:"Санаа минь бодит, онцгой бүтээл болох",direction:"creative",signal:"Өөрийгөө илэрхийлэх"},
    {text:"Бусдын оролцоотой зорилго биелэх",direction:"business",signal:"Зохион байгуулах"},
    {text:"Асуултын хариуг баримтаар олж тогтоох",direction:"science",signal:"Судалгааны чадвар"}
  ]},
  {group:"АЖЛЫН ХЭВ МАЯГ",q:"Ажлаа хийхдээ аль орчин чамд илүү тохирох бол?",a:[
    {text:"Төвлөрч сууж, технологийн асуудал шийдэх",direction:"tech",signal:"Бие даан төвлөрөх"},
    {text:"Уян хатан орчинд санаагаа туршиж бүтээх",direction:"creative",signal:"Эрх чөлөөтэй бүтээх"},
    {text:"Хүмүүстэй нүүр тулан харилцаж ажиллах",direction:"social",signal:"Хүмүүстэй ажиллах"},
    {text:"Лаборатори, талбар, бодит орчинд судлах",direction:"engineering",signal:"Практик ажил"}
  ]},
  {group:"АЖЛЫН ХЭВ МАЯГ",q:"Даалгаврыг хэрхэн хийх нь чамд илүү таатай вэ?",a:[
    {text:"Тодорхой зорилготой, бие дааж гүнзгийрүүлэх",direction:"tech",signal:"Бие даан төвлөрөх"},
    {text:"Олон хувилбар гаргаж, өөрийн аргаар шийдэх",direction:"creative",signal:"Уян хатан сэтгэлгээ"},
    {text:"Бусадтай ярилцаж, хамтран шийдэх",direction:"social",signal:"Багаар ажиллах"},
    {text:"Алхам алхмаар туршиж, үр дүнг хэмжих",direction:"engineering",signal:"Практик ажил"}
  ]},
  {group:"АЖЛЫН ХЭВ МАЯГ",q:"Шийдвэр гаргахдаа юунд илүү түшиглэдэг вэ?",a:[
    {text:"Логик, тоо баримт, боломжит үр дагаварт",direction:"tech",signal:"Аналитик сэтгэлгээ"},
    {text:"Зөн совин, хэрэглэгчийн мэдрэмж, санаанд",direction:"creative",signal:"Хэрэглэгчийг ойлгох"},
    {text:"Хүмүүсийн хэрэгцээ, харилцаанд",direction:"social",signal:"Эмпати"},
    {text:"Нотолгоо, туршилт, ажиглалтад",direction:"science",signal:"Баримтад тулгуурлах"}
  ]},
  {group:"АЖЛЫН ХЭВ МАЯГ",q:"Олон ажил зэрэг давхцвал юунаас эхлэх вэ?",a:[
    {text:"Хугацаа, нөлөөг нь эрэмбэлж төлөвлөх",direction:"business",signal:"Зохион байгуулах"},
    {text:"Хийх зүйлээ жижиг алхам болгон хуваах",direction:"tech",signal:"Системтэй сэтгэлгээ"},
    {text:"Бусадтай ярилцаж, үүргийг тохирох",direction:"social",signal:"Хамтран ажиллах"},
    {text:"Чухал мэдээллээ нягталж байгаад эхлэх",direction:"science",signal:"Нягт нямбай байдал"}
  ]},
  {group:"ҮНЭТ ЗҮЙЛ",q:"Ирээдүйн ажлаасаа хамгийн их хүсэх зүйл аль вэ?",a:[
    {text:"Шинэ технологи бүтээж, чадвараа сорих",direction:"tech",signal:"Шинэ зүйлд тэмүүлэх"},
    {text:"Өөрийн санаа, хэв маягийг илэрхийлэх",direction:"creative",signal:"Өөрийгөө илэрхийлэх"},
    {text:"Хүмүүсийн амьдралд бодит тус хүргэх",direction:"social",signal:"Нийгэмд хувь нэмэр оруулах"},
    {text:"Том асуудлын шалтгааныг олж шийдэх",direction:"engineering",signal:"Нөлөөтэй ажил хийх"}
  ]},
  {group:"ҮНЭТ ЗҮЙЛ",q:"Ажлын үр дүнгээс аль нь чамд хамгийн их утга учиртай вэ?",a:[
    {text:"Хэрэглэгчдэд хэрэгтэй систем бүтээх",direction:"tech",signal:"Хэрэглээнд чиглэх"},
    {text:"Хүмүүсийн анхаарал, мэдрэмжид хүрэх бүтээл хийх",direction:"creative",signal:"Өөрийгөө илэрхийлэх"},
    {text:"Хэн нэгэнд сурах, өсөхөд нь туслах",direction:"social",signal:"Бусдыг дэмжих"},
    {text:"Мэдлэг нэмэх эсвэл бодит орчныг сайжруулах",direction:"science",signal:"Судлах сонирхол"}
  ]},
  {group:"ҮНЭТ ЗҮЙЛ",q:"Ямар амжилт чамд хамгийн их урам өгөх вэ?",a:[
    {text:"Хэцүү техникийн асуудлыг бие даан шийдэх",direction:"tech",signal:"Тууштай байдал"},
    {text:"Өвөрмөц бүтээлээ бусдад хүргэх",direction:"creative",signal:"Санаачилгатай байх"},
    {text:"Багийг нэг зорилгын төлөө амжилттай удирдах",direction:"business",signal:"Манлайлах"},
    {text:"Нээлт, судалгаагаараа хүмүүст хэрэгтэй мэдлэг өгөх",direction:"science",signal:"Нийгэмд хувь нэмэр оруулах"}
  ]},
  {group:"ДАРААГИЙН АЛХАМ",q:"Мэргэжлээ судалж үзэхдээ юунаас эхлэх нь амар санагдаж байна?",a:[
    {text:"Жижиг кодын төсөл эсвэл технологийн дугуйлан",direction:"tech",signal:"Туршиж сурах"},
    {text:"Портфолио, зураг, бичлэг эсвэл бүтээл хийх",direction:"creative",signal:"Туршиж сурах"},
    {text:"Сайн дурын ажил эсвэл хүмүүстэй ажиллах туршлага",direction:"social",signal:"Бодит туршлага"},
    {text:"Шинжлэх ухааны төсөл, туршилт, олимпиад",direction:"science",signal:"Туршиж сурах"}
  ]},
  {group:"ДАРААГИЙН АЛХАМ",q:"Мэргэжил сонгохдоо юуг заавал харьцуулж үзэх вэ?",a:[
    {text:"Шаардлагатай чадвар болон ажлын ирээдүй",direction:"tech",signal:"Алсын хараа"},
    {text:"Өдөр тутмын ажил, бүтээлч эрх чөлөө",direction:"creative",signal:"Ажлын хэв маягаа мэдэх"},
    {text:"Хүмүүстэй харилцах хэмжээ, нийгмийн нөлөө",direction:"social",signal:"Үнэт зүйлээ мэдэх"},
    {text:"Суралцах зам, ажлын орчин, бодит шаардлага",direction:"engineering",signal:"Судалж шийдэх"}
  ]}
];

const careers = {
  tech:{name:"Технологи ба IT",desc:"Дижитал орчин, логик сэтгэлгээ, асуудлыг системтэй шийдэх тал руу сонирхол илэрч байна.",jobs:["Програм хангамжийн инженер","Өгөгдлийн шинжээч","Кибер аюулгүй байдлын мэргэжилтэн"],tip:"HTML, CSS, JavaScript ашиглан жижиг төсөл хийж, өөрт таалагдаж байгаа хэсгийг ажиглаарай."},
  creative:{name:"Бүтээлч урлаг ба дизайн",desc:"Санааг дүрслэх, бусдад ойлгомжтой болгох, өөрийн өнгө төрхөөр бүтээл хийх сонирхол ажиглагдлаа.",jobs:["График дизайнер","UI/UX дизайнер","Контент бүтээгч"],tip:"Өөрийн жижиг портфолио үүсгэж, нэг санааг зураг, бичвэр, эсвэл загвараар туршаарай."},
  social:{name:"Хүмүүнлэг ба нийгэм",desc:"Хүмүүсийг ойлгох, дэмжих, хамтын ажиллагаанд хувь нэмэр оруулах чиглэл чамд сонирхолтой байж магадгүй.",jobs:["Сэтгэл зүйч","Багш","Нийгмийн ажилтан"],tip:"Сайн дурын ажил эсвэл үе тэнгийнхэндээ туслах үйл ажиллагаагаар бодит туршлага аваарай."},
  science:{name:"Шинжлэх ухаан ба судалгаа",desc:"Асуулт тавих, баримт цуглуулах, учир шалтгааныг нягталж ойлгох тал руу сонирхол илэрлээ.",jobs:["Биологич","Эмч","Судлаач"],tip:"Сонирхсон сэдвээ сонгоод найдвартай эх сурвалж уншиж, жижиг судалгаа эсвэл туршилт хийгээрэй."},
  engineering:{name:"Инженерчлэл ба бүтээн байгуулалт",desc:"Бодит асуудлыг ажиглаж, шийдэл зохиож, ажил хэрэг болгох чиглэл чамд тохирч магадгүй.",jobs:["Механик инженер","Архитектор","Роботын инженер"],tip:"Загвар, Arduino, 3D дизайн зэрэг жижиг бүтээл хийж санаагаа туршаарай."},
  business:{name:"Бизнес ба менежмент",desc:"Хүмүүс, нөөц, зорилгыг уялдуулж санааг хэрэгжүүлэх сонирхол ажиглагдлаа.",jobs:["Бизнес менежер","Маркетер","Энтрепренер"],tip:"Сургуулийн жижиг арга хэмжээ эсвэл төсөл төлөвлөж, төсөв болон багийн зохион байгуулалтыг туршаарай."}
};

let currentQuestion = 0;
let answers = [];
let selectedAnswer = -1;

function startQuiz(){
  currentQuestion=0; answers=Array(questions.length).fill(-1); selectedAnswer=-1;
  document.getElementById("quizOverlay").classList.add("show");
  document.body.style.overflow="hidden";
  renderQuestion();
}
function closeQuiz(){
  document.getElementById("quizOverlay").classList.remove("show");
  document.body.style.overflow="";
}
function renderQuestion(){
  const item=questions[currentQuestion];
  const progress=((currentQuestion+1)/questions.length)*100;
  const answeredCount=answers.filter(answer=>answer!==-1).length;
  document.getElementById("quizContent").innerHTML=`
    <div class="quiz-topline"><span class="quiz-kicker">EDUMATCH <span>·</span> ӨӨРИЙГӨӨ ТАНИХ</span><button class="quiz-exit" onclick="closeQuiz()">Тестээс гарах <span>×</span></button></div>
    <div class="quiz-progress" role="progressbar" aria-label="Тестийн явц" aria-valuenow="${currentQuestion+1}" aria-valuemin="1" aria-valuemax="${questions.length}"><span style="width:${progress}%"></span></div>
    <div class="quiz-meta"><span class="quiz-section">${item.group}</span><span>${currentQuestion+1} / ${questions.length} <i>·</i> ${answeredCount} хариулсан</span></div>
    <h2>${item.q}</h2>
    <p class="quiz-sub">Өөрт хамгийн ойр санагдаж буй нэг хувилбарыг сонгоорой. Зөв, буруу хариулт байхгүй.</p>
    <div class="answers">${item.a.map((answer,index)=>`
      <button type="button" class="answer ${selectedAnswer===index?"selected":""}" aria-pressed="${selectedAnswer===index}" onclick="chooseAnswer(${index})"><span class="answer-marker">${String.fromCharCode(65+index)}</span><span>${answer.text}</span><span class="answer-check">✓</span></button>
    `).join("")}</div>
    <div class="quiz-controls">
      <button type="button" class="secondary-btn quiz-back" onclick="previousQuestion()" ${currentQuestion===0?"disabled":""}>← <span>Өмнөх</span></button>
      <span class="quiz-time">Ойролцоогоор 4–5 минут</span>
      <button type="button" class="primary-btn quiz-next" onclick="nextQuestion()" ${selectedAnswer===-1?"disabled":""}>
        ${currentQuestion===questions.length-1?"Үр дүн харах":"Үргэлжлүүлэх"} <span>→</span>
      </button>
    </div>`;
}
function chooseAnswer(index){
  selectedAnswer=index;
  answers[currentQuestion]=index;
  renderQuestion();
}
function previousQuestion(){
  if(currentQuestion===0)return;
  currentQuestion--;
  selectedAnswer=answers[currentQuestion];
  renderQuestion();
}
function nextQuestion(){
  if(selectedAnswer===-1)return;
  if(currentQuestion===questions.length-1){showResults();return;}
  currentQuestion++;
  selectedAnswer=answers[currentQuestion];
  renderQuestion();
}
function showResults(){
  const scores={tech:0,creative:0,social:0,science:0,engineering:0,business:0};
  const signals={};
  answers.forEach((answerIndex,questionIndex)=>{
    const answer=questions[questionIndex].a[answerIndex];
    scores[answer.direction]++;
    signals[answer.signal]=(signals[answer.signal]||0)+1;
  });
  const ranked=Object.entries(scores).sort((a,b)=>b[1]-a[1]);
  const top=ranked.slice(0,3);
  const maxScore=Math.max(...top.map(([,score])=>score),1);
  const leadingSignals=Object.entries(signals).sort((a,b)=>b[1]-a[1]).slice(0,3);
  const resultHTML=top.map(([key,score],index)=>`
    <article class="result-card ${index===0?"result-card-primary":""}">
      <div class="result-card-heading"><span class="result-rank">${index===0?"ГОЛ ДОХИО":`БОЛОМЖ ${String(index+1).padStart(2,"0")}`}</span><span class="result-score">${score} оноо</span></div>
      <div class="result-meter"><span style="width:${Math.round(score/maxScore*100)}%"></span></div>
      <h3>${careers[key].name}</h3>
      <p>${careers[key].desc}</p>
      <div class="result-detail"><b>Судалж үзэх мэргэжлүүд</b><span>${careers[key].jobs.join(" · ")}</span></div>
      <div class="result-detail"><b>Эхний жижиг алхам</b><span>${careers[key].tip}</span></div>
    </article>`).join("");
  const signalsHTML=leadingSignals.map(([signal])=>`<span class="signal-chip">${signal}</span>`).join("");
  document.getElementById("quizContent").innerHTML=`
    <div class="quiz-kicker">EDUMATCH <span>·</span> ТЕСТИЙН ТОЙМ</div>
    <div class="result-complete"><span>✓</span> ${questions.length} асуултад хариуллаа</div>
    <h2>Чамд ойр байж болох<br><span class="gradient-text">чиглэлүүд.</span></h2>
    <p class="quiz-sub">Энэ бол эцсийн онош биш. Хариултуудаас чинь харагдсан сонирхол, ажлын хэв маягийг цааш судлах эхлэл юм.</p>
    <div class="result-label">ХАРИУЛТАД ДАВТАГДСАН ДОХИО</div>
    <div class="signal-list">${signalsHTML}</div>
    <div class="result-label result-directions-label">СУДАЛЖ ҮЗЭХ 3 ЧИГЛЭЛ <span>Оноо нь харьцангуй дохио, тохирох хувийн магадлал биш.</span></div>
    ${resultHTML}
    <p class="result-note"><b>Сануулахад:</b> Мэргэжлийн сонголтод сонирхлоос гадна чадвар, суралцах боломж, ажлын бодит нөхцөл нөлөөлнө. Эндээс сонирхсон 1–2 чиглэлээ сонгоод мэргэжилтэнтэй ярилцаж, бодитоор туршаарай.</p>
    <div class="result-actions">
      <button class="primary-btn" onclick="saveResult('${top[0][0]}')">Тоймыг хадгалах <span>↓</span></button>
      <button class="secondary-btn" onclick="startQuiz()">Дахин бөглөх ↻</button>
    </div>`;
}
function saveResult(key){
  const directions=[...new Set(answers.map((answerIndex,index)=>questions[index].a[answerIndex].direction))];
  const data={direction:careers[key].name,otherDirections:directions.filter(direction=>direction!==key).slice(0,2).map(direction=>careers[direction].name),date:new Date().toLocaleDateString("mn-MN")};
  localStorage.setItem("edumatchResult",JSON.stringify(data));
  const button=document.querySelector(".result-actions .primary-btn");
  button.innerHTML="✓ Хадгалагдлаа";
}
function toggleMenu(){document.querySelector(".topbar nav").classList.toggle("open")}
document.getElementById("quizOverlay").addEventListener("click",function(e){if(e.target===this)closeQuiz()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeQuiz()});


// Нэмэлт хэсгүүд: чадварын үнэлгээ, хөтөлбөрийн хайлт
const programData = [
  {school:"МУИС",name:"Мэдээллийн технологи, компьютерын ухаан",field:"tech",desc:"Программ хангамж, алгоритм, мэдээллийн системийн чиглэлээр судлах жишээ хөтөлбөр.",url:"https://www.num.edu.mn/"},
  {school:"ШУТИС",name:"Программ хангамж / Мэдээллийн технологи",field:"tech",desc:"Технологи, программ хангамж болон инженерийн чиглэлээр суралцах боломжууд.",url:"https://must.edu.mn/"},
  {school:"МУИС",name:"Бизнесийн удирдлага",field:"business",desc:"Бизнес, менежмент, байгууллагын үйл ажиллагааны чиглэлийн жишээ.",url:"https://www.num.edu.mn/"},
  {school:"ШУТИС",name:"Барилгын инженерчлэл",field:"engineering",desc:"Барилга, бүтээн байгуулалт, инженерийн тооцооллын чиглэл.",url:"https://must.edu.mn/"},
  {school:"АШУҮИС",name:"Анагаах ухаан",field:"health",desc:"Эрүүл мэнд, хүний бие, эмнэлзүйн суурь мэдлэгийн чиглэл.",url:"https://mnums.edu.mn/"},
  {school:"СУИС",name:"Дизайн, дүрслэх урлаг",field:"creative",desc:"Дизайн, дүрслэх урлаг, бүтээлч үйлдвэрлэлийн чиглэлийн жишээ.",url:"https://www.msuac.edu.mn/"}
];
function showResource(name,button){
  document.querySelectorAll(".resource-tab").forEach(tab=>tab.classList.remove("active"));
  document.querySelectorAll(".resource-panel").forEach(panel=>panel.classList.remove("active"));
  button.classList.add("active");
  document.getElementById("panel-"+name).classList.add("active");
}
function updateSkill(key){
  const ids={logic:"skillLogic",creative:"skillCreative",communication:"skillCommunication",analysis:"skillAnalysis",leadership:"skillLeadership"};
  const labels={logic:"logicVal",creative:"creativeVal",communication:"communicationVal",analysis:"analysisVal",leadership:"leadershipVal"};
  document.getElementById(labels[key]).textContent=document.getElementById(ids[key]).value+"/5";
}
function evaluateSkills(){
  const values={
    "Логик сэтгэлгээ":Number(document.getElementById("skillLogic").value),
    "Бүтээлч сэтгэлгээ":Number(document.getElementById("skillCreative").value),
    "Харилцаа, багаар ажиллах":Number(document.getElementById("skillCommunication").value),
    "Судалгаа, дүн шинжилгээ":Number(document.getElementById("skillAnalysis").value),
    "Манлайлах, зохион байгуулах":Number(document.getElementById("skillLeadership").value)
  };
  const sorted=Object.entries(values).sort((a,b)=>b[1]-a[1]);
  const high=sorted.slice(0,2);
  document.getElementById("skillResult").innerHTML=`<b style="color:#d7d0ff">Чиний өндөр үнэлгээтэй чадвар:</b> ${high.map(x=>x[0]+" ("+x[1]+"/5)").join(" · ")}. Эдгээр чадвараа төсөл, дугуйлан, дадлагаар хөгжүүлээрэй.`;
  localStorage.setItem("edumatchSkills",JSON.stringify(values));
}
function renderPrograms(list){
  const grid=document.getElementById("programGrid");
  if(!list.length){grid.innerHTML='<div class="no-results">Тохирох хөтөлбөр олдсонгүй. Өөр түлхүүр үг хайгаарай.</div>';return;}
  grid.innerHTML=list.map(p=>`<article class="program-card"><span class="program-tag">${p.school} · ${p.field.toUpperCase()}</span><h4>${p.name}</h4><p>${p.desc}</p><small>Жишээ чиглэл · Элсэлтийн мэдээллийг албан ёсны сайтаас шалгана уу.</small><a href="${p.url}" target="_blank" rel="noopener noreferrer">Сургуулийн сайт ↗</a></article>`).join("");
}
function filterPrograms(){
  const term=document.getElementById("programSearch").value.toLowerCase().trim();
  const field=document.getElementById("programField").value;
  const filtered=programData.filter(p=>(field==="all"||p.field===field)&&(`${p.school} ${p.name} ${p.desc}`).toLowerCase().includes(term));
  renderPrograms(filtered);
}
renderPrograms(programData);

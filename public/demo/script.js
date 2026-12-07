// EduMatch-ийн асуулт, хариулт болон мэргэжлийн онооны систем
const questions = [
  {q:"Чөлөөт цагаараа юу хийх хамгийн дуртай вэ?",a:[
    ["Компьютер дээр юм туршиж, шинэ зүйл бүтээх","tech"],
    ["Зураг зурах, дизайн хийх, хөгжим бүтээх","creative"],
    ["Хүмүүст туслах, ярилцах","social"],
    ["Байгаль, амьтан, хүний биеийг судлах","science"]
  ]},
  {q:"Сургууль дээр ямар даалгавар чамд илүү сонирхолтой вэ?",a:[
    ["Математик, логик бодлого бодох","tech"],
    ["Постер, видео, бүтээл хийх","creative"],
    ["Багаар ажиллаж, санаагаа танилцуулах","business"],
    ["Туршилт хийж, учрыг нь олох","science"]
  ]},
  {q:"Чи ямар асуудлыг шийдэх дуртай вэ?",a:[
    ["Технологийн алдаа, төвөгтэй асуудал","tech"],
    ["Хүмүүст ойлгомжтой, гоё зүйл бүтээх","creative"],
    ["Хэн нэгний асуудлыг сонсож туслах","social"],
    ["Бодит зүйл зохион бүтээж, сайжруулах","engineering"]
  ]},
  {q:"Ирээдүйн ажлын орчноо төсөөлбөл?",a:[
    ["Компьютер, технологитой орчин","tech"],
    ["Урлан, студи эсвэл бүтээлч орчин","creative"],
    ["Хүмүүстэй байнга харилцдаг орчин","social"],
    ["Лаборатори, үйлдвэр эсвэл судалгааны орчин","science"]
  ]},
  {q:"Чиний хамгийн хүчтэй тал аль нь вэ?",a:[
    ["Логик сэтгэлгээ, асуудал шийдэх","tech"],
    ["Төсөөлөл, шинэ санаа гаргах","creative"],
    ["Харилцаа, бусдыг ойлгох","social"],
    ["Ажиглах, дүн шинжилгээ хийх","science"]
  ]},
  {q:"Ямар үр дүн гаргавал чи хамгийн их бахархах вэ?",a:[
    ["Олон хүний ашиглах апп эсвэл систем бүтээх","tech"],
    ["Хүмүүст нөлөөлөх бүтээл хийх","creative"],
    ["Хэн нэгний амьдралд эерэг өөрчлөлт оруулах","social"],
    ["Шинэ нээлт эсвэл бодит шийдэл гаргах","engineering"]
  ]},
  {q:"Чи юуг илүү их сурахыг хүсдэг вэ?",a:[
    ["Программчлал, хиймэл оюун ухаан","tech"],
    ["Урлаг, дизайн, медиа","creative"],
    ["Сэтгэл судлал, боловсрол","social"],
    ["Биологи, физик, инженерчлэл","science"]
  ]},
  {q:"Багаар ажиллах үед чи ихэвчлэн ямар үүрэгтэй байдаг вэ?",a:[
    ["Шийдэл, төлөвлөгөө гаргадаг","tech"],
    ["Шинэ санаа, дүр төрх гаргадаг","creative"],
    ["Бусдыг нэгтгэж, зохицуулдаг","business"],
    ["Нарийн шалгаж, туршиж үздэг","science"]
  ]}
];

const careers = {
  tech:{name:"Технологи ба IT",desc:"Чи логик сэтгэлгээ, технологи, асуудал шийдэхэд сонирхолтой байж магадгүй.",jobs:["Програм хангамжийн инженер","Өгөгдлийн шинжээч","Кибер аюулгүй байдлын мэргэжилтэн"],tip:"HTML, CSS, JavaScript зэрэг хэлээр жижиг төсөл хийж эхлээрэй."},
  creative:{name:"Бүтээлч урлаг ба дизайн",desc:"Чамд санаагаа дүрслэх, шинэ зүйл бүтээх, өөрийн өнгө төрхийг гаргах сонирхол байж магадгүй.",jobs:["График дизайнер","UI/UX дизайнер","Контент бүтээгч"],tip:"Өөрийн бүтээлийн жижиг portfolio үүсгэж, туршиж үзээрэй."},
  social:{name:"Хүмүүнлэг ба нийгэм",desc:"Хүмүүстэй харилцах, ойлгох, бусдад туслах чиглэл чамд тохирч магадгүй.",jobs:["Сэтгэл зүйч","Багш","Нийгмийн ажилтан"],tip:"Сайн дурын ажилд оролцож, хүмүүстэй ажиллах туршлага аваарай."},
  science:{name:"Шинжлэх ухаан ба судалгаа",desc:"Чи аливааг ажиглах, учир шалтгааныг олох, судалж мэдэх дуртай байж магадгүй.",jobs:["Биологич","Эмч","Судлаач"],tip:"Шинжлэх ухааны жижиг туршилт хийж, сонирхсон сэдвээ гүнзгий судлаарай."},
  engineering:{name:"Инженерчлэл ба бүтээн байгуулалт",desc:"Бодит асуудлыг шийдэх, юм зохион бүтээх чиглэл чамд сонирхолтой байж магадгүй.",jobs:["Механик инженер","Архитектор","Роботын инженер"],tip:"LEGO, Arduino эсвэл 3D загварчлалын жижиг төсөл туршаарай."},
  business:{name:"Бизнес ба менежмент",desc:"Чи санаа зохион байгуулах, багаар ажиллах, шийдвэр гаргахдаа сонирхолтой байж магадгүй.",jobs:["Бизнес менежер","Маркетер","Энтрепренер"],tip:"Жижиг бизнесийн санаа гаргаж, төсөв болон төлөвлөгөө боловсруулаарай."}
};

let currentQuestion = 0;
let answers = [];
let selectedAnswer = null;

function startQuiz(){
  currentQuestion=0; answers=[]; selectedAnswer=null;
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
  const progress=((currentQuestion)/questions.length)*100;
  document.getElementById("quizContent").innerHTML=`
    <div class="quiz-kicker">EDUMATCH · ӨӨРИЙГӨӨ ТАНИХ ТЕСТ</div>
    <div class="quiz-progress"><span style="width:${progress}%"></span></div>
    <div class="quiz-kicker">АСУУЛТ ${currentQuestion+1} / ${questions.length}</div>
    <h2>${item.q}</h2>
    <p class="quiz-sub">Өөрт хамгийн ойр санагдаж байгаа нэг хариултыг сонгоорой.</p>
    <div class="answers">${item.a.map((answer,index)=>`
      <button class="answer ${selectedAnswer===index?"selected":""}" onclick="chooseAnswer(${index})">${answer[0]}</button>
    `).join("")}</div>
    <button class="primary-btn quiz-next" onclick="nextQuestion()" ${selectedAnswer===null?"disabled":""} style="${selectedAnswer===null?"opacity:.4;cursor:not-allowed":""}">
      ${currentQuestion===questions.length-1?"Үр дүнгээ харах":"Дараагийн асуулт"} <span>→</span>
    </button>`;
}
function chooseAnswer(index){
  selectedAnswer=index;
  renderQuestion();
}
function nextQuestion(){
  if(selectedAnswer===null)return;
  answers.push(questions[currentQuestion].a[selectedAnswer][1]);
  currentQuestion++;
  selectedAnswer=null;
  if(currentQuestion<questions.length)renderQuestion();
  else showResults();
}
function showResults(){
  const scores={tech:0,creative:0,social:0,science:0,engineering:0,business:0};
  answers.forEach(key=>scores[key]++);
  const ranked=Object.entries(scores).sort((a,b)=>b[1]-a[1]);
  const top=ranked.slice(0,3);
  const main=careers[top[0][0]];
  const total=answers.length;
  const resultHTML=top.map(([key,score],index)=>`
    <div class="result-card">
      <div class="result-percent">#${index+1} · ${Math.round(score/total*100)}% ТААРЦ</div>
      <h3>${careers[key].name}</h3>
      <p>${careers[key].desc}</p>
      <p style="margin-top:9px;color:#d5d2e2">Боломжит мэргэжил: ${careers[key].jobs.join(" · ")}</p>
    </div>`).join("");
  document.getElementById("quizContent").innerHTML=`
    <div class="quiz-kicker">ТЕСТ ДУУСЛАА · YOUR RESULTS</div>
    <h2>Чиний боломжит<br><span class="gradient-text">чиглэлүүд ✨</span></h2>
    <p class="quiz-sub">Хариултуудад чинь үндэслэн дараах чиглэлүүдийг санал болгож байна.</p>
    <div class="result-label">ЧАМД ИЛҮҮ ОЙР 3 ЧИГЛЭЛ</div>
    ${resultHTML}
    <p class="result-note"><b>Сануулахад:</b> Энэ тест нь мэргэжлийг эцэслэн тогтоохгүй. Үр дүнг өөрийгөө таних эхлэл болгон ашиглаарай. Сонирхол, чадвар цаг хугацааны явцад өөрчлөгдөж болно.</p>
    <div class="result-actions">
      <button class="primary-btn" onclick="saveResult('${top[0][0]}')">Үр дүнгээ хадгалах</button>
      <button class="secondary-btn" onclick="startQuiz()">Дахин бөглөх ↻</button>
    </div>`;
}
function saveResult(key){
  const data={direction:careers[key].name,date:new Date().toLocaleDateString("mn-MN")};
  localStorage.setItem("edumatchResult",JSON.stringify(data));
  const button=document.querySelector(".result-actions .primary-btn");
  button.textContent="✓ Хадгалагдлаа";
  button.style.background="linear-gradient(110deg,#267d68,#3aa98b)";
}
function toggleMenu(){document.querySelector(".topbar nav").classList.toggle("open")}
document.getElementById("quizOverlay").addEventListener("click",function(e){if(e.target===this)closeQuiz()});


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

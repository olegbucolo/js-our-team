const teamMembers = [
  {
    name: "Marco Bianchi",
    role: "Designer",
    email: "marcobianchi@team.com",
    img: "img/male1.png"
  },
  {
    name: "Laura Rossi",
    role: "Front-end Developer",
    email: "laurarossi@team.com",
    img: "img/female1.png"
  },
  {
    name: "Giorgio Verdi",
    role: "Back-end Developer",
    email: "giorgioverdi@team.com",
    img: "img/male2.png"
  },
  {
    name: "Marta Ipsum",
    role: "SEO Specialist",
    email: "martarossi@team.com",
    img: "img/female2.png"
  },
  {
    name: "Roberto Lorem",
    role: "SEO Specialist",
    email: "robertolorem@team.com",
    img: "img/male3.png"
  },
  {
    name: "Daniela Amet",
    role: "Analyst",
    email: "danielaamet@team.com",
    img: "img/female3.png"
  }
];

const cardsContainer = document.querySelector('.cards__container');
let memberCards = '';

for (let member in teamMembers) {
  // console.log('mem', teamMembers[member])
  let {name, role, email, img} = teamMembers[member]
  console.log(name)
  memberCards += `
  <div class="card">
    <div class="left">
        <img src="./${img}" alt="">
    </div>
    <div class="right">
        <h3>${name}</h3>
        <p>${role}</p>
        <p class="email__field">${email}</p>
    </div>
  </div>
  `
}

cardsContainer.innerHTML = memberCards;
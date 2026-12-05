console.log('Hi Prisma🌈🔦')

const cards = [];
const notebooks = [];


function loadAll() {

    if (localStorage.getItem('notebooks') === null) {
        localStorage.setItem('notebooks', JSON.stringify([]));
    }

    if (localStorage.getItem('cards') === null) {
        localStorage.setItem('cards', JSON.stringify([]));
    }

    cards.length = 0;
    notebooks.length = 0;

    cards.push(...JSON.parse(localStorage.getItem('cards')));
    notebooks.push(...JSON.parse(localStorage.getItem('notebooks')));
    
    if (notebooks.length === 0) {
        notebooks.push({title: 'Default', cardsPerDay: 5});
    } 
}

function saveAll() {
    localStorage.setItem('cards', JSON.stringify(cards));
    localStorage.setItem('notebooks', JSON.stringify(notebooks));
}

loadAll()







// const card = {
//     id: 123,
//     notebook: 'Default',
//     question: 'Who painted the Mona Lisa?',
//     answer: 'Leonardo da Vinci',
//     attachments: [],
//     createdOn: '2007-11-26',
//     step: 'new',
//     lastReview: null,
//     startedOn: null,
//     isGraduated: false
// };


// const notebook = {
//     title: 'Default',
//     cardsPerDay: 5,
// };


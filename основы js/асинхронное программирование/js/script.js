let allCountries = [];
let currentPage = 1;
const itemsPerPage = 10;

const listContainer = document.getElementById('countries-list');
const detailsContent = document.getElementById('details-content');
const btnLoad = document.getElementById('load-btn');
const btnNext = document.getElementById('next-btn');
const btnPrev = document.getElementById('prev-btn');

btnLoad.addEventListener('click', async () => {
    const response = await fetch('data/countries.json');
    allCountries = await response.json();
    renderPage(1);
});

function renderPage(page) {
    currentPage = page;
    listContainer.innerHTML = '';
    
    const start = (page - 1) * itemsPerPage;
    const items = allCountries.slice(start, start + itemsPerPage);

    items.forEach(country => {
        const div = document.createElement('div');
        div.className = 'country-item';
        
        const side = country.car?.side === 'left' ? 'левостороннее' : 'правостороннее';
        
        div.innerHTML = `
            <img src="${country.flag.png}" width="20"> 
            <span class="c-name">${country.name.common}</span> 
            (${side})`;

        div.querySelector('.c-name').onclick = (e) => {
            e.stopPropagation();
            document.querySelectorAll('.country-item').forEach(el => el.classList.remove('active'));
            div.classList.add('active');
            
            showDetails(country);
        };

        listContainer.appendChild(div);
    });

    btnPrev.disabled = currentPage === 1;
    btnNext.disabled = currentPage * itemsPerPage >= allCountries.length;
}

function showDetails(country) {
    const langs = Object.values(country.languages || {}).join(', ');
    detailsContent.innerHTML = `
        <p><strong>Языки:</strong> ${langs}</p>
        <p><strong>Регион:</strong> ${country.region}</p>`;
}

btnNext.onclick = () => renderPage(currentPage + 1);
btnPrev.onclick = () => renderPage(currentPage - 1);

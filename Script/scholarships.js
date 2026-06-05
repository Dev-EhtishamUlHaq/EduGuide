// Scholarship Search, Filter & Modal Script
const searchInput = document.getElementById('searchInput');
const filterNational = document.getElementById('filterNational');
const filterInternational = document.getElementById('filterInternational');
const list = document.getElementById('list');
const items = Array.from(document.querySelectorAll('.sch-item'));
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');
const modalBackdrop = document.getElementById('modalBackdrop');

function matchesFilters(item, text){
    const type = item.dataset.type || '';
    const showNational = filterNational.checked;
    const showInternational = filterInternational.checked;
    if(type === 'national' && !showNational) return false;
    if(type === 'international' && !showInternational) return false;

    if(!text) return true;
    const hay = (item.innerText || '').toLowerCase();
    return hay.indexOf(text) !== -1;
}

function refresh(){
    const q = (searchInput.value || '').trim().toLowerCase();
    items.forEach(it => {
        if(matchesFilters(it, q)) it.style.display = '';
        else it.style.display = 'none';
    });
}

searchInput.addEventListener('input', refresh);
filterNational.addEventListener('change', refresh);
filterInternational.addEventListener('change', refresh);

// Open modal when clicking an item
items.forEach(it => {
    it.addEventListener('click', ()=>{
        const details = it.querySelector('.sch-details');
        if(!details) return;
        modalContent.innerHTML = details.innerHTML;
        modal.classList.add('open');
        modal.setAttribute('aria-hidden','false');
    });
});

function closeModal(){
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && modal.classList.contains('open')) closeModal();
});

// Initial load
refresh();

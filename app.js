(function(){
  var chips = document.querySelectorAll('.chip');
  var items = document.querySelectorAll('li[data-cat]');
  function apply(cat){
    items.forEach(function(li){ li.hidden = !((cat === '*') || (li.getAttribute('data-cat') === cat)); });
    document.querySelectorAll('section.month').forEach(function(s){
      s.hidden = s.querySelectorAll('li[data-cat]:not([hidden])').length === 0;
    });
    document.body.classList.toggle('filtered', cat !== '*');
  }
  chips.forEach(function(c){
    c.addEventListener('click', function(){
      chips.forEach(function(x){ x.setAttribute('aria-pressed', String(x === c)); });
      apply(c.getAttribute('data-cat'));
    });
  });
})();

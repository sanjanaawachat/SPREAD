let spread = document.getElementById('spread');

let spredtext = [...spread.innerText];

let spreadall = spredtext.map(t => `<span>${t}</span>`);

spread.innerHTML = spreadall.join('');
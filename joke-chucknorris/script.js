const xhr = new XMLHttpRequest();
// const API = '/movies.json';
// const API2 = '/series.json';

// console.log(API.at(-1));

// xhr.open('Get', 'https://api.github.com/users/nanden-infinity/repos');
xhr.open('Get', 'https://api.github.com/users/bradtraversy/repos');

// xhr.open('Get', API2);
// A minha Versao
// xhr.addEventListener('load', async function () {
// 	if (this.status === 200 && this.readyState === 4) {
// 		const data = await fetch(API);
// 		const responseText = await data.json();
// 		responseText.forEach(({ title, year }) => {
// 			const html = `<li>
//                   <h2>${title}</h2>
//                   <p>${year}</p>
//                   </li>`;

// 			document.querySelector('#results').insertAdjacentHTML('beforeend', html);
// 		});
// 	}
// });
const btnLoad = document.querySelector('button');
function creteJoke(text = null, fc) {
	const result = document.querySelector('.container');
	document.querySelector('h2').innerText = 'Loading...';
	setTimeout(fc, 1000, result);
}
const conteudoFinal = document.createElement('div');
function getJokes() {
	conteudoFinal.classList.add('conteudoFinal');
	conteudoFinal.innerHTML = '';
	xhr.open('Get', 'https://api.chucknorris.io/jokes/random');
	xhr.addEventListener('readystatechange', function () {
		if (this.readyState === 4 && this.status === 200) {
			const data = JSON.parse(this.responseText);
			const { value, icon_url } = data;
			const html = `<div class="box-img">
		<img src="${icon_url}" alt="Chuck Norris">
		</div>
		<div class="results">${value}</div>
		`;
			conteudoFinal.innerHTML = '';
			creteJoke(null, function (container) {
				document.querySelector('h2').innerText = '';
				conteudoFinal.innerHTML = html;
				container.insertBefore(conteudoFinal, container.lastElementChild);
			});
		} else {
			creteJoke('Request failed', function (container) {
				document.querySelector('h2').innerText = '';
				conteudoFinal.innerHTML = `<p> Ops... Something went wrong</p>`;
				container.insertBefore(conteudoFinal, container.lastElementChild);
			});
		}

		// result. = `<div class="box-img">
		//       <img src="${icon_url}" alt="Chuck Norris">
		//     </div>
		//     <div class="results">${value}</div>`;
		// responseText.forEach(repo => {
		// 	const html = `<li>

		//               <p>${repo.description}</p>

		//               </li>`;
		// 	const result = document.querySelector('.results');
		// 	result.lastElementChild.outerHTML += html;
		// });
	});
		xhr.send();
}
btnLoad.addEventListener('click', getJokes) 
document.addEventListener('DOMContentLoaded', getJokes);


'use strict'

import funcionarios from "./funcionarios.json" with { type: "json" }

const criarCard = function(funcionario){
    const card = document.createElement('div')
    card.className = 'card'
    card.classList.add('card')

    const foto = document.createElement('img')
    foto.src = `./img/${funcionario.imagem}`
    foto.alt = `Foto de ${funcionario.nome}`

    const nome = document.createElement('h3')
    nome.textContent = funcionario.nome

    const cargo = document.createElement('span')
    cargo.textContent = funcionario.cargo

    card.append(foto, nome, cargo)

    return card

}


const cards = funcionarios.map(criarCard)


document.getElementById('container').replaceChildren(...cards)
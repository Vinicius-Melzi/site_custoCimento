

function calcularCustoTotal(volumeTotal){
    let preco = 4.0

    return volumeTotal * preco
}


function calcularRet(comprimento, largura, altura){
    return comprimento * largura * altura
}

function calcularVolumeSilo(vCil, vCone){
    return vCil + vCone
}

function calcularVolumeCon(raio, altura){
    const PI = 3.1415927
    return (1 / 3) * PI * (raio * raio) * altura
}


function calcularVolumeCil(raio, altura){
    const PI = 3.1415927
    return PI * (raio * raio) * altura
}

let resposta = document.getElementById('resposta')

function principal(){
    let tipo = document.getElementById('tipo').value
    let comprimento = Number(document.getElementById('comprimento').value)
    let largura = Number(document.getElementById('largura').value)
    let alturaRet = Number(document.getElementById('alturaRet').value)


    let alturaCone = Number(document.getElementById('alturaCone').value)
    let alturaCil = Number(document.getElementById('alturaCil').value)
    let raio = Number(document.getElementById('raio').value)
    
    resposta.innerHTML = ``
    
    if(tipo === 'retangular'){
        let volumeRetangular = calcularRet(comprimento, largura, alturaRet)
        let custo = calcularCustoTotal(volumeRetangular)
        console.log(`O custo Total do cimento para o volume ${volumeRetangular.toFixed(2)} é de R$ ${custo.toFixed(2)}`)
        resposta.innerHTML += `O custo Total do cimento para o volume ${volumeRetangular.toFixed(2)} é de R$ ${custo.toFixed(2)} <br>`
    }else if(tipo === 'silo'){
        let vCil = calcularVolumeCil(raio, alturaCil)
        let vCone = calcularVolumeCon(raio, alturaCone)
        let volSilo = calcularVolumeSilo(vCil, vCone)
        let custo = calcularCustoTotal(volSilo)
        console.log(`O custo Total do cimento para o volume ${volSilo.toFixed(2)} é de R$ ${custo.toFixed(2)}`)
        resposta.innerHTML += `O custo Total do cimento para o volume ${volSilo.toFixed(2)} é de R$ ${custo.toFixed(2)} <br>`
    }else{
        console.log(`O tipo do volume selecionado não existe! Tente novamente!`)
        resposta.innerHTML += `O tipo do volume selecionado não existe! Tente novamente!`
    }



}

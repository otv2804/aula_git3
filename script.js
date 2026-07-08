
    console.log(imc)

   

    function calcularIMC(){
        let altura = document.getElementById("altura").value
        let peso = document.getElementById("peso").value

        altura = parseInt(altura)
        peso = parseInt(peso)
        altura /= 100
        let imc = peso / (altura * altura)

        document.getElementById("resultado-imc").textContent += imc.toFixed(2);
        

         if(imc < 18.5){
            document.getElementById("Classificação-imc").textContent += "abaixo do peso normal"
        }
        else if(imc >= 18.5 && imc < 24.9){
            document.getElementById("Classificação-imc").textContent +="peso normal"
        }
        else if(imc >= 24.9 && imc < 29.9){
            document.getElementById("Classificação-imc").textContent +="excesso de peso"
        }
        else if(imc >= 29.9 && imc < 34.9){
            document.getElementById("Classificação-imc").textContent += "obesidade classe 1"
        }
        else if(imc >= 34.9 && imc <+ 39.9){
            document.getElementById("Classificação-imc").textContent += "obesidade classe 2"
        }
        else if(imc >= 40){
            document.getElementById("Classificação-imc").textContent += "obesidade classe 3"
        }
    }
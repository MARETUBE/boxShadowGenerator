const boxTag = document.querySelector(".box")
const verTag = document.querySelector(".shift-right")
const horTag = document.querySelector(".shift-down")
const spreadTag = document.querySelector(".spread")
const blurTag = document.querySelector(".blur")
const boxShadowTag = document.querySelector(".box-shadow")
const colorTag = document.querySelector(".color")
const sampleTag = document.querySelector('.box-shadow-sample')
const insetTag = document.querySelector('.inset')


let insetStr = "";
// boxShadowTag.addEventListener('input', () => {
//     // console.log(verTag.value);
//     boxTag.style.boxShadow = `${verTag.value}px ${horTag.value}px ${spreadTag.value}px ${blurTag.value}px`;
// })

function boxShadowGenerator(){
    if(insetTag.checked){
        insetStr = "inset";
        console.log("yes");
    }
    else{
        insetStr = "";
    }

    boxTag.style.boxShadow = `${colorTag.value} ${verTag.value}px ${horTag.value}px ${spreadTag.value}px ${blurTag.value}px ${insetStr}`;
    sampleTag.innerText = `box-shadow: ${colorTag.value} ${verTag.value}px ${horTag.value}px ${spreadTag.value}px ${blurTag.value}px`;
    sampleTag.style.borderColor = colorTag.value;
}

verTag.addEventListener('input', boxShadowGenerator)
horTag.addEventListener('input', boxShadowGenerator)
spreadTag.addEventListener('input', boxShadowGenerator)
blurTag.addEventListener('input', boxShadowGenerator)
colorTag.addEventListener('input',boxShadowGenerator)
insetTag.addEventListener('input', boxShadowGenerator)

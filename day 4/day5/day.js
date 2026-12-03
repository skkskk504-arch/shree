let income=document.getElementById('si')
console.log('found else:',income)
let sliderOutput=document.getElementById('si-output')
income.addEventListener('input',()=>{
    sliderOutput.textContent=income.value
})

let input = document.querySelector('input')
let btns = document.querySelectorAll('button')
let str =''
let arr = Array.from(btns)
arr.forEach((btn)=>{
    btn.addEventListener("click",(dets)=>{
        if(dets.target.innerHTML === '='){
            str = eval(str)
            input.value = str
            str = ''
        }else if(dets.target.innerHTML === 'AC'){
            str = ''
            input.value = str
        }else if(dets.target.innerHTML === 'DEL'){
            str = str.substring(0,str.length - 1)
            input.value = str
        }
        else{
            str  += dets.target.innerHTML
            input.value = str
        }
    })
})
 
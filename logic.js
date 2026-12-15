const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";        

let dropDowns = document.querySelectorAll('#dropdown select');              

for (let select of dropDowns) {                                                
    for (currCode in countryList) {                                             
        let newOptions = document.createElement('option');                      
        newOptions.innerText = countryList[currCode];
        newOptions.value = currCode;

        if (select.name === 'from' && currCode === 'USD') {                    
            newOptions.selected = 'selected'
        } else if (select.name === 'to' && currCode === 'INR') {
            newOptions.selected = 'selected'
        }

        select.append(newOptions);                                             
    };

    select.addEventListener('change', (evt) => {                                
        flag(evt.target);                                                      
    });
};

let flag = (element) => {                                                      
    currCode = element.value;                                                  
    let countryCode = countryCodes[currCode];                                   
    let newSrc = `https://flagsapi.com/${countryCode}/shiny/64.png`             

    let img = element.parentElement.querySelector('img');                       
    img.src = newSrc;
};


let fCurr = document.querySelector('#from select');                             
let tCurr = document.querySelector('#to select');                               
let msg = document.querySelector('#msg');

const currencyConvert = async () => {                                          
    let amount = document.querySelector('#amount input');
    let amtVal = amount.value;
    if (amtVal === ' ' || amtVal < 1) {                                         
        amtVal = 1;
        amount.value = '1';
    };

    let url = `${BASE_URL}/${fCurr.value.toLowerCase()}.json`;                 
    let responce = await fetch(url);                                            
    let data = await responce.json();                                           
    let rate = data[fCurr.value.toLowerCase()][tCurr.value.toLowerCase()];      
    console.log(rate);

    let finalRate = (amtVal * rate).toFixed(2);                                 
    msg.innerText = `${amtVal} ${fCurr.value} = ${finalRate} ${tCurr.value}`;   
};


let sendBtn = document.querySelector('form button');                           
sendBtn.addEventListener('click', (evt) => {
    evt.preventDefault();                                              
    currencyConvert();                                                   
});


let swapField = document.querySelector('#dropdown i');                       
swapField.addEventListener('click', () => {
    const temp = fCurr.value;                                                  
    fCurr.value = tCurr.value;                                              
    tCurr.value = temp;                                                        
                                                                             
    flag(fCurr);                                                             
    flag(tCurr);

    currencyConvert();                                                      
});


window.addEventListener('load', () => {                                       
    currencyConvert();
});






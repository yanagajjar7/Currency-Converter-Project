const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";         // currency exchange karvana data ni api

let dropDowns = document.querySelectorAll('#dropdown select');              

for (let select of dropDowns) {                                                 //dropdown ma 2 select hata to aetla mate ae 2ey select ne use karva
    for (currCode in countryList) {                                             // biji js file ma countryList object 6 jema details 6, teni darek key ne access kari 6
        let newOptions = document.createElement('option');                      // html ma option new element banayo 6 jema aa list ni values dekhase
        newOptions.innerText = countryList[currCode];
        newOptions.value = currCode;

        if (select.name === 'from' && currCode === 'USD') {                     // bey dropdown ma pehla by default kai country selected hase tena mate
            newOptions.selected = 'selected'
        } else if (select.name === 'to' && currCode === 'INR') {
            newOptions.selected = 'selected'
        }

        select.append(newOptions);                                              // html ke kisi element me naya element add karne ke liye, yaha par ham dropdown me naya option element add kar rahe hai isliye
    };

    select.addEventListener('change', (evt) => {                                // dropdown ma koi country choose karisu tyare flag change thava joiae, evt ek bydefault addEventListner ni ek method hoy 6 jema task thai sake
        flag(evt.target);                                                       // flag function hai jo niche banaya hai,   .target : jo element select hoga uske upr ye flag function chalna chaiye
    });
};

let flag = (element) => {                                                       // element  mtlb upar je evt.target ma je select thase ae 
    currCode = element.value;                                                   // store thayu 6 aeni value niklse, mtlb india hoy to 'INR' value thay
    let countryCode = countryCodes[currCode];                                   // biji js file ma countryCodes name no second object banayo 6 tema currency ane teni same teni country na shortform 6
    let newSrc = `https://flagsapi.com/${countryCode}/shiny/64.png`             // api 6 jyathi flag ni img malse, ${countryCode} aetla mate lakhyu 6 kem ke bau badhi country 6 dropdown ma, to aemathi select kareli country ni value par parthi flag ni image malse

    let img = element.parentElement.querySelector('img');                       // img ne access kari 6 ane niche teni navi link aapi 6
    img.src = newSrc;
};


let fCurr = document.querySelector('#from select');                             // from id mathi select element access karyu 6 
let tCurr = document.querySelector('#to select');                               // to id mathi select element access karyu 6
let msg = document.querySelector('#msg');

const currencyConvert = async () => {                                           // async function banayo 6 jema pehla input field ne access kari 6 ane teni value ne var ma store karai 6                   
    let amount = document.querySelector('#amount input');
    let amtVal = amount.value;
    if (amtVal === ' ' || amtVal < 1) {                                         // field empty 6 ke koi negetive value hoy to 1 thai javi joiae value teno code 6
        amtVal = 1;
        amount.value = '1';
    };

    let url = `${BASE_URL}/${fCurr.value.toLowerCase()}.json`;                  // upar je base_url 6, tene ahi access kari 6 ane ae url ni pachhal je vastu add karvani hoy te vastu add kari 6, .. ae api ni link half 6 jema from ni currency ni value add thase ane pachhal .json lagse,    ... lowercase no use karyo 6 bcz api ma lowercase hoy text no
    let responce = await fetch(url);                                            // ahi je api bani aene fetch kari 6 await use kari ne
    let data = await responce.json();                                           // malela response ne json thi convert karyo
    let rate = data[fCurr.value.toLowerCase()][tCurr.value.toLowerCase()];      // je data malyo temathi from currency ane to currency ni value ne show karai rate name na var ma
    console.log(rate);

    let finalRate = (amtVal * rate).toFixed(2);                                 // currency ne convert karvano formula,  .toFixed(2) : ans ma . pachhi 2 j value malse  
    msg.innerText = `${amtVal} ${fCurr.value} = ${finalRate} ${tCurr.value}`;   // msg print karayo 6,  amtVal: input feild ma je amount aavse teni value,   fCurr.value : from vali dropdown ma select kareli currency ni value,   finalRate : convert thayeli value,  tCurr.value : to vali dropdown ma select kareli currency ni value
};


let sendBtn = document.querySelector('form button');                            // btn ne access karyu 6 ane tema addEventListener event call karayi 6 ane evt use karyo 6
sendBtn.addEventListener('click', (evt) => {
    evt.preventDefault();                                                       // preventDefault() us default action ko rokta hai. Matlab hum nahi chahte ki button click karne par page reload ho.
    currencyConvert();                                                          // currencyConvert function call karayo 6, je upar banayelo 6
});


let swapField = document.querySelector('#dropdown i');                          // swap nu je icon 6 aene click karta bey dropdown ma select thayeli currency ne swap kari dese
swapField.addEventListener('click', () => {
    const temp = fCurr.value;                                                   // ahi pehla temp var ma first field ni value store thase....
    fCurr.value = tCurr.value;                                                  // pachhi first feild ni value ane second field ni value equal thase
    tCurr.value = temp;                                                         // pachhi second field ni value ane temp ni value exchange thase
                                                                                // aanu logic aem 6 ke pehla ek new var banaine aema first field ni value store karavni (aetle k first field ni value store thai gai) ane pachhi first fiels ma second field ni value store karavni (aetle k first ma second ni value store thai gai ane first ma je pehla value hati ae remove thai gai), ane pachhi ae second field ma temp ni value store karavani (aetke k second field ma temp ni value store karavani, ane second ni pehla ni value remove thai jase), 
    flag(fCurr);                                                                // bey flag ne upadate karya
    flag(tCurr);

    currencyConvert();                                                          // swap karta currency pn convert thai javi joiae teno function
});


window.addEventListener('load', () => {                                         // aama window ne reload karta ke pehli vaar website kholta direct 1 usd nu inr ma convert thayelu aavu joiae
    currencyConvert();
});








//----------------------------------------------------------------------------------------------------------------------------------------------







// const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

// let dropDowns = document.querySelectorAll('#dropdown select');

// for (let select of dropDowns) {
//     for (currCode in countryList) {
//         let newOptions = document.createElement('option');
//         newOptions.innerText = countryList[currCode];
//         newOptions.value = currCode;

//         if (select.name === 'from' && currCode === 'USD') {
//             newOptions.selected = 'selected'
//         } else if (select.name === 'to' && currCode === 'INR') {
//             newOptions.selected = 'selected'
//         }

//         select.append(newOptions);
//     };

//     select.addEventListener('change', (evt) => {
//         flag(evt.target);
//     });
// };

// let flag = (element) => {
//     currCode = element.value;
//     let countryCode = countryCodes[currCode];
//     let newSrc = `https://flagsapi.com/${countryCode}/shiny/64.png`

//     let img = element.parentElement.querySelector('img');
//     img.src = newSrc;
// };


// let fCurr = document.querySelector('#from select');
// let tCurr = document.querySelector('#to select');
// let msg = document.querySelector('#msg');

// const currencyConvert = async () => {
//     let amount = document.querySelector('#amount input');
//     let amtVal = amount.value;
//     if (amtVal === ' ' || amtVal < 1) {
//         amtVal = 1;
//         amount.value = '1';
//     };

//     let url = `${BASE_URL}/${fCurr.value.toLowerCase()}.json`;
//     let responce = await fetch(url);
//     let data = await responce.json();
//     let rate = data[fCurr.value.toLowerCase()][tCurr.value.toLowerCase()];
//     console.log(rate);

//     let finalRate = (amtVal * rate).toFixed(2);
//     msg.innerText = `${amtVal} ${fCurr.value} = ${finalRate} ${tCurr.value}`;
// };


// let sendBtn = document.querySelector('form button');
// sendBtn.addEventListener('click', (evt) => {
//     evt.preventDefault();
//     currencyConvert();
// });


// let swapField = document.querySelector('#dropdown i');
// swapField.addEventListener('click', () => {
//     const temp = fCurr.value;
//     fCurr.value = tCurr.value;
//     tCurr.value = temp;

//     flag(fCurr);
//     flag(tCurr);

//     currencyConvert();
// });


// window.addEventListener('load', () => {
//     currencyConvert();
// });


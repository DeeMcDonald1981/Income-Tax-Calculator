const incomeInput = document.getElementById('income');
const taxRate = document.getElementById('taxRate');
const subBtn = document.getElementById('submit');
let showIncome = document.getElementById('showIncome');
let showIncomeTax = document.getElementById('showTax');

if(!incomeInput || !subBtn || !showIncome || !showIncomeTax|| !taxRate){
    console.error('Missing required DOM Elements');
}else{
    
    subBtn.addEventListener('click', function(){

        const incomeValue = parseFloat(incomeInput.value.trim());
        const taxValue = parseFloat(taxRate.value.trim());
        if(isNaN(incomeValue) || incomeValue <= 0 || isNaN(taxValue) || taxValue <= 0){

            showIncome.textContent = 'Please enter a valid positive number';
            showIncomeTax.textContent = 'Please enter a valid positive number';
            console.log(incomeValue)
            console.log(taxValue)
            console.log(`The output from getIncome: ${incomeValue}`)
            return;
        }else{

            let taxPct = taxValue / 100;
            const taxAmount = incomeValue * taxPct;
            
            showIncome.textContent = `Income: ${incomeValue.toLocaleString('en-US', {style: 'currency', currency: 'USD'})}`
            showIncomeTax.textContent = `Tax:(${taxPct}%) ${taxAmount.toLocaleString('en-US', {style: 'currency', currency: 'USD'})}`
        }
    });
}

function clicked(){
    const tax=document.getElementById("taxHolder")
    const salary=document.getElementById("salaryinput")
    const finalsalary=document.getElementById("handsalary")
    const inputData=document.getElementById("input").value
    const inputperData=document.getElementById("inputper").value
    const tax_percentage=Math.floor((inputperData/100)*inputData)
    tax.innerText=`total salary:${inputData}`
    salary.innerText=`tax deducted:${tax_percentage}`
    finalsalary.innerText=`hand salary:${inputData-tax_percentage}`
}
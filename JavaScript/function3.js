function add() {
    // DOM= Docuemnt Object Model
    let n1 = document.getElementById('n1').value;
    let n2 = document.getElementById('n2').value;
    if(n1!="" && n2!=""){
        n1 = parseInt(n1);
        n2 = parseInt(n2);
        n1 = n1 + n2;
        document.getElementById('result').innerHTML = 'Addition is ' + n1;
    }else{
        document.getElementById('result').innerHTML = 'Please insert the numbers';
    }
}
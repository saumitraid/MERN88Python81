function formValidate(){
    let fname=document.getElementById('fname').value;
    let lname=document.getElementById('lname').value;
    let email_id=document.getElementById('email_id').value;
    let pwd=document.getElementById('pwd').value;
    let dob=document.getElementById('dob').value;
    let gender=document.getElementsByName('gender');
    let lang=document.getElementById('lang');
    let ff=document.getElementById('ff');
    let address=document.getElementById('address').value;
    let city=document.getElementById('city').value;
    let npattern=/^[A-Za-z]+$/;
    if(fname==""){
        alert("Please enter your first name");
        return false;
    }else if(!npattern.test(fname)){
        alert("Please enter your valid first name");
        return false;
    }
    if(lname==""){
        alert("Please enter your last name");
        return false;
    }else if(!npattern.test(lname)){
        alert("Please enter your valid last name");
        return false;
    }
    if(email_id==""){
        alert("Please enter your email");
        return false;
    }
    if(pwd==""){
        alert("Please enter your password");
        return false;
    }
    if(dob==""){
        alert("Please select your date of birth");
        return false;
    }
    if(!gender[0].checked && !gender[1].checked){
        alert("Please select your gender");
        return false; 
    }
    if(!lang.checked){
        alert("Please select your language");
        return false;
    }
    if(ff.files.length==0){
        alert("Please select a file");
        return false;
    }
    if(address==""){
        alert('Please enter your address');
        return false;
    }
    if(city==""){
        alert("Please select your city");
        return false;
    }

}

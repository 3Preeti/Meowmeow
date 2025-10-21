async function apicall(){
    let result = await fetch('https://meowfacts.herokuapp.com/?count=5');
    let finalresult = await result.json();
    let ultimateresult = finalresult.data;
    let output = ultimateresult.join('<br><br>');
    document.getElementById("content").innerHTML = output;
}


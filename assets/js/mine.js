
// function sendEmail(){
//     var params = {
//         Name: document.getElementById("Name").value,
//         Email: document.getElementById("Email").value,
//         Subject: document.getElementById("Subject").value,
//         Message: document.getElementById("Message").value
//     };

//     const serviceID = "service_v9u6vji";
//     const templateID = "template_sw7ohc8";
//     emailjs.send(serviceID, templateID, params)
//     .then(res=>{
//         document.getElementById("Name").value = "";
//         document.getElementById("Email").value = "";
//         document.getElementById("Subject").value = "";
//         document.getElementById("Message").value = "";
//         console.log(res);
//         alert("Your message sent successfully.");
//     })
//     .catch(err=>{
//         console.log(err);
//     });
// }

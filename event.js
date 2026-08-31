 
document.addEventListener("DOMContentLoaded", function() { 
  const eventForm = document.getElementById("eventForm"); 
  const participantList = document.getElementById("participantList"); 
  eventForm.addEventListener("submit", function(e) { 
    e.preventDefault(); 
    const name = document.getElementById("participantName").value; 
    const email = document.getElementById("participantEmail").value; 
    const event = document.getElementById("eventName").value; 
    const college = document.getElementById("collegeName").value; 
    const listItem = document.createElement("li"); 
    listItem.textContent = `${name} (${email}) ${college} - Registered for ${event}`; 
    participantList.appendChild(listItem); 
    eventForm.reset(); 
  }); 
}); 

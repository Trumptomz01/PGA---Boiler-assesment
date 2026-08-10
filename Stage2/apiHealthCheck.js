// The launch monitoring script
// asuming this link is the endpoint
const url = "https://api.herdbase360.com/health"

async function checkApiStatus(){
   try {
      const response = await fetch("url")
      const time = new Date().toLocaleTimeString();
      if (response.status !== 200){
         console.log("The response failed as the site cannot be reached at the moment ,", "status:", response.status,",","Timestamp:", time )
         
      }
   } catch (error) {
      console.log("error occured")
   } 
}setInterval(checkApiStatus, 300000 )
checkApiStatus();

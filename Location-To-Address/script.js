let btn = document.querySelector("button");

btn.addEventListener("click", () => {
    if(navigator.geolocation){
        btn.textContent = "Detecting your location......"
        navigator.geolocation.watchPosition(onSuccess , onError); 
    }else{
        btn.textContent = "Your Browser Not support Geolocation"
    }
    
});

let onSuccess =  async (position) => {
    btn.textContent = "Loading...."
     let {latitude , longitude} = position.coords;
    
         
           let res = await axios.get(`https://nominatim.openstreetmap.org/reverse?format=geojson&lat=${latitude}&lon=${longitude}`);
           let data = await res.data;
            btn.textContent = data.features[0].properties.display_name;
           console.log(data.features[0].properties.display_name); //

         
};
let onError =  (err) => {
    if (err.code === 1) {
        console.log(err.message);  
    }else {
    btn.textContent = "Somthing went wrong!"
    }
};
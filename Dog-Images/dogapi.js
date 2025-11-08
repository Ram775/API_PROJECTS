let url = "https://dog.ceo/api/breeds/image/random";
let btn = document.querySelector("button");


btn.addEventListener("click", async() => {
    let photo = await getImg();
    console.log(photo);
    let img = document.querySelector("img");
    img.setAttribute("src", photo);  
    
})

async function getImg(params) {
    try {
        let res = await axios.get(url);
        return res.data.message;
        
    } catch (error) {
       
    }
}
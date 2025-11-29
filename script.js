const api_key = 'W8VMZnv0ROknxCozY1f7dMuTTo3UF0tk1m94mcidcwY'
const  gallery  = document.getElementById('Gallery')
let count = 5
async function imageloader() {
  const url = `https://api.unsplash.com/photos/random?client_id=${api_key}&count=${count}`
  const response = await fetch(url)
  const data = await response.json()

  data.forEach(photo => {
    const img = document.createElement('img')
    img.src = photo.urls.small
    gallery.appendChild(img)
  })
}

window.addEventListener('scroll',()=>{
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200){
    imageloader()
  }
})
imageloader()
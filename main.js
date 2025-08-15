let btn = document.getElementById('btn')
let h1  = document.getElementById('h1')
let arr = ['حور' , 'متحورش']
let random = Math.floor(Math.random() * arr.length) 
let saver  = random
btn.onclick = () => {

    btn.innerHTML = arr[saver]
    random = Math.floor(Math.random() * arr.length)
    h1.innerHTML = 'سلام يا فنان' 
    setTimeout(() => {
        location.reload()
    },2000)
}

h1.onclick = () => {
    alert('يا اعمى انا قلت الزرار مش الكلام (انت مش فالح في اي حاجة)')
    setTimeout(() => {
swal.fire({
    imageUrl: 'https://cdn-icons-png.flaticon.com/512/742/742751.png',
    imageWidth: 100,
    imageHeight: 100,
    title: 'كنت بهزر',
    text: 'انا اسف كنت بهزر',
    confirmButtonText: 'تمام',
    customClass: {
        popup: 'responsive-swal',
        title: 'responsive-title',
        htmlContainer: 'responsive-text'
    }
});

    },2000)
    }
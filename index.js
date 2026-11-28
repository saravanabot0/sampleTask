function changeTxt(data) {
    document.getElementById("txt").innerText = data;
    let Menu = document.getElementsByClassName("menuList");
    console.log("Menu = " , Menu);
    console.log("data = " + data);

    for(let item of Menu) {
       console.log(item.innerText)
        if(item.innerText === data) {
            // console.log("If block --- " + item.innerText);
            item.classList.add("active");
        } else {
            // console.log("else block--- " + item.innerText);
            item.classList.remove("active");
        }
    }
    console.log("################################");
}
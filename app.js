let icon1 = document.querySelector(".icon1");
let icon2 = document.querySelector(".icon2");
let info = document.querySelector(".info");

let img3 = document.querySelector(".img3");
let img1 = document.querySelector(".img1");
let img2 = document.querySelector(".img2");
let img4 = document.querySelector(".img4");

let plus = document.querySelector(".plus");

// ikon hisse
icon2.style.display = "none";

icon1.addEventListener("mouseover", function() {
    icon1.style.display = "none";
    icon2.style.display = "block";
});
icon2.addEventListener("mouseout", function() {
    icon2.style.display = "none";
    icon1.style.display = "block";
});
icon2.addEventListener("click", function() {
    info.value = "";
});

let count = 1;
let add = document.querySelector(".add");
let contaner = document.querySelector(".contaner");

// PLUS click
plus.addEventListener("click", function() {
    info.style.display = "block";
    icon1.style.display = "block";
});

// ITEM YARATMAQ
function createItem(text) {
    let item = document.createElement("div");
    item.className = "item";

    let icon11 = document.createElement("img");
    icon11.className = "icon11";
    icon11.src = "icon1.svg";

    let icon22 = document.createElement("img");
    icon22.className = "icon22";
    icon22.src = "icon2.svg";

    let p = document.createElement("div");
    p.className = "text_p";
    p.textContent = count + ". " + text;

    icon11.addEventListener("mouseover", function() {
        icon11.style.display = "none";
        icon22.style.display = "block";
    });

    icon22.addEventListener("mouseout", function() {
        icon22.style.display = "none";
        icon11.style.display = "block";
    });

    icon22.addEventListener("click", function() {
        item.remove();
        checkContainer();
    });

    item.appendChild(icon11);
    item.appendChild(icon22);
    item.appendChild(p);

    count++;
    info.value = "";

    contaner.appendChild(item);
}

// Container bosdursa gizle
function checkContainer() {
    if (contaner.children.length === 0) {
        contaner.style.display = "none";
        icon1.style.display = "none";
        icon2.style.display = "none";
        info.style.marginBottom = "16px";

        plus.addEventListener("click", function() {
            icon1.style.marginTop = "-46px";
            icon2.style.marginTop = "-46px";
        });
    }
}

// ADD click
add.addEventListener("click", function() {
    let text = info.value.trim();
    if (text === "") return;

    info.style.display = "none";
    icon1.style.display = "none";
    icon2.style.display = "none";
    contaner.style.display = "block";

    createItem(text);
});

// 3___>2hover
img3.addEventListener("mouseover", mouseover3);
img2.addEventListener("mouseout", mouseout2);

function mouseover3() {
    img3.style.display = "none";
    img2.style.display = "block";
}
function mouseout2() {
    img3.style.display = "block";
    img2.style.display = "none";
}

// 2 CLICK
img2.addEventListener("click", click2);

function click2() {
    img3.removeEventListener("mouseover", mouseover3);
    img2.removeEventListener("mouseout", mouseout2);

    img2.style.display = "none";
    img3.style.display = "none";
    img1.style.display = "none";
    img4.style.display = "block";


    sortItemsByCount1(); 
}


function sortItemsByCount1() {

    let items = contaner.querySelectorAll(".item");

    let arr = [];
    items.forEach(function(el) {
        arr.push(el);
    });

    arr.sort(function(a, b) {

        let t1 = a.querySelector(".text_p").textContent.split(". ")[1].toLowerCase();
        let t2 = b.querySelector(".text_p").textContent.split(". ")[1].toLowerCase();

       
        if (t1 > t2) return -1;
        if (t1 < t2) return 1;
        return 0;
    });

    arr.forEach(function(el) {
        contaner.appendChild(el);
    });
}


// 4 CLICK → azdan-çoxa sort
img4.addEventListener("click", function() {
    img1.removeEventListener("mouseover", mouseover1);
    img4.removeEventListener("mouseout", mouseout4);

    img4.style.display = "none";
    img2.style.display = "block";

       


    sortItemsByCount2(); 
});


function sortItemsByCount2() {

    let items = contaner.querySelectorAll(".item");

  
    let arr = [];
    items.forEach(function(el) {
        arr.push(el);
    });

    arr.sort(function(a, b) {

        let t1 = a.querySelector(".text_p").textContent.split(". ")[1].toLowerCase();
        let t2 = b.querySelector(".text_p").textContent.split(". ")[1].toLowerCase();

   
        if (t1 > t2) return 1;
        if (t1 < t2) return -1;
        return 0;
    });

    arr.forEach(function(el) {
        contaner.appendChild(el);
    });
    
}


// 4 --->1 hover kimi
img4.addEventListener("mouseout", mouseout4);
img1.addEventListener("mouseover", mouseover1);

function mouseout4() {
    img4.style.display = "none";
    img1.style.display = "block";
    
}
function mouseover1() {
    img1.style.display = "none";
    img4.style.display = "block";
}





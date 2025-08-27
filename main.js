const data = [
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
    11, 12, 13, 14, 15, 16, 17, 18, 19,
    11, 12, 13, 14, 15, 16, 17, 18, 19,
    20, 21, 22, 23, 24, 25, 26 ,27, 28, 29, 30,
    '⭐'
]

var pocket = [...data];

var picked_item = []

const pick = () => {
    if(picked_item.length <= 19){   
        max_no = pocket.length
        
        pick_no = Math.floor(Math.random()*max_no);
        
        wip = document.querySelector("#what_is_picked")
        wip.innerHTML= pocket[pick_no];

        picked_item_list = document.querySelectorAll(".picked_item");
        picked_item_list[picked_item.length].innerHTML = pocket[pick_no];
        picked_item.push(pocket[pick_no]);

        pocket.splice(pick_no,1)[0]
    }
}

const reset = () => {
    pocket = [...data];
    picked_item = [];
    picked_item_list = document.querySelectorAll(".picked_item");

    picked_item_list.forEach( item => item.innerHTML = "");
    
    wip = document.querySelector("#what_is_picked")
    wip.innerHTML= "?";
}
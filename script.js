const ground = document.getElementById('ground');
ground.classList = "mt-60 flex flex-col justify-center items-center rotate-x-[54.7deg] rotate-z-[45deg] transform-3d transition-all duration-500";

const sizeOfCube = 50;
const heightLevels = 5;

function createCube(squareSize){
    ground.innerHTML = "";
    for(let i = 0; i < squareSize; i++){

        const row = document.createElement('div');
        row.classList = "row flex justify-center items-center transform-3d";
        ground.appendChild(row);

        for(let j = 0; j < squareSize; j++){

            const cube = document.createElement('div');
            cube.classList = `cube relative w-[${sizeOfCube}px] h-[${sizeOfCube}px] transform-3d translate-z-[${sizeOfCube * Math.floor(Math.random() * heightLevels)}px]`;
            row.appendChild(cube);

            for(let k=0; k<6; k++){
                const panel = document.createElement("div");
                if(k == 0){
                    //front panel
                    panel.classList = `bg-white/10 backdrop-blur-md shadow-lg absolute w-[${sizeOfCube}px] h-[${sizeOfCube}px] border translate-z-[${-sizeOfCube / 2}px]`;
                }
                if(k == 1){
                    //back panel
                    panel.classList = `bg-white/10 backdrop-blur-md shadow-lg absolute w-[${sizeOfCube}px] h-[${sizeOfCube}px] border translate-z-[${sizeOfCube / 2}px]`;
                }
                if(k == 2){
                    //left panel
                    panel.classList = `bg-white/10 backdrop-blur-md shadow-lg absolute w-[${sizeOfCube}px] h-[${sizeOfCube}px] border translate-x-[${-sizeOfCube / 2}px] rotate-y-[-90deg]`;
                }
                if(k == 3){
                    //right panel
                    panel.classList = `bg-white/10 backdrop-blur-md shadow-lg absolute w-[${sizeOfCube}px] h-[${sizeOfCube}px] border translate-x-[${sizeOfCube / 2}px] rotate-y-[90deg]`;
                }
                if(k == 4){
                    //up panel
                    panel.classList = `bg-white/10 backdrop-blur-md shadow-lg absolute w-[${sizeOfCube}px] h-[${sizeOfCube}px] border translate-y-[${sizeOfCube / 2}px] rotate-x-[-90deg]`;
                }
                if(k == 5){
                    //down panel
                    panel.classList = `bg-white/10 backdrop-blur-md shadow-lg absolute w-[${sizeOfCube}px] h-[${sizeOfCube}px] border translate-y-[${-sizeOfCube / 2}px] rotate-x-[-90deg]`;
                }
                
                cube.appendChild(panel);
            }
        }
    }
}

createCube(2);



//  WASD control part

let w_s_counter = 0;
let a_d_counter = 0;

document.addEventListener("keydown", (e)=>{
    const key = e.key;
    console.log(key);

    if(key == "s"){
        w_s_counter += 1;
        ground.style.transform = `rotateX(54.7deg) rotateZ(${45 + 90*a_d_counter}deg) rotateY(${90*w_s_counter}deg)`;    
    }
    if(key == "w"){
        w_s_counter -= 1;
        ground.style.transform = `rotateX(54.7deg) rotateZ(${45 + 90*a_d_counter}deg) rotateY(${90*w_s_counter}deg)`;    
    }
    if(key == "a"){
        a_d_counter += 1;
        ground.style.transform = `rotateX(54.7deg) rotateZ(${45 + 90*a_d_counter}deg) rotateY(${90*w_s_counter}deg)`;    
    }
    if(key == "d"){
        a_d_counter -= 1;
        ground.style.transform = `rotateX(54.7deg) rotateZ(${45 + 90*a_d_counter}deg) rotateY(${90*w_s_counter}deg)`;    
    }
    if(key == "q"){
        createCube(2);
    }
    if(Number(key) > 0){
        createCube(key);
    }
    else{
        return;
    }
})

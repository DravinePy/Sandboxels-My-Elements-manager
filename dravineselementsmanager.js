/*
    Sandboxels Advanced Elements Manager
    Press M to create a custom element
*/

let managerOpen = false;

function createElementManager() {

    if(managerOpen) return;
    managerOpen = true;


    let name = prompt("Element name:");
    if(!name) {
        managerOpen = false;
        return;
    }


    let color = prompt("Color (#hex):", "#00ff00");

    let category = prompt(
        "Category:",
        "custom"
    );


    let state = prompt(
        "State:",
        "solid"
    );


    let behaviorName = prompt(
        "Behavior (POWDER, LIQUID, WALL, GAS):",
        "POWDER"
    );


    let density = Number(prompt(
        "Density:",
        "1000"
    ));


    let burn = confirm(
        "Can this element burn?"
    );


    let burnTime = 0;
    let burnInto = null;


    if(burn) {

        burnTime = Number(prompt(
            "Burn time (ticks):",
            "100"
        ));


        burnInto = prompt(
            "Turns into after burning:",
            "ash"
        );

    }


    let tempHigh = Number(prompt(
        "Temperature to change state:",
        "1000"
    ));


    let tempLow = Number(prompt(
        "Freezing temperature:",
        "-100"
    ));



    /*
        Reactions
    */

    let reactions = {};

    let reactionCount = Number(prompt(
        "How many element reactions?",
        "0"
    ));


    for(let i = 0; i < reactionCount; i++) {

        let target = prompt(
            "Element it reacts with:"
        );


        let result = prompt(
            "Result element:"
        );


        reactions[target] = {
            elem1: result,
            elem2: result
        };
    }



    elements[name] = {

        color: color,

        category: category,

        state: state,

        behavior:
            behaviors[behaviorName] ||
            behaviors.POWDER,


        density: density,


        burn: burn,

        burnTime: burnTime,

        burnInto: burnInto,


        reactions: reactions,


        tempHigh: tempHigh,

        tempLow: tempLow,


    };


    updateButtons();


    alert(
        "Created " + name
    );


    managerOpen=false;
}



document.addEventListener(
    "keydown",
    e => {

        if(e.key.toLowerCase()=="m") {
            createElementManager();
        }

    }
);

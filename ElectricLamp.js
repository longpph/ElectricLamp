class ElectricLamp{
    #status;
    constructor(name){
        this.name = name;
        this.#status = false;
    }
    get status(){
        return this.#status;
    }
    turnOn(){
        this.#status = true;
    }
    turnOff(){
        this.#status = false;
    }
    displayStatus(){
        if(this.#status){
            console.log(`Bóng đèn ${this.name} đang bật`);
        } else{
            console.log(`Bóng đèn ${this.name} đang tắt`);
        }
    }
}
class SwitchButton{
    #status;
    #lamp;
    constructor(status, lamp){
        this.#status = status;
        this.#lamp = lamp;
    }
    switchOff(){
        this.#status = false;
        this.#lamp.turnOff();
        this.#lamp.displayStatus();
    }
    switchOn(){
        this.#status = true;
        this.#lamp.turnOn();
        this.#lamp.displayStatus();
    }
    reverseStatus(){
        this.#status = !this.#status;
        if(this.#status){
            this.#lamp.turnOn();
        } else {
            this.#lamp.turnOff();
        }
        this.#lamp.displayStatus();
    }
}
let lamp1 = new ElectricLamp("L01");
let lamp2 = new ElectricLamp("L02");
let switch1 = new SwitchButton(true, lamp1);
let switch2 = new SwitchButton(false, lamp2);
for(let i = 0; i < 10; i++){
    console.log(`Lần lặp ${i+1}`);
    switch1.switchOn();
    switch1.switchOff();
}
for (let i = 0; i < 10; i++){
    console.log(`Lần lặp ${i+1}`);
    switch2.reverseStatus();
}

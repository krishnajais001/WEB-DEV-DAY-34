// Constructor Function
function Rectangle (len,bre){
    this.length =  len;
    this.breadth = bre;
    this .draw = function(){
        console.log(`Drawinig`); 
    }
}

// object creation using constructor function
let rectangleObject = new Rectangle(4,6);
console.log(rectangleObject);

 rectangleObject.color=`Red`;
console.log(rectangleObject);

// 01:13:18

const student={ 
    fullName:" Manish kumar",
    marks:94.4,
    rollNo:23427,
    // we  define method in object in two way is first way...?   ... direct method hai..??
    printMarks:function(){
        console.log("marks",this.marks);
        printRollno:(){
            console.log("rollNo",this.rollNo);
        }
    }  
 } 
//  now i define (make) our protype not use (default ) prototype...

 const employe={  
    calcTax(){ // it is simple way to fnx write 
        console.log("tax rate is 10%");
        

        }
    }
    // new employe ,,karanArjun..
    const karanArjun={ salry:4000,}
    karanArjun1_prototype_=employe;
    karanArjun2_prototype_=employe;
    karanArjun3_prototype_=employe;

    // const karanArjun={
    //     salry:5010,
    //     calcTax2(){  
    //     console.log("tax is 20%");

    // }}

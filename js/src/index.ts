/*
union => string | number

Class
Object 
constructor
Destructor -- => it's not supported in typescript but it's all about something happens when the method destroys.
Access Modifier [public, private , protected] 
Parameter Properties
Encapsulation
Getter & Setter
Static Method & Static Property
Static Factory Method
Inheritance
- (parent, super , Base) Class
-(Derived, Sub, Child) Class

    Access Specifier       Parent  | Parent object | Child | Child Object
    public                  ok        ok             ok       ok
    private                 ok        no             no       no
    protected               ok        no             ok       no


    Multilevel Inheritance
    Multiply Inheritance  => it's not supported in typescript

    Polymorphism 
        overloading
        overriding
    
    Abstracts Class
    Abstracts Method
    Interface
*/

/*
class Student{
    public static PI: number = 3.14;
    public name: string = "";

    public constructor(){
        console.log(Student.PI);
    }

    public static myFun(){
        console.log("Hello")
    }
}

Student.myFun();

let obj: Student = new Student();
*/

/*
class User {

    private constructor(private name: string, private age : number, private role: string,){}
    public static createAdmin(name: string, age: number): User{
        return new User(name, age, "Admin");
    }
    public static createClient(name: string, age: number): User{
        return new User(name, age, "Client");
    }

}

let obj: User = User.createAdmin("Mohamed", 22);

console.log(obj);
*/

/*
class Parent {
    public name: string = "";
    public age: number = 0;

    public constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }
}

class Child extends Parent {
    public salary: number;

    public constructor(name: string, age: number, salary: number){
        super(name, age);
        this.salary = salary;
    }
}


let obj: Child = new Child("", 33, 3000);
*/

/*
class Human {
    public name: string = "";
    public age: number = 0;
}

class Parent extends Human{

}
let obj1: Parent = new Parent();

class Child extends Parent {

}
let obj2: Child = new Child();

*/

/* 
class Parent {
    public myFun(){
        console.log("Hello From Parent");
    }
}

class Child extends Parent{
    public override myFun(){
        super.myFun();
        console.log("Hello From Child");
    }
}

let obj: Child = new Child();

obj.myFun();
*/

/*
class Test1 {
    public name: string = "";
}
class Test2 {
    public name: string = "";
}

let obj:  Test1 = new Test2(); // it compares with the structure
*/

/*
class Parent {
    public name: string = "";
    public age: number = 0;
    public print(){
        console.log("Parent Class");
    }
}

class Child extends Parent{
    public override print() {
        console.log("Child Class");
    }
}

let obj1: Parent = new Child();
*/


/*
abstract class Human{ // made for inheritance only cannot make object and use it by itself 

    abstract myFun(): void;
}

class Parent extends Human{
    public override myFun(): void {
        console.log("ok");
    }
}

let obj: Parent = new Parent();
*/

/*
interface IHuman {
    name: string;
    print(): void ;
}

class Parent implements IHuman{
    public name: string = "";
    public print(): void {
        console.log("ok");
    }

    public age: number = 0;
}
*/

//----------------------------------------------------------------------------------------------------//

/*
Generic <>
*/

/*
function echo<T>(value: T): T{
    return value;
}
console.log(echo<number>(10));
*/

/*
function printArray<T>(arr: T[]): void{
    for(let item of arr){
        console.log(item);
    }
}
printArray<string>(["10","20","30"]);
*/


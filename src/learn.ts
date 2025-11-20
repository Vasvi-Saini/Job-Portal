import { User } from "../generated/prisma";

let x: boolean | number | string | string[] = "djsjddsd";

let y: string = "ddfdf";

let arr: number[] = [1, 2, 3];
let strArr: string[] = ["d", "df"];

// let k: 10 | 20 | "wer" = 2; // values 10 or 20 or wer is allowed only
let numStrArr: (number | string)[] = [3, "sd"]; // 2 arr of different datatypes

//collection  of immutable values of some datatypes : tuple

let tuple: [string, number, boolean] = ["vasvi", 5, false]; // 0 is the value of false that can not be used inplace of false

// const obj : {
//     name : string,
//     age : number,
//     college? : string
// }   //obj type defined
// = {
//     name : "Vasvi",
//     age : 4
// }

type typeUserObj = {
  // type is hoisted means can used first and declared afterwards
  name: string;
  age: number;
  college?: string;
};
const obj: typeUserObj = {
  name: "Vasvi",
  age: 21,
};

const obj2: typeUserObj = {
  name: "Prince",
  age: 22,
};

type UserObj = {
  name: String;
};
type Student = {
  age: Number;
};
type StudentUsr = UserObj & Student;

const usr: StudentUsr = {
  name: "Vasvi",
  age: 21,
};

function sum(x: number, y: number): number {
  return x + y;
}

type Opening = {
  title: String;
  description: String;
};

type Company = {
  name: String;
  description: String;
};
type X = {
  company: Company;
};

type ONC = {
  name: String;
  description: String;
  company: Company;
};

type OpeningAndCompany = Opening & X;

async function searchParams(){
    return {
        id : "fdfd"
    }
}

type searchPageQuery = Promise<{
  q : string,
  ms : string,
  page : string
}>

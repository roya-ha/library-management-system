import { readData,writeData } from "./fileManager.js";
 const sampleData =[
    {id:1, name: "Frisht"},
    { id:2 , name: "Ali"}
 ];

 writeData("test.json",sampleData);

 const result = readData("test.json");
 console.log("Test Result:",result)

 const missingResult = readData("unknown.json");
 console.log("missing file test",missingResult);

 const brokenResult = readData("broken.json");
 console.log(" Broken file test:",brokenResult);
import fs from 'fs';
import path from 'path';
import { json } from 'stream/consumers';
import {fileURLToPath} from 'url';
 const _dirname= path.dirname(fileURLToPath(import.meta.url));
 const DATA_FOLDER = path.join(_dirname, '../data');
 export function readData(fileName) {
    const filePath = path.join(DATA_FOLDER, fileName);

     try {
        if (!
            fs.existsSync(filePath)) {
                return [];
            }
            const text = fs.readFileSync(filePath, "utf-8");
             
            if (text.trim() === ""){
                return [];
            }
            return JSON.parse(text);
     } catch (error) { 
        console.log("Warning; could not read " + fileName + " . using an empty list.");
          return[];
     }
 }

 export function writeData (fileName,data) {
    fs.mkdirSync(DATA_FOLDER, {recursive: true});
     fs.writeFileSync(
        path.join(DATA_FOLDER,fileName),
         JSON.stringify (data,null,2),
         "utf-8"
     );
 }
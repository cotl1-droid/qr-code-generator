import inquirer from "inquirer";
import qr from "qr-image";
import * as fs from 'node:fs';

inquirer
    .prompt([
        /* Pass your questions in here */
        { message: 'please provide input:', name: 'm' }
    ])
    .then((answers) => {
        // Use user feedback for... whatever!!
        console.log(answers);

        var qr_svg = qr.image(answers.m, { type: 'svg' });
        qr_svg.pipe(fs.createWriteStream('i_love_qr.svg'));
        fs.writeFile('i_love_qr.txt', answers.m, (err) => {
            if (err) throw err;
            console.log('the file has been saved');
            
        });
    })
    .catch((error) => {
        if (error.isTtyError) {
            // Prompt couldn't be rendered in the current environment
        } else {
            // Something else went wrong
        }
    });
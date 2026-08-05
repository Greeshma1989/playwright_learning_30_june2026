 let score=85;
 let grade= score>=90?'Pass':'Fail';

 //console.log(`Score: ${score}, Grade: ${grade}`);

 function getGrade(s) {
     let grade= s>=90?'Pass':'Fail';
     console.log(`Score: ${s}, Grade: ${grade}`);
 }

 getGrade(85);
 getGrade(95);
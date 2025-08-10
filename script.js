const son = prompt(`son kiriting: `);

for (let i = 0; i < son; i++) {
    let jvb = '';
    for (let j = 0; j < son; j++) {
        if (i === 0 || i === son - 1 || j === 0 || j === son - 1 || i === j || i + j === son - 1) {
            jvb += '* ';
        } else {
            jvb += '  ';
        }
    }
    console.log(jvb);
}

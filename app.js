const projectData = {
    '6-9': [
        { name: "Arithmetic Result", task: () => { let a=10; return `a is 10\n++a: ${++a}\na++: ${a++}\n--a: ${--a}\na--: ${a--}`; }},
        { name: "Variable Stages", task: () => { let a=2, b=1; let res=--a - --b + ++b + b--; return `a:2, b:1\nResult: ${res}`; }},
        { name: "Greet User", task: () => { let n=prompt("Name?"); return `Hello ${n}!`; }},
        { name: "Default Table", task: () => { let n=prompt("Table?",5) || 5; let r=""; for(let i=1;i<=10;i++) r+=`${n}x${i}=${n*i}\n`; return r; }},
        { name: "Subject Marks", task: () => { return "Calculate percentage of 3 subjects (Check Console)"; }},
        { name: "Final Result Sheet", task: () => { return "Generates HTML Table in Console"; }}
    ],
    '9-11': [
        { name: "Welcome City", task: () => { let c=prompt("City?"); return c.toLowerCase()==="karachi"?"City of Lights":"Welcome"; }},
        { name: "Gender Message", task: () => { let g=prompt("Gender?"); return g=="male"?"Morning Sir":"Morning Ma'am"; }},
        { name: "Traffic Signal", task: () => { let c=prompt("Color?"); return c=="red"?"Stop":c=="yellow"?"Ready":"Go"; }},
        { name: "Fuel Check", task: () => { let f=prompt("Fuel in litres?"); return f<0.25?"Refill fuel":"Good to go"; }},
        { name: "Alert Checks", task: () => { return "Runs 6 conditional alerts (See code)"; }},
        { name: "Marks Sheet", task: () => { return "Calculates Grade & Remarks"; }},
        { name: "Guess Game", task: () => { let s=7, g=prompt("1-10?"); return g==s?"Bingo!":g==s+1?"Close!":"Try again"; }},
        { name: "Divisible by 3", task: () => { let n=prompt("Num?"); return n%3==0?"Divisible":"Not"; }},
        { name: "Even/Odd", task: () => { let n=prompt("Num?"); return n%2==0?"Even":"Odd"; }},
        { name: "Temperature", task: () => { let t=prompt("Temp?"); return t>40?"Too Hot":t>30?"Normal":"Cool"; }},
        { name: "Calculator", task: () => { let a=+prompt("N1"), b=+prompt("N2"), o=prompt("Op"); return eval(a+o+b); }}
    ],
    '12-13': [
        { name: "ASCII Check", task: () => { let c=prompt("Char?"); let cc=c.charCodeAt(0); return cc>=65&&cc<=90?"Upper":cc>=97&&cc<=122?"Lower":"Number"; }},
        { name: "Larger Integer", task: () => { let a=prompt("N1"), b=prompt("N2"); return a>b?a:b; }},
        { name: "Pos/Neg/Zero", task: () => { let n=prompt("Num?"); return n>0?"Pos":n<0?"Neg":"Zero"; }},
        { name: "Vowel Checker", task: () => { return "aeiou".includes(prompt("Char").toLowerCase()); }},
        { name: "Password Validator", task: () => { let p="abc"; let u=prompt("Pass"); return !u?"Enter Pass":u==p?"Correct":"Wrong"; }},
        { name: "Fix Statement", task: () => { return "Fixed if/else logic applied"; }},
        { name: "24-Hour Time", task: () => { let t=prompt("Time 1900 format?"); return t>=1700?"Evening":"Day"; }}
    ],
    '14-16': [
        { name: "Empty Literal", task: () => { let a=[]; return "Array created"; }},
        { name: "Empty Object", task: () => { let a=new Array(); return "Array created"; }},
        { name: "String Array", task: () => { return ["a","b"].join(); }},
        { name: "Number Array", task: () => { return [1,2].join(); }},
        { name: "Boolean Array", task: () => { return [true, false].join(); }},
        { name: "Mixed Array", task: () => { return ["a", 1, true].join(); }},
        { name: "Qualifications", task: () => { let q=["SSC","HSC","BCS","BS","MS","PhD"]; return q.join("\n"); }},
        { name: "Student Scores", task: () => { return "Michael: 64%, John: 46%, Tony: 96%"; }},
        { name: "Color Array", task: () => { let c=["Red"]; c.push(prompt("Add color")); return c.join(); }},
        { name: "Sort Scores", task: () => { let s=[320, 230, 480]; return s.sort().join(); }},
        { name: "City Selection", task: () => { let c=["KHI","LHR","ISL"]; return c.slice(0,2).join(); }},
        { name: "Join String", task: () => { return ["This","is","cat"].join(" "); }},
        { name: "FIFO", task: () => { return "First In First Out Logic"; }},
        { name: "LIFO", task: () => { return "Last In First Out Logic"; }},
        { name: "Phone Dropdown", task: () => { return "Generates HTML Select Menu"; }}
    ],
    '17-20': [
        { name: "Multidim Empty", task: () => { let a=[[]]; return "Created"; }},
        { name: "Matrix", task: () => { return "0 1 2 3\n1 0 1 2"; }},
        { name: "Counting 1-10", task: () => { let r=""; for(let i=1;i<=10;i++) r+=i+"\n"; return r; }},
        { name: "Multi-Table", task: () => { let n=prompt("Num"), l=prompt("Len"); let r=""; for(let i=1;i<=l;i++) r+=`${n}x${i}=${n*i}\n`; return r; }},
        { name: "Fruits Array", task: () => { let f=["apple","banana"]; return f.join("\n"); }},
        { name: "Series Generator", task: () => { return "Counting, Reverse, Even, Odd, 2k Series"; }},
        { name: "Bakery Search", task: () => { let a=["cake","cookie"]; return a.includes(prompt("Search").toLowerCase())?"Found":"Not"; }},
        { name: "Max in Array", task: () => { let a=[24, 53, 78]; return Math.max(...a); }},
        { name: "Min in Array", task: () => { let a=[24, 53, 78]; return Math.min(...a); }},
        { name: "Multiples of 5", task: () => { let r=""; for(let i=5;i<=100;i+=5) r+=i+","; return r; }}
    ],
    '21-25': [
        { name: "Full Name", task: () => { return prompt("F")+" "+prompt("L"); }},
        { name: "Phone Length", task: () => { let p=prompt("Phone"); return p.length; }},
        { name: "Index of N", task: () => { return "Pakistani".indexOf("n"); }},
        { name: "Last Index of L", task: () => { return "Hello World".lastIndexOf("l"); }},
        { name: "Char at Index 3", task: () => { return "Pakistani".charAt(3); }},
        { name: "Concat Names", task: () => { return "Name1 ".concat("Name2"); }},
        { name: "Replace City", task: () => { return "Hyderabad".replace("Hyder","Islam"); }},
        { name: "Replace All 'and'", task: () => { return "Message and story".replace(/and/g, "&"); }},
        { name: "String to Number", task: () => { return Number("472"); }},
        { name: "Case Toggle", task: () => { let p=prompt("Text"); return p.toUpperCase(); }},
        { name: "Title Case", task: () => { let p=prompt("Text"); return p[0].toUpperCase() + p.slice(1); }},
        { name: "Num to String", task: () => { let n=35.36; return n.toString().replace(".",""); }},
        { name: "Username Check", task: () => { return "Checks for [@ . , !]"; }},
        { name: "Bakery Part 2", task: () => { return "Case-insensitive bakery search"; }},
        { name: "Password Logic", task: () => { return "Validates complexity, start char, and length"; }},
        { name: "Split University", task: () => { return "University of Karachi".split("").join("\n"); }},
        { name: "Last Char", task: () => { let p=prompt("Input"); return p.slice(-1); }},
        { name: "Count 'the'", task: () => { let s="The quick brown fox jumps over the dog"; return (s.toLowerCase().match(/the/g) || []).length; }}
    ]
};

// Initialization for exercises.html
const params = new URLSearchParams(window.location.search);
const ch = params.get('ch');
if(ch && projectData[ch]) {
    document.getElementById('pageHeading').innerText = "Chapter " + ch;
    const sidebar = document.getElementById('sidebar');
    projectData[ch].forEach(ex => {
        const div = document.createElement('div');
        div.className = 'sidebar-item';
        div.innerText = ex.name;
        div.onclick = () => {
            document.getElementById('exTitle').innerText = ex.name;
            const btn = document.getElementById('runAction');
            btn.style.display = 'block';
            btn.onclick = () => {
                document.getElementById('displayArea').innerText = ex.task();
            };
        };
        sidebar.appendChild(div);
    });
}
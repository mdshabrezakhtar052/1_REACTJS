
// Lesson - 1 :<h1>Welcome in ReactJS!</h1>

/*
const heading = React.createElement("h1", {}, "Welcome in ReactJS!");
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
*/

// Lesson - 2

/*
<div id="parent">
    <div id="child">
        <h2>Md Shabrez Akhtar</h2>
    </div>
</div>
*/

/*
const parent = React.createElement("div", {id: "parent"}, 
    React.createElement("div", {id: "child"}, 
        React.createElement("h2", {}, "Md Shabrez Akhtar")
    )
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
*/

// Lesson - 3:

/*
<div id="parent">
    <div id="child">
        <h2>Md Shabrez Akhtar</h2>
        <h2>I am From Bihar</h2>
    </div>
</div>
*/

/*
const parent = React.createElement("div", {id:"parent"}, 
    React.createElement("div", {id: "child"}, 
        [React.createElement("h2", {}, "Md Shabrez Akhtar"),
            React.createElement("h2",{}, "I am From Bihar"),]
    )
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
*/

// Lesson - 4:

/*
<div id="parent">
    <div id="child1">
        <h2>Md Shabrez Akhtar</h2>
        <h2>I am From Bihar</h2>
    </div>
    <div id="child2">
        <h2>Btech in CSE</h2>
        <h2>From AKTU University</h2>
    </div>
</div>
*/

const parent = React.createElement("div", {id:"parent"}, 
    [React.createElement("div", {id: "child1"}, 
        [React.createElement("h2", {},"Md Shabrez Akhtar")
            ,React.createElement("h2", {}, "I am From Bihar"),
        ]),
    React.createElement("div", {id: "child2"}, 
        [React.createElement("h2", {}, "Btech in CSE")
            ,React.createElement("h2", {}, "From AKTU University"),
        ]
        )]
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
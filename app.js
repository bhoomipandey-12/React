const element1 = React.createElement("h1",{id:"first", className:"Rahul", style:{backgroundColor:"blue",fontSize:"30px",color:"pink"}},"Hello Coder Army");
const element2 = React.createElement("h1",{id:"second", className:"Rahul", style:{backgroundColor:"black",fontSize:"30px",color:"pink"}},"Maja aaya muje");

//ReactDOM.render(element,document.getElementById('root')); // ye react17 ka part jo error show kar rha hai
const div1 = React.createElement('div',{},[element1,element2]);
const Reactroot = ReactDOM.createRoot(document.getElementById('root'));
//React root container: is
//Reactroot.render(element);
Reactroot.render(div1);


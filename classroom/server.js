const express = require('express');
const app = express();
const users = require('./routes/user.js');
const posts = require('./routes/post.js');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');
const session= require("session");


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const sessionOptions = {
    secret: "my_secret_key",
    resave: false,
    saveUninitialized: true
};

// Correct middleware order
app.use(cookieParser());
app.use(session(sessionOptions));
app.use(flash());
// Mount routers
app.use('/users', users);
app.use('/posts', posts);



app.get('/', (req, res) => {
    res.send('test successful');
});

app.use((req,res,next)=>{
     res.locals.smessages = req.flash("success");
     res.locals.emessages = req.flash("error");
     next();
})
// Only redirect (don't send then redirect). Set flash and redirect.
app.get("/register", (req, res) => {
    let { name = "anonymous" } = req.query;
    req.session.name = name;
    if(name="anonymous"){
        req.flash("error","user not registered");
    }else{
        req.flash("success","user registered successfully")
    }
    res.redirect('/hello');   // single response
});

app.get('/hello', (req, res) => {
    res.render('page', { name: req.session.name});
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});

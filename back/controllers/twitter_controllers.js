var Twitter = require('twitter');
const twitterConfig = require('../config/twitter');

const query = async (req,res,next) =>{

    var client = new Twitter(twitterConfig);

    const data = await client.get('search/tweets', {q: 'ダナン'});
    var data2 = data.statuses.map(({text})=>({text}));
    // res.render('tweet.ejs',{tweets: data2});
    res.json(data2)
}

const mytweet = async (req,res,next)=>{

    var client = new Twitter(twitterConfig);

    const data = await client.get('statuses/user_timeline',{user_id: '434920191', count: 50 })
    var data2 = data.map(({text})=>({text}))
    res.json(data)
}

exports.query = query;
exports.mytweet = mytweet;
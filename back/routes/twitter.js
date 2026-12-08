var express = require('express');
var router = express.Router();

const twitter_controller = require('../controllers/twitter_controllers')


router.get('/', twitter_controller.query);
router.get('/mytweet', twitter_controller.mytweet);


 /*
var client = new Twitter(twitterConfig);

 router.get('/', async (req,res,next)=>{
    const data = await client.get('search/tweets', {q: 'ダナン'});
    var data2 = data.statuses.map(({text})=>({text}));
    // res.render('tweet.ejs',{tweets: data2});
    res.json(data2)
 });

 router.get('/mytweet', async (req,res,next)=>{
    const data = await client.get('statuses/user_timeline',{user_id: '434920191', count: 50 })
    var data2 = data.map(({text})=>({text}))
    res.json(data2)
 })
*/

module.exports = router;
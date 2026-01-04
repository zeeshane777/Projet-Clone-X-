const ModelTweet = require ('../models/Tweet.model');


const tweeter =  async (req,res) =>{
   try {
    if (req.body.content.length > 280) {
            return res.status(400).json({ message: "Le tweet ne peut pas dépasser 280 caractères." })};

    const tweetData = {
    content: req.body.content,
    author: req.auth.id,
    image: req.body.image || null
};

    const tweet = await ModelTweet.create(tweetData);
    res.status(201).json({message: "tweet posté avec suuces",tweet});
    
   } catch (error) {
    res.status(500).json({ message: error.message })
    
   } 
   };
   
   module.exports = { post: tweeter };

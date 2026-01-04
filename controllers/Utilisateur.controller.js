
const ModelUtilisateur = require('../models/Utilisateur.model')
const bcrypt =  require('bcrypt');
const jwt = require('jsonwebtoken');
const ENV = require('../config/env');
const sendMail = require('../utils/mailer');



const  register = async (req ,res ) => {
    try{

        
        const hashPassword = await bcrypt.hash(req.body.password, 10)
        console.log(hashPassword);
        
        const utilisateur = await ModelUtilisateur.create({
            ...req.body, 
            password: hashPassword
        });

        try {
            await sendMail(
                utilisateur.email,
                'Bienvenue',
                `Bonjour ${utilisateur.prenom}, votre compte a bien été créé.`,
                `<p>Bonjour ${utilisateur.prenom},<br>Votre compte a bien été créé.</p>`
            );
        } catch (mailErr) {
            console.error('Email non envoyé (simulation) :', mailErr.message);
        }

        res.status(201).json(utilisateur)
        

    } catch (error) {
        res.status(500).json(error.message)

    }
}

const login = async (req, res ) =>{
    try{

        
        const utilisateur = await  ModelUtilisateur.findOne({email: req.body.email})

        
        if(!utilisateur) return res.status(404).json('utiliasteur not found ')

       
        const comparePassword = await bcrypt.compare(req.body.password, utilisateur.password);

        
        if (!comparePassword) return  res.status(400).json("mauvais passsword") 

         
        const token = jwt.sign(
        { id: utilisateur._id }, 
        ENV.TOKEN, 
        { expiresIn: "24h" }
        
        );  

        const { password, ...others } = utilisateur._doc

        res.cookie(
            'access_token',
             token,
            { httpOnly: true}
         ).status(200)
          .json(others)
        
          console.log(token);
        
    }catch(error){ console.error(error);
  res.status(500).json({ message: 'error', error: error.message });

    }

}

module.exports = {
    register,
    login
}
